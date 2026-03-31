import {
  LitElement,
  css,
  customElement,
  html,
  property,
} from "@umbraco-cms/backoffice/external/lit";
import type { ValueSetInputChangeDetail } from "./value-set-input.element";
import "./value-set-input.element";

export type DetailsBoxActionName = "add" | "remove" | "toggle-open" | "toggle-visible";

export interface DetailsBoxActionEventDetail {
  action: DetailsBoxActionName;
  headline: string;
  open: boolean;
  visible: boolean;
}

export interface DetailsBoxHeadlineChangeEventDetail {
  headline: string;
}

export interface DetailsBoxOpenChangeEventDetail {
  open: boolean;
}

export interface DetailsBoxVisibleChangeEventDetail {
  visible: boolean;
}

@customElement("casko-details-box")
export class CaskoDetailsBoxElement extends LitElement {
  @property({ type: String })
  headline = "Details Box";

  @property({ type: Boolean, attribute: "headline-editable" })
  headlineEditable = false;

  @property({ type: String, attribute: "add-action-label" })
  addActionLabel = "";

  @property({ type: String, attribute: "add-action-icon" })
  addActionIcon = "add";

  @property({ type: String, attribute: "remove-action-label" })
  removeActionLabel = "";

  @property({ type: String, attribute: "remove-action-icon" })
  removeActionIcon = "remove";

  @property({ type: String, attribute: "expand-action-label" })
  expandActionLabel = "Open";

  @property({ type: String, attribute: "expand-action-icon" })
  expandActionIcon = "icon-badge-add";

  @property({ type: String, attribute: "collapse-action-label" })
  collapseActionLabel = "Close";

  @property({ type: String, attribute: "collapse-action-icon" })
  collapseActionIcon = "icon-badge-remove";

  @property({ type: Boolean })
  open = false;

  @property({ type: String, attribute: "see-action-label" })
  seeActionLabel = "";

  @property({ type: String, attribute: "see-action-icon" })
  seeActionIcon = "see";

  @property({ type: String, attribute: "unsee-action-label" })
  unseeActionLabel = "";

  @property({ type: String, attribute: "unsee-action-icon" })
  unseeActionIcon = "unsee";

  @property({ type: Boolean })
  visible = true;

  @property({ type: String })
  padding = "";

  #emitEvent<T>(eventName: string, detail: T) {
    this.dispatchEvent(
      new CustomEvent<T>(eventName, {
        detail,
        bubbles: true,
        composed: true,
      }),
    );
  }

  #emitAction(action: DetailsBoxActionName) {
    this.#emitEvent<DetailsBoxActionEventDetail>("details-box-action", {
      action,
      headline: this.headline,
      open: this.open,
      visible: this.visible,
    });
  }

  #onHeadlineChange = (event: CustomEvent<ValueSetInputChangeDetail>) => {
    const nextHeadline = String(event.detail.rawValue ?? "");
    this.headline = nextHeadline;

    this.#emitEvent<DetailsBoxHeadlineChangeEventDetail>("headline-change", {
      headline: this.headline,
    });
  };

  #onToggleOpen = () => {
    this.open = !this.open;

    this.#emitEvent<DetailsBoxOpenChangeEventDetail>("open-change", {
      open: this.open,
    });
    this.#emitAction("toggle-open");
  };

  #onToggleVisible = () => {
    this.visible = !this.visible;

    this.#emitEvent<DetailsBoxVisibleChangeEventDetail>("visible-change", {
      visible: this.visible,
    });
    this.#emitAction("toggle-visible");
  };

  #onAddAction = () => {
    this.#emitAction("add");
  };

  #onRemoveAction = () => {
    this.#emitAction("remove");
  };

  #renderOpenButton() {
    const actionLabel = this.open ? this.collapseActionLabel : this.expandActionLabel;
    const actionIcon = this.open ? this.collapseActionIcon : this.expandActionIcon;

    if (!actionLabel) return null;

    return html`
      <uui-action-bar>
        <uui-button
          compact
          look="secondary"
          .label=${actionLabel}
          .title=${actionLabel}
          @click=${this.#onToggleOpen}>
          <uui-icon name=${actionIcon}></uui-icon>
        </uui-button>
      </uui-action-bar>
    `;
  }

  #renderHeaderActions() {
    const visibilityLabel = this.visible ? this.unseeActionLabel : this.seeActionLabel;
    const visibilityIcon = this.visible ? this.unseeActionIcon : this.seeActionIcon;
    const hasAddAction = Boolean(this.addActionLabel);
    const hasRemoveAction = Boolean(this.removeActionLabel);
    const hasVisibilityAction = Boolean(visibilityLabel);

    if (!hasAddAction && !hasRemoveAction && !hasVisibilityAction) {
      return null;
    }

    return html`
      <div slot="header-actions">

          ${hasAddAction
            ? html`
              <uui-action-bar>
                <uui-button
                  compact
                  look="secondary"
                  .label=${this.addActionLabel}
                  .title=${this.addActionLabel}
                  @click=${this.#onAddAction}>
                  <uui-icon name=${this.addActionIcon}></uui-icon>
                </uui-button>
              </uui-action-bar>
            `
            : null}

          ${hasVisibilityAction
            ? html`
              <uui-action-bar>
                <uui-button
                  compact
                  look="secondary"
                  .label=${visibilityLabel}
                  .title=${visibilityLabel}
                  @click=${this.#onToggleVisible}>
                  <uui-icon name=${visibilityIcon}></uui-icon>
                </uui-button>
              </uui-action-bar>
            `
            : null}

          ${hasRemoveAction
            ? html`
              <uui-action-bar>
                <uui-button
                  compact
                  look="secondary"
                  .label=${this.removeActionLabel}
                  .title=${this.removeActionLabel}
                  @click=${this.#onRemoveAction}>
                  <uui-icon name=${this.removeActionIcon}></uui-icon>
                </uui-button>
              </uui-action-bar>
            `
            : null}

      </div>
    `;
  }

  #renderHeadline() {
    if (this.headlineEditable) {
      return html`
        <casko-value-set-input
          class="headline-input"
          type="text"
          .value=${this.headline}
          @value-change=${this.#onHeadlineChange}></casko-value-set-input>
      `;
    }

    return html`<span class="headline-text">${this.headline}</span>`;
  }

  render() {
    const bodyPadding = this.open ? this.padding : "0px";
    const boxStyle = bodyPadding
      ? `--uui-box-header-padding: 0; --uui-box-default-padding: ${bodyPadding};`
      : "--uui-box-header-padding: 0;";

    return html`
      <uui-box style=${boxStyle}>
        <div slot="headline" class="headline">
          ${this.#renderOpenButton()}
          ${this.#renderHeadline()}
        </div>

        ${this.#renderHeaderActions()}

        ${this.open
          ? html`
              <div class="body">
                <slot></slot>
              </div>
            `
          : null}
      </uui-box>
    `;
  }

  static styles = [
    css`
      :host {
        display: block;
      }

      .headline {
        display: flex;
        align-items: center;
        gap: 0.25rem;
        min-width: 0;
        padding: 0.35rem 0.5rem;
      }

      .headline-text {
        display: block;
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        font-weight: 700;
      }

      .headline-input {
        flex: 1;
        min-width: 0;
      }

      .body {
        min-width: 0;
      }
    `,
  ];
}

export default CaskoDetailsBoxElement;

declare global {
  interface HTMLElementTagNameMap {
    "casko-details-box": CaskoDetailsBoxElement;
  }
}
