import {
  LitElement,
  css,
  customElement,
  html,
  state,
  svg,
} from "@umbraco-cms/backoffice/external/lit";
import { UmbElementMixin } from "@umbraco-cms/backoffice/element-api";
import { umbOpenModal } from "@umbraco-cms/backoffice/modal";
import { UMB_NOTIFICATION_CONTEXT } from "@umbraco-cms/backoffice/notification";
import { buildCircularSectorPath } from "@casko/circular-sector/dist/buildCircularSectorPath";
import { createCircularSectorViewModel } from "@casko/circular-sector/dist/createCircularSectorViewModel";
import type { ICircularSectorViewModel } from "@casko/circular-sector/dist/Interfaces";
import "../components/compact-field.element.js";
import "../components/details-box.element.js";
import "../components/value-set-input.element.js";
import type {
  DetailsBoxActionEventDetail,
  DetailsBoxHeadlineChangeEventDetail,
  DetailsBoxOpenChangeEventDetail,
  DetailsBoxVisibleChangeEventDetail,
} from "../components/details-box.element.js";
import {
  parseValueSet,
  type ValueSetInputChangeDetail,
} from "../components/value-set-input.element.js";
import { CIRCULAR_SECTOR_OUTPUT_MODAL } from "../modals/output-modal.token.js";

type SectorAlignment = "start" | "mid" | "end";

interface ISectorGenerationSettings {
  values: string;
  distributeValues: boolean;
  totalValue: number;
  centerX: number;
  centerY: number;
  radiusValues: string;
  alignment: SectorAlignment;
  thetaDegrees: number;
  gap: number;
  heightValues: string;
  borderRadius: number;
}

interface ISvgSettings {
  title: string;
  width: number;
  height: number;
  viewBoxX: number;
  viewBoxY: number;
  viewBoxWidth: number;
  viewBoxHeight: number;
}

interface ILayerOverrides {
  values?: string;
  distributeValues?: boolean;
  totalValue?: number;
  centerX?: number;
  centerY?: number;
  radiusValues?: string;
  alignment?: SectorAlignment;
  thetaDegrees?: number;
  gap?: number;
  heightValues?: string;
  borderRadius?: number;
}

interface ILayerDefinition {
  id: string;
  name: string;
  visible: boolean;
  collapsed: boolean;
  settings: ILayerOverrides;
}

interface IResolvedLayerSettings extends ISectorGenerationSettings {}

interface ISectorPreviewItem {
  index: number;
  inputValue: number;
  appliedRadius: number;
  appliedHeight: number;
  normalizedRatio: number;
  fill: string;
  viewModel: ICircularSectorViewModel;
  path: string;
}

interface IRenderedLayer {
  id: string;
  name: string;
  visible: boolean;
  distributeValues: boolean;
  totalValue: number;
  usedDistributedValues: boolean;
  authoredSettings: ILayerOverrides;
  effectiveSettings: IResolvedLayerSettings;
  sectors: Array<ISectorPreviewItem>;
}

interface IDashboardOutput {
  svg: ISvgSettings;
  globalSettings: ISectorGenerationSettings;
  layers: Array<IRenderedLayer>;
}

const PREVIEW_SIZE = 640;
const DEFAULT_GLOBAL_SETTINGS: ISectorGenerationSettings = {
  values: "1 1 2 3 5 8",
  distributeValues: true,
  totalValue: 100,
  centerX: PREVIEW_SIZE / 2,
  centerY: PREVIEW_SIZE / 2,
  radiusValues: "300",
  alignment: "start",
  thetaDegrees: -90,
  gap: 10,
  heightValues: "300",
  borderRadius: 10,
};
const DEFAULT_SVG_SETTINGS: ISvgSettings = {
  title: "Circular sector preview",
  width: PREVIEW_SIZE,
  height: PREVIEW_SIZE,
  viewBoxX: 0,
  viewBoxY: 0,
  viewBoxWidth: PREVIEW_SIZE,
  viewBoxHeight: PREVIEW_SIZE,
};

const BASE_COLORS = [
  "#f05d23",
  "#f3a712",
  "#2c7da0",
  "#5c946e",
  "#c8553d",
  "#6b4f9c",
  "#1d7874",
  "#d17a22",
];

function createDefaultLayer(index = 0): ILayerDefinition {
  return {
    id: crypto.randomUUID(),
    name: index === 0 ? "Base Layer" : `Layer ${index + 1}`,
    visible: true,
    collapsed: false,
    settings: {},
  };
}

@customElement("circular-sector-dashboard")
export class CircularSectorDashboardElement extends UmbElementMixin(LitElement) {
  @state()
  private _globalSettings: ISectorGenerationSettings = structuredClone(
    DEFAULT_GLOBAL_SETTINGS,
  );

  @state()
  private _svgSettings: ISvgSettings = structuredClone(DEFAULT_SVG_SETTINGS);

  @state()
  private _layers: Array<ILayerDefinition> = [createDefaultLayer(0)];

  @state()
  private _layersPanelOpen = false;

  @state()
  private _svgPanelOpen = false;

  @state()
  private _geometryPanelOpen = true;

  @state()
  private _copied = false;

  #notificationContext?: typeof UMB_NOTIFICATION_CONTEXT.TYPE;
  #copiedTimeout?: number;

  constructor() {
    super();

    this.consumeContext(UMB_NOTIFICATION_CONTEXT, (notificationContext) => {
      this.#notificationContext = notificationContext;
    });
  }

  get #previewResult(): { data?: IDashboardOutput; error?: string } {
    try {
      return {
        data: {
          svg: this._svgSettings,
          globalSettings: this._globalSettings,
          layers: this._layers.map((layer, layerIndex) =>
            this.#buildRenderedLayer(layer, layerIndex),
          ),
        },
      };
    } catch (error) {
      return {
        error:
          error instanceof Error
            ? error.message
            : "Unable to generate circular sector preview.",
      };
    }
  }

  #buildRenderedLayer(layer: ILayerDefinition, layerIndex: number): IRenderedLayer {
    const effectiveSettings = this.#resolveLayerSettings(layer.settings);
    const values = this.#parseValues(effectiveSettings.values);
    const radiusValues = this.#parseRadiusValues(effectiveSettings.radiusValues);
    const heightValues = this.#parseHeightValues(effectiveSettings.heightValues);

    if (values.length === 0) {
      throw new Error(`Layer "${layer.name}" needs at least one positive value.`);
    }

    if (radiusValues.length === 0) {
      throw new Error(`Layer "${layer.name}" needs at least one positive radius value.`);
    }

    if (heightValues.length === 0) {
      throw new Error(`Layer "${layer.name}" needs at least one positive height value.`);
    }

    const sum = values.reduce((sum, value) => sum + value, 0);
    const usedDistributedValues = effectiveSettings.distributeValues;
    const ratioTotal = usedDistributedValues
      ? sum
      : Math.max(effectiveSettings.totalValue, sum);
    const firstSectorRatio = values[0] / ratioTotal;
    const alignmentOffset = this.#getAlignmentOffset(
      firstSectorRatio * Math.PI * 2,
      effectiveSettings.alignment,
    );
    let offsetRatio = 0;

    const sectors = values.map((value, sectorIndex) => {
      const normalizedRatio = value / ratioTotal;
      const appliedRadius = radiusValues[sectorIndex % radiusValues.length];
      const appliedHeight = heightValues[sectorIndex % heightValues.length];
      const alignedTheta =
        this.#degreesToRadians(effectiveSettings.thetaDegrees) +
        alignmentOffset +
        offsetRatio * Math.PI * 2;
      const viewModel = createCircularSectorViewModel({
        center: { x: effectiveSettings.centerX, y: effectiveSettings.centerY },
        radius: appliedRadius,
        ratio: normalizedRatio,
        theta: alignedTheta,
        gap: effectiveSettings.gap,
        height: appliedHeight,
        borderRadius: effectiveSettings.borderRadius,
      });

      offsetRatio += normalizedRatio;

      return {
        index: sectorIndex,
        inputValue: value,
        appliedRadius,
        appliedHeight,
        normalizedRatio,
        fill: this.#getSectorColor(layerIndex, sectorIndex),
        viewModel,
        path: buildCircularSectorPath(viewModel, effectiveSettings.borderRadius),
      };
    });

    return {
      id: layer.id,
      name: layer.name,
      visible: layer.visible,
      distributeValues: effectiveSettings.distributeValues,
      totalValue: ratioTotal,
      usedDistributedValues,
      authoredSettings: layer.settings,
      effectiveSettings,
      sectors,
    };
  }

  #resolveLayerSettings(overrides: ILayerOverrides): IResolvedLayerSettings {
    return {
      values: overrides.values ?? this._globalSettings.values,
      distributeValues: overrides.distributeValues ?? this._globalSettings.distributeValues,
      totalValue: overrides.totalValue ?? this._globalSettings.totalValue,
      centerX: overrides.centerX ?? this._globalSettings.centerX,
      centerY: overrides.centerY ?? this._globalSettings.centerY,
      radiusValues: overrides.radiusValues ?? this._globalSettings.radiusValues,
      alignment: overrides.alignment ?? this._globalSettings.alignment,
      thetaDegrees: overrides.thetaDegrees ?? this._globalSettings.thetaDegrees,
      gap: overrides.gap ?? this._globalSettings.gap,
      heightValues: overrides.heightValues ?? this._globalSettings.heightValues,
      borderRadius: overrides.borderRadius ?? this._globalSettings.borderRadius,
    };
  }

  #parseValues(values: string): Array<number> {
    return parseValueSet(values, "textarea")
      .map((value) => Number(value))
      .filter((value) => Number.isFinite(value) && value > 0);
  }

  #parseRadiusValues(values: string): Array<number> {
    return parseValueSet(values, "text")
      .map((value) => Number(value))
      .filter((value) => Number.isFinite(value) && value > 0);
  }

  #parseHeightValues(values: string): Array<number> {
    return parseValueSet(values, "text")
      .map((value) => Number(value))
      .filter((value) => Number.isFinite(value) && value > 0);
  }

  #getGuideRadius(): number {
    return this.#parseRadiusValues(this._globalSettings.radiusValues)[0] ?? 0;
  }

  #getDisplayedTotalValue(values: string, distributeValues: boolean, totalValue: number): number {
    if (distributeValues) return totalValue;

    const sum = this.#parseValues(values).reduce((current, value) => current + value, 0);
    return Math.max(totalValue, sum);
  }

  #getAlignmentOffset(totalAngle: number, alignment: SectorAlignment): number {
    if (alignment === "mid") {
      return -totalAngle / 2;
    }

    if (alignment === "end") {
      return -totalAngle;
    }

    return 0;
  }

  #degreesToRadians(value: number): number {
    return (value * Math.PI) / 180;
  }

  #getSectorColor(layerIndex: number, sectorIndex: number): string {
    return BASE_COLORS[(layerIndex * 2 + sectorIndex) % BASE_COLORS.length];
  }

  #updateGlobalSetting<K extends keyof ISectorGenerationSettings>(
    key: K,
    value: ISectorGenerationSettings[K],
  ) {
    this._globalSettings = {
      ...this._globalSettings,
      [key]: value,
    };
  }

  #updateSvgSetting<K extends keyof ISvgSettings>(key: K, value: ISvgSettings[K]) {
    this._svgSettings = {
      ...this._svgSettings,
      [key]: value,
    };
  }

  #updateLayer(layerId: string, updater: (layer: ILayerDefinition) => ILayerDefinition) {
    this._layers = this._layers.map((layer) =>
      layer.id === layerId ? updater(layer) : layer,
    );
  }

  #updateLayerSetting<K extends keyof ILayerOverrides>(
    layerId: string,
    key: K,
    value: ILayerOverrides[K],
  ) {
    this.#updateLayer(layerId, (layer) => ({
      ...layer,
      settings: {
        ...layer.settings,
        [key]: value,
      },
    }));
  }

  #onGlobalNumberInput =
    (key: Exclude<keyof ISectorGenerationSettings, "values" | "radiusValues" | "heightValues" | "distributeValues">) =>
    (event: CustomEvent<ValueSetInputChangeDetail>) => {
      const value = event.detail.values[0];
      if (typeof value !== "number" || Number.isNaN(value)) return;
      this.#updateGlobalSetting(key, value);
    };

  #onGlobalValuesInput = (event: CustomEvent<ValueSetInputChangeDetail>) => {
    const nextValue = event.detail.rawValue;
    this.#updateGlobalSetting("values", typeof nextValue === "string" ? nextValue : String(nextValue));
  };

  #onGlobalDistributeValuesChange = () => {
    this.#updateGlobalSetting("distributeValues", !this._globalSettings.distributeValues);
  };

  #onGlobalRadiusValuesInput = (event: CustomEvent<ValueSetInputChangeDetail>) => {
    const nextValue = event.detail.rawValue;
    this.#updateGlobalSetting(
      "radiusValues",
      typeof nextValue === "string" ? nextValue : String(nextValue),
    );
  };

  #onGlobalAlignmentChange = (alignment: SectorAlignment) => () => {
    this.#updateGlobalSetting("alignment", alignment);
  };

  #onGlobalHeightValuesInput = (event: CustomEvent<ValueSetInputChangeDetail>) => {
    const nextValue = event.detail.rawValue;
    this.#updateGlobalSetting(
      "heightValues",
      typeof nextValue === "string" ? nextValue : String(nextValue),
    );
  };

  #onSvgTextInput =
    (key: "title") => (event: CustomEvent<ValueSetInputChangeDetail>) => {
      const nextValue = event.detail.rawValue;
      this.#updateSvgSetting(key, typeof nextValue === "string" ? nextValue : String(nextValue));
    };

  #onSvgNumberInput =
    (key: Exclude<keyof ISvgSettings, "title">) =>
    (event: CustomEvent<ValueSetInputChangeDetail>) => {
      const value = event.detail.values[0];
      if (typeof value !== "number" || Number.isNaN(value)) return;
      this.#updateSvgSetting(key, value);
    };

  #onLayerDistributeValuesChange = (layerId: string) => () => {
    const resolved = this.#resolveLayerSettings(
      this._layers.find((layer) => layer.id === layerId)?.settings ?? {},
    );
    this.#updateLayerSetting(layerId, "distributeValues", !resolved.distributeValues);
  };

  #onLayerTotalValueInput =
    (layerId: string) => (event: CustomEvent<ValueSetInputChangeDetail>) => {
      const value = event.detail.values[0];
      if (typeof value !== "number" || Number.isNaN(value) || value <= 0) return;
      this.#updateLayerSetting(layerId, "totalValue", value);
    };

  #onLayerHeadlineChange =
    (layerId: string) => (event: CustomEvent<DetailsBoxHeadlineChangeEventDetail>) => {
      const name = event.detail.headline.trim() || "Untitled layer";
      this.#updateLayer(layerId, (layer) => ({ ...layer, name }));
    };

  #onLayerOpenChange =
    (layerId: string) => (event: CustomEvent<DetailsBoxOpenChangeEventDetail>) => {
      this.#updateLayer(layerId, (layer) => ({ ...layer, collapsed: !event.detail.open }));
    };

  #onLayerVisibleChange =
    (layerId: string) => (event: CustomEvent<DetailsBoxVisibleChangeEventDetail>) => {
      this.#updateLayer(layerId, (layer) => ({ ...layer, visible: event.detail.visible }));
    };

  #onLayerAction =
    (layerId: string) => (event: CustomEvent<DetailsBoxActionEventDetail>) => {
      if (event.detail.action !== "remove" || this._layers.length === 1) return;
      this._layers = this._layers.filter((layer) => layer.id !== layerId);
    };

  #onLayerOptionalNumberInput =
    (layerId: string, key: Exclude<keyof ILayerOverrides, "values" | "radiusValues" | "heightValues" | "distributeValues">) =>
    (event: CustomEvent<ValueSetInputChangeDetail>) => {
      const rawValue = event.detail.rawValue;

      if (rawValue === "") {
        this.#updateLayerSetting(layerId, key, undefined);
        return;
      }

      const value = event.detail.values[0];
      this.#updateLayerSetting(
        layerId,
        key,
        typeof value === "number" && !Number.isNaN(value) ? value : undefined,
      );
    };

  #onLayerValuesInput = (layerId: string) => (event: CustomEvent<ValueSetInputChangeDetail>) => {
    const nextValue = event.detail.rawValue;
    const normalized = typeof nextValue === "string" ? nextValue : String(nextValue);
    this.#updateLayerSetting(layerId, "values", normalized.trim() === "" ? undefined : normalized);
  };

  #onLayerRadiusValuesInput =
    (layerId: string) => (event: CustomEvent<ValueSetInputChangeDetail>) => {
      const nextValue = event.detail.rawValue;
      const normalized = typeof nextValue === "string" ? nextValue : String(nextValue);
      this.#updateLayerSetting(
        layerId,
        "radiusValues",
        normalized.trim() === "" ? undefined : normalized,
      );
    };

  #onLayerAlignmentChange = (layerId: string, alignment: SectorAlignment) => () => {
    this.#updateLayerSetting(layerId, "alignment", alignment);
  };

  #onLayerHeightValuesInput =
    (layerId: string) => (event: CustomEvent<ValueSetInputChangeDetail>) => {
      const nextValue = event.detail.rawValue;
      const normalized = typeof nextValue === "string" ? nextValue : String(nextValue);
      this.#updateLayerSetting(
        layerId,
        "heightValues",
        normalized.trim() === "" ? undefined : normalized,
      );
    };

  #addLayer = () => {
    this._layers = [...this._layers, createDefaultLayer(this._layers.length)];
  };

  #reset = () => {
    this._svgSettings = structuredClone(DEFAULT_SVG_SETTINGS);
    this._globalSettings = structuredClone(DEFAULT_GLOBAL_SETTINGS);
    this._layers = [createDefaultLayer(0)];
  };

  #copyOutput = async () => {
    const result = this.#previewResult.data;
    if (!result) return;

    await navigator.clipboard.writeText(JSON.stringify(result, null, 2));

    this._copied = true;
    this.#notificationContext?.peek("positive", {
      data: {
        headline: "Output copied",
        message: "The resolved layer output is now on your clipboard.",
      },
    });

    window.clearTimeout(this.#copiedTimeout);
    this.#copiedTimeout = window.setTimeout(() => {
      this._copied = false;
    }, 1600);
  };

  #showOutput = async () => {
    const result = this.#previewResult.data;
    if (!result) return;

    await umbOpenModal(this, CIRCULAR_SECTOR_OUTPUT_MODAL, {
      data: {
        headline: "Generated output",
        json: JSON.stringify(result, null, 2),
      },
    }).catch(() => undefined);
  };

  #onLayersPanelAction = (event: CustomEvent<DetailsBoxActionEventDetail>) => {
    if (event.target !== event.currentTarget) return;
    if (event.detail.action === "add") {
      this.#addLayer();
    }
  };

  #onLayersPanelOpenChange = (event: CustomEvent<DetailsBoxOpenChangeEventDetail>) => {
    if (event.target !== event.currentTarget) return;
    this._layersPanelOpen = event.detail.open;
  };

  #onSvgPanelOpenChange = (event: CustomEvent<DetailsBoxOpenChangeEventDetail>) => {
    this._svgPanelOpen = event.detail.open;
  };

  #onGeometryPanelOpenChange = (event: CustomEvent<DetailsBoxOpenChangeEventDetail>) => {
    this._geometryPanelOpen = event.detail.open;
  };

  #renderCompactField(options: {
    label: string;
    description?: string;
    value: number;
    disabled?: boolean;
    min?: number;
    max?: number;
    step?: number;
    onInput: (event: CustomEvent<ValueSetInputChangeDetail>) => void;
  }) {
    return html`
      <casko-compact-field
        .label=${options.label}
        .description=${options.description ?? ""}
        inline-control>
        <casko-value-set-input
          class="compact-input"
          type="number"
          .value=${options.value}
          .min=${options.min}
          .max=${options.max}
          .step=${options.step}
          ?disabled=${options.disabled ?? false}
          @value-change=${options.onInput}>
        </casko-value-set-input>
      </casko-compact-field>
    `;
  }

  #renderTextField(options: {
    label: string;
    description?: string;
    value: string;
    placeholder?: string;
    onInput: (event: CustomEvent<ValueSetInputChangeDetail>) => void;
  }) {
    return html`
      <casko-compact-field
        .label=${options.label}
        .description=${options.description ?? ""}>
        <casko-value-set-input
          type="text"
          .value=${options.value}
          .placeholder=${options.placeholder ?? ""}
          @value-change=${options.onInput}>
        </casko-value-set-input>
      </casko-compact-field>
    `;
  }

  #renderValuesField(options: {
    label: string;
    description?: string;
    value: string;
    placeholder?: string;
    distributeValues: boolean;
    totalValue: number;
    onInput: (event: CustomEvent<ValueSetInputChangeDetail>) => void;
    onDistributeToggle: () => void;
    onTotalInput: (event: CustomEvent<ValueSetInputChangeDetail>) => void;
  }) {
    return html`
      <div class="values-controls-row">
        <casko-compact-field
          class="values-field"
          .label=${options.label}
          .description=${options.description ?? ""}>
          <casko-value-set-input
            class="value-row-input"
            type="text"
            .value=${options.value}
            .placeholder=${options.placeholder ?? ""}
            @value-change=${options.onInput}>
          </casko-value-set-input>
        </casko-compact-field>

        <div class="values-toggle-wrap">
          <uui-button
            compact
            look="secondary"
            label="Distribute values"
            title="Distribute values"
            @click=${options.onDistributeToggle}>
            <uui-icon
              name=${options.distributeValues ? "icon-target" : "icon-shape-circle"}></uui-icon>
          </uui-button>
        </div>
        <casko-compact-field
          class="values-total-field"
          .label=${"Total"}
          .description=${"Minimum total used when distribute values is off."}>
          <casko-value-set-input
            class="compact-input"
            type="number"
            .value=${options.totalValue}
            .min=${1}
            .step=${1}
            @value-change=${options.onTotalInput}>
          </casko-value-set-input>
        </casko-compact-field>
      </div>
    `;
  }

  #renderAlignmentActionBar(options: {
    label: string;
    value: SectorAlignment;
    onChange: (alignment: SectorAlignment) => () => void;
    description?: string;
  }) {
    return html`
      <casko-compact-field
        .label=${options.label}
        .description=${options.description ?? ""}
        inline-control>
        <uui-action-bar>
          <uui-button
            compact
            look=${options.value === "start" ? "primary" : "secondary"}
            label="Align start"
            title="Align start"
            @click=${options.onChange("start")}>
            <uui-icon name="icon-text-align-left"></uui-icon>
          </uui-button>
          <uui-button
            compact
            look=${options.value === "mid" ? "primary" : "secondary"}
            label="Align middle"
            title="Align middle"
            @click=${options.onChange("mid")}>
            <uui-icon name="icon-text-align-justify"></uui-icon>
          </uui-button>
          <uui-button
            compact
            look=${options.value === "end" ? "primary" : "secondary"}
            label="Align end"
            title="Align end"
            @click=${options.onChange("end")}>
            <uui-icon name="icon-text-align-right"></uui-icon>
          </uui-button>
        </uui-action-bar>
      </casko-compact-field>
    `;
  }

  #renderOptionalField(options: {
    label: string;
    description?: string;
    value?: number;
    placeholder: number;
    min?: number;
    max?: number;
    step?: number;
    onInput: (event: CustomEvent<ValueSetInputChangeDetail>) => void;
  }) {
    return html`
      <casko-compact-field
        .label=${options.label}
        .description=${options.description ?? ""}
        inline-control>
        <casko-value-set-input
          class="compact-input"
          type="number"
          .value=${options.value !== undefined ? options.value : ""}
          .placeholder=${String(options.placeholder)}
          .min=${options.min}
          .max=${options.max}
          .step=${options.step}
          @value-change=${options.onInput}>
        </casko-value-set-input>
      </casko-compact-field>
    `;
  }

  #renderSummary(data: IDashboardOutput) {
    const visibleLayers = data.layers.filter((layer) => layer.visible);
    const visibleSectors = visibleLayers.flatMap((layer) => layer.sectors);

    return html`
      <div class="summary-grid">
        <div class="stat-card">
          <span class="stat-label">Layers</span>
          <strong>${data.layers.length}</strong>
        </div>
        <div class="stat-card">
          <span class="stat-label">Visible layers</span>
          <strong>${visibleLayers.length}</strong>
        </div>
        <div class="stat-card">
          <span class="stat-label">Rendered sectors</span>
          <strong>${visibleSectors.length}</strong>
        </div>
      </div>
    `;
  }

  render() {
    const result = this.#previewResult;
    const data = result.data;
    const visibleLayers = data?.layers.filter((layer) => layer.visible) ?? [];

    return html`
      <div class="layout">
        <div class="toolbar">
          <h1>Circular Sector Builder</h1>
          <div class="toolbar-actions">
            <uui-button look="secondary" @click=${this.#reset}>Reset</uui-button>
            <uui-button look="secondary" @click=${this.#showOutput}>
              Show output
            </uui-button>
            <uui-button
              look="primary"
              color="positive"
              ?disabled=${!data}
              @click=${this.#copyOutput}>
              ${this._copied ? "Copied" : "Copy output"}
            </uui-button>
          </div>
        </div>

        <div class="main-grid">
          <div class="controls-column">
            <casko-details-box
              headline="SVG"
              .open=${this._svgPanelOpen}
              .expandActionLabel=${"Expand SVG settings"}
              .collapseActionLabel=${"Collapse SVG settings"}
              .expandActionIcon=${"navigation-down"}
              .collapseActionIcon=${"navigation-up"}
              @open-change=${this.#onSvgPanelOpenChange}>
              <div class="box-intro">
                SVG framing and metadata for the preview and output.
              </div>

              <casko-compact-field
                label="Title"
                description="Used for the SVG title element.">
                <casko-value-set-input
                  class="compact-input"
                  type="text"
                  .value=${this._svgSettings.title}
                  @value-change=${this.#onSvgTextInput("title")}>
                </casko-value-set-input>
              </casko-compact-field>

              <div class="fields compact-grid">
                ${this.#renderCompactField({
                  label: "Width",
                  description: "Rendered SVG width.",
                  value: this._svgSettings.width,
                  min: 1,
                  step: 1,
                  onInput: this.#onSvgNumberInput("width"),
                })}
                ${this.#renderCompactField({
                  label: "Height",
                  description: "Rendered SVG height.",
                  value: this._svgSettings.height,
                  min: 1,
                  step: 1,
                  onInput: this.#onSvgNumberInput("height"),
                })}
                ${this.#renderCompactField({
                  label: "ViewBox X",
                  description: "Left position of the SVG viewBox.",
                  value: this._svgSettings.viewBoxX,
                  step: 1,
                  onInput: this.#onSvgNumberInput("viewBoxX"),
                })}
                ${this.#renderCompactField({
                  label: "ViewBox Y",
                  description: "Top position of the SVG viewBox.",
                  value: this._svgSettings.viewBoxY,
                  step: 1,
                  onInput: this.#onSvgNumberInput("viewBoxY"),
                })}
                ${this.#renderCompactField({
                  label: "ViewBox width",
                  description: "Width of the SVG viewBox.",
                  value: this._svgSettings.viewBoxWidth,
                  min: 1,
                  step: 1,
                  onInput: this.#onSvgNumberInput("viewBoxWidth"),
                })}
                ${this.#renderCompactField({
                  label: "ViewBox height",
                  description: "Height of the SVG viewBox.",
                  value: this._svgSettings.viewBoxHeight,
                  min: 1,
                  step: 1,
                  onInput: this.#onSvgNumberInput("viewBoxHeight"),
                })}
              </div>
            </casko-details-box>

            <casko-details-box
              headline="Geometry defaults"
              .open=${this._geometryPanelOpen}
              .expandActionLabel=${"Expand geometry defaults"}
              .collapseActionLabel=${"Collapse geometry defaults"}
              .expandActionIcon=${"navigation-down"}
              .collapseActionIcon=${"navigation-up"}
              @open-change=${this.#onGeometryPanelOpenChange}>
              <div class="layer-body">
                <div class="box-intro">
                  These values are the fallback for every layer unless the layer sets its own
                  override.
                </div>

                ${this.#renderValuesField({
                  label: "Values",
                  description:
                    "Positive values separated by spaces, commas, or new lines.",
                  value: this._globalSettings.values,
                  distributeValues: this._globalSettings.distributeValues,
                  totalValue: this.#getDisplayedTotalValue(
                    this._globalSettings.values,
                    this._globalSettings.distributeValues,
                    this._globalSettings.totalValue,
                  ),
                  onInput: this.#onGlobalValuesInput,
                  onDistributeToggle: this.#onGlobalDistributeValuesChange,
                  onTotalInput: this.#onGlobalNumberInput("totalValue"),
                })}

                <div class="fields compact-grid">
                  ${this.#renderTextField({
                    label: "Radius values",
                    description:
                      "One or more positive radius values separated by spaces, commas, or new lines.",
                    value: this._globalSettings.radiusValues,
                    onInput: this.#onGlobalRadiusValuesInput,
                  })}
                  ${this.#renderTextField({
                    label: "Height values",
                    description:
                      "One or more positive height values separated by spaces, commas, or new lines.",
                    value: this._globalSettings.heightValues,
                    onInput: this.#onGlobalHeightValuesInput,
                  })}
                </div>

                <div class="fields compact-grid">
                  ${this.#renderCompactField({
                    label: "Theta",
                    description: "Rotation in degrees.",
                    value: this._globalSettings.thetaDegrees,
                    min: -180,
                    max: 180,
                    step: 1,
                    onInput: this.#onGlobalNumberInput("thetaDegrees"),
                  })}
                  ${this.#renderAlignmentActionBar({
                    label: "Alignment",
                    value: this._globalSettings.alignment,
                    description:
                      "Choose whether theta represents the start, center, or end of the first sector.",
                    onChange: (alignment) => this.#onGlobalAlignmentChange(alignment),
                  })}
                </div>

                <div class="fields compact-grid">
                  ${this.#renderCompactField({
                    label: "Gap",
                    description: "Space between sectors.",
                    value: this._globalSettings.gap,
                    min: 0,
                    max: 48,
                    step: 1,
                    onInput: this.#onGlobalNumberInput("gap"),
                  })}
                  ${this.#renderCompactField({
                    label: "Border radius",
                    description: "Rounds the rendered sector path corners.",
                    value: this._globalSettings.borderRadius,
                    min: 0,
                    max: 48,
                    step: 1,
                    onInput: this.#onGlobalNumberInput("borderRadius"),
                  })}
                </div>

                <div class="fields compact-grid">
                  ${this.#renderCompactField({
                    label: "Center X",
                    description: "Horizontal center position of the sector set.",
                    value: this._globalSettings.centerX,
                    min: 0,
                    max: PREVIEW_SIZE,
                    step: 1,
                    onInput: this.#onGlobalNumberInput("centerX"),
                  })}
                  ${this.#renderCompactField({
                    label: "Center Y",
                    description: "Vertical center position of the sector set.",
                    value: this._globalSettings.centerY,
                    min: 0,
                    max: PREVIEW_SIZE,
                    step: 1,
                    onInput: this.#onGlobalNumberInput("centerY"),
                  })}
                </div>
              </div>
            </casko-details-box>

            <casko-details-box
              headline="Layers"
              padding="0px"
              .open=${this._layersPanelOpen}
              .addActionLabel=${"Add layer"}
              .expandActionLabel=${"Expand layers"}
              .collapseActionLabel=${"Collapse layers"}
              @open-change=${this.#onLayersPanelOpenChange}
              @details-box-action=${this.#onLayersPanelAction}>
              <div class="layer-stack">
                ${this._layers.map((layer) => {
                  const resolved = this.#resolveLayerSettings(layer.settings);
                  const layerValues = layer.settings.values ?? resolved.values;
                  const layerDistributeValues =
                    layer.settings.distributeValues ?? resolved.distributeValues;
                  const layerBaseTotalValue = layer.settings.totalValue ?? resolved.totalValue;
                  const layerDisplayedTotalValue = this.#getDisplayedTotalValue(
                    layerValues,
                    layerDistributeValues,
                    layerBaseTotalValue,
                  );

                  return html`
                    <casko-details-box
                      class="layer-card"
                      .headline=${layer.name}
                      headline-editable
                      .open=${!layer.collapsed}
                      .visible=${layer.visible}
                      .expandActionLabel=${"Expand layer"}
                      .collapseActionLabel=${"Collapse layer"}
                      .seeActionLabel=${"Show layer"}
                      .unseeActionLabel=${"Hide layer"}
                      .removeActionLabel=${this._layers.length === 1 ? "" : "Remove layer"}
                      @headline-change=${this.#onLayerHeadlineChange(layer.id)}
                      @open-change=${this.#onLayerOpenChange(layer.id)}
                      @visible-change=${this.#onLayerVisibleChange(layer.id)}
                      @details-box-action=${this.#onLayerAction(layer.id)}>
                      <div class="layer-body">
                        ${(() => {
                          return this.#renderValuesField({
                            label: "Values override",
                            description:
                              "Positive values separated by spaces, commas, or new lines. Leave blank to use global values.",
                            value: layer.settings.values ?? "",
                            placeholder: resolved.values,
                            distributeValues: layerDistributeValues,
                            totalValue: layerDisplayedTotalValue,
                            onInput: this.#onLayerValuesInput(layer.id),
                            onDistributeToggle: this.#onLayerDistributeValuesChange(layer.id),
                            onTotalInput: this.#onLayerTotalValueInput(layer.id),
                          });
                        })()}

                        <div class="fields compact-grid">
                          ${this.#renderTextField({
                            label: "Radius override",
                            description:
                              "One or more positive radius values separated by spaces, commas, or new lines.",
                            value: layer.settings.radiusValues ?? "",
                            placeholder: resolved.radiusValues,
                            onInput: this.#onLayerRadiusValuesInput(layer.id),
                          })}
                          ${this.#renderTextField({
                            label: "Height override",
                            description:
                              "One or more positive height values separated by spaces, commas, or new lines.",
                            value: layer.settings.heightValues ?? "",
                            placeholder: resolved.heightValues,
                            onInput: this.#onLayerHeightValuesInput(layer.id),
                          })}
                        </div>

                        <div class="fields compact-grid">
                          ${this.#renderOptionalField({
                            label: "Theta",
                            description: "Rotation in degrees.",
                            value: layer.settings.thetaDegrees,
                            placeholder: resolved.thetaDegrees,
                            min: -180,
                            max: 180,
                            step: 1,
                            onInput: this.#onLayerOptionalNumberInput(layer.id, "thetaDegrees"),
                          })}
                          ${this.#renderAlignmentActionBar({
                            label: "Alignment",
                            value: resolved.alignment,
                            description:
                              "Choose whether theta represents the start, center, or end of the first sector.",
                            onChange: (alignment) => this.#onLayerAlignmentChange(layer.id, alignment),
                          })}
                        </div>

                        <div class="fields compact-grid">
                          ${this.#renderOptionalField({
                            label: "Gap",
                            description: "Space between sectors.",
                            value: layer.settings.gap,
                            placeholder: resolved.gap,
                            min: 0,
                            max: 48,
                            step: 1,
                            onInput: this.#onLayerOptionalNumberInput(layer.id, "gap"),
                          })}
                          ${this.#renderOptionalField({
                            label: "Border radius",
                            description: "Rounds the rendered sector path corners.",
                            value: layer.settings.borderRadius,
                            placeholder: resolved.borderRadius,
                            min: 0,
                            max: 48,
                            step: 1,
                            onInput: this.#onLayerOptionalNumberInput(layer.id, "borderRadius"),
                          })}
                        </div>

                        <div class="fields compact-grid">
                          ${this.#renderOptionalField({
                            label: "Center X",
                            description: "Horizontal center position of the sector set.",
                            value: layer.settings.centerX,
                            placeholder: resolved.centerX,
                            min: 0,
                            max: PREVIEW_SIZE,
                            step: 1,
                            onInput: this.#onLayerOptionalNumberInput(layer.id, "centerX"),
                          })}
                          ${this.#renderOptionalField({
                            label: "Center Y",
                            description: "Vertical center position of the sector set.",
                            value: layer.settings.centerY,
                            placeholder: resolved.centerY,
                            min: 0,
                            max: PREVIEW_SIZE,
                            step: 1,
                            onInput: this.#onLayerOptionalNumberInput(layer.id, "centerY"),
                          })}
                        </div>
                      </div>
                    </casko-details-box>
                  `;
                })}
              </div>
            </casko-details-box>

          </div>

          <div class="preview-column">
            <uui-box headline="Live preview">
              <div class="preview-shell">
                <div class="preview-stage">
                  ${data
                    ? svg`
                        <svg
                          width=${String(this._svgSettings.width)}
                          height=${String(this._svgSettings.height)}
                          viewBox=${`${this._svgSettings.viewBoxX} ${this._svgSettings.viewBoxY} ${this._svgSettings.viewBoxWidth} ${this._svgSettings.viewBoxHeight}`}
                          aria-label=${this._svgSettings.title || "Circular sector preview"}>
                          <title>${this._svgSettings.title}</title>
                          <circle
                            cx=${String(this._globalSettings.centerX)}
                            cy=${String(this._globalSettings.centerY)}
                            r=${String(this.#getGuideRadius())}
                            class="guide-circle">
                          </circle>

                          ${visibleLayers.map((layer) =>
                            layer.sectors.map(
                              (sector) => svg`
                                <path
                                  d=${sector.path}
                                  fill=${sector.fill}
                                  fill-opacity="0.76"
                                  stroke="#16324f"
                                  stroke-width="2">
                                </path>
                              `,
                            ),
                          )}
                        </svg>
                      `
                    : html`<div class="error-panel">${result.error}</div>`}
                </div>

                ${data ? this.#renderSummary(data) : null}

                ${data
                  ? html`
                      <div class="layer-summary-list">
                        ${data.layers.map((layer) => html`
                          <div class="layer-summary-item">
                            <strong>${layer.name}</strong>
                            <span>${layer.visible ? "Visible" : "Hidden"}</span>
                            <span>${layer.sectors.length} sectors</span>
                          </div>
                        `)}
                      </div>
                    `
                  : null}
              </div>
            </uui-box>
          </div>
        </div>
      </div>
    `;
  }

  static styles = [
    css`
      :host {
        display: block;
        min-height: 100%;
        padding: 1rem;
        background:
          radial-gradient(circle at top left, rgba(243, 167, 18, 0.12), transparent 34%),
          linear-gradient(180deg, #fffdf7 0%, #f4efe5 100%);
        color: #172033;
      }

      .layout,
      .controls-column,
      .preview-column,
      .preview-shell {
        display: grid;
        gap: 0.875rem;
      }

      .layer-stack {
        display: grid;
        gap: 0;
      }

      .toolbar {
        display: flex;
        justify-content: space-between;
        gap: 1rem;
        align-items: center;
      }

      h1 {
        margin: 0;
        font-size: 1.5rem;
        line-height: 1.1;
      }

      .toolbar-actions {
        display: flex;
        gap: 0.75rem;
        align-items: center;
        flex-wrap: wrap;
      }

      .main-grid {
        display: grid;
        grid-template-columns: minmax(320px, 500px) minmax(0, 1fr);
        gap: 1rem;
        align-items: start;
      }

      .box-intro {
        color: #49566f;
        line-height: 1.4;
      }

      .section-heading {
        margin: 0.15rem 0 0.55rem;
        font-size: 0.76rem;
        font-weight: 700;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        color: #7b5a39;
      }

      .fields {
        min-width: 0;
      }

      .compact-grid {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 0.625rem;
      }

      .compact-grid-three {
        grid-template-columns: repeat(3, minmax(0, 1fr));
      }

      .compact-input {
        width: 100%;
        max-width: 100%;
        min-width: 0;
      }

      .compact-input {
        display: block;
      }

      casko-value-set-input {
        display: block;
        min-width: 0;
      }

      .layer-note {
        font-size: 0.73rem;
        line-height: 1.35;
        color: #5c6780;
      }

      .layer-card {
        --uui-box-default-padding: 0;
      }

      .layer-body {
        display: grid;
        gap: 0.75rem;
        padding: 0.85rem;
      }

      .values-controls-row {
        display: grid;
        grid-template-columns: minmax(0, 1fr) auto minmax(100px, 100px);    
        gap: 0.5rem;
        align-items: start;
        min-width: 0;
      }

      .values-field,
      .values-total-field {
        min-width: 0;
      }

      .values-toggle-wrap {
        padding-top: 1.35rem;
      }

      .value-row-input {
        min-width: 0;
      }

      .preview-stage {
        overflow: hidden;
        border-radius: 20px;
        padding: 1rem;
        background:
          linear-gradient(180deg, rgba(255, 255, 255, 0.7), rgba(255, 255, 255, 0.95)),
          radial-gradient(circle at top, rgba(35, 87, 137, 0.12), transparent 55%);
        border: 1px solid rgba(22, 50, 79, 0.08);
      }

      svg {
        display: block;
        width: 100%;
        max-width: 540px;
        margin: 0 auto;
      }

      .guide-circle {
        fill: rgba(35, 87, 137, 0.04);
        stroke: rgba(35, 87, 137, 0.2);
        stroke-width: 1.5;
        stroke-dasharray: 6 8;
      }

      .summary-grid {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 0.75rem;
      }

      .stat-card,
      .layer-summary-item {
        display: grid;
        gap: 0.25rem;
        padding: 0.75rem 0.9rem;
        border-radius: 12px;
        background: #fff8eb;
        border: 1px solid rgba(240, 93, 35, 0.12);
      }

      .stat-label {
        font-size: 0.74rem;
        text-transform: uppercase;
        letter-spacing: 0.08em;
        color: #7b5a39;
      }

      .layer-summary-list {
        display: grid;
        gap: 0.625rem;
      }

      .error-panel {
        padding: 1rem;
        border-radius: 16px;
        background: #fff1f2;
        color: #991b1b;
      }

      code {
        padding: 0.12rem 0.35rem;
        border-radius: 999px;
        background: rgba(255, 255, 255, 0.14);
      }

      @media (max-width: 1100px) {
        .main-grid {
          grid-template-columns: 1fr;
        }
      }

      @media (max-width: 720px) {
        :host {
          padding: 0.75rem;
        }

        .toolbar {
          flex-direction: column;
          align-items: stretch;
        }

        .compact-grid,
        .summary-grid {
          grid-template-columns: 1fr;
        }

        .compact-grid-three {
          grid-template-columns: 1fr;
        }

        .values-controls-row {
          grid-template-columns: 1fr;
        }

        .values-toggle-wrap {
          padding-top: 0;
        }

      }
    `,
  ];
}

export default CircularSectorDashboardElement;

declare global {
  interface HTMLElementTagNameMap {
    "circular-sector-dashboard": CircularSectorDashboardElement;
  }
}
