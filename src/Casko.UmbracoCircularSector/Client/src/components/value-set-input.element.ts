import {
  LitElement,
  css,
  customElement,
  html,
  ifDefined,
  property,
} from "@umbraco-cms/backoffice/external/lit";

export type ValueSetInputType = "textarea" | "text" | "number";
export type ValueSetInputValue = string | number;
export type ValueSetParsedValue = string | number;

export interface ValueSetInputChangeDetail {
  rawValue: ValueSetInputValue;
  values: Array<ValueSetParsedValue>;
}

export const DEFAULT_VALUE_SET_SEPARATORS = "\\s|\\n|,";
const REPEAT_VALUE_PATTERN = /^(?<value>.+?)\*(?<count>\d+)$/;

function expandRepeatedToken(token: string): Array<string> {
  const match = token.match(REPEAT_VALUE_PATTERN);
  if (!match?.groups) return [token];

  const value = match.groups.value.trim();
  const count = Number(match.groups.count);

  if (!value || !Number.isInteger(count) || count <= 0) {
    return [token];
  }

  return Array.from({ length: count }, () => value);
}

export function parseValueSet(
  rawValue: ValueSetInputValue,
  type: ValueSetInputType = "textarea",
  separators = DEFAULT_VALUE_SET_SEPARATORS,
): Array<ValueSetParsedValue> {
  if (type === "number") {
    return typeof rawValue === "number" && Number.isFinite(rawValue) ? [rawValue] : [];
  }

  const normalized = String(rawValue ?? "").trim();
  if (!normalized) return [];

  const tokens = normalized.split(new RegExp(separators.trim() || DEFAULT_VALUE_SET_SEPARATORS, "g"));
  return tokens
    .map((token) => token.trim())
    .filter((token) => token.length > 0)
    .flatMap((token) => expandRepeatedToken(token));
}

@customElement("casko-value-set-input")
export class CaskoValueSetInputElement extends LitElement {
  @property({ type: String, reflect: true })
  type: ValueSetInputType = "textarea";

  @property({ attribute: false })
  value: ValueSetInputValue = "";

  @property({ type: String })
  separators = DEFAULT_VALUE_SET_SEPARATORS;

  @property({ type: Number })
  rows = 3;

  @property({ type: String })
  placeholder = "";

  @property({ type: Number })
  min?: number;

  @property({ type: Number })
  max?: number;

  @property({ type: Number })
  step?: number;

  @property({ type: Boolean, reflect: true })
  disabled = false;

  @property({ type: Boolean, reflect: true, attribute: "readonly" })
  readOnly = false;

  connectedCallback() {
    super.connectedCallback();
    this.#emitChange();
  }

  #parseValues(rawValue: ValueSetInputValue): Array<ValueSetParsedValue> {
    return parseValueSet(rawValue, this.type, this.separators);
  }

  #setValue(nextValue: ValueSetInputValue) {
    this.value = nextValue;
    this.#emitChange();
  }

  #emitChange() {
    this.dispatchEvent(
      new CustomEvent<ValueSetInputChangeDetail>("value-change", {
        detail: {
          rawValue: this.value,
          values: this.#parseValues(this.value),
        },
        bubbles: true,
        composed: true,
      }),
    );
  }

  #onTextLikeInput = (event: Event | InputEvent) => {
    const target = event.target as HTMLInputElement | HTMLTextAreaElement;
    this.#setValue(target.value);
  };

  #onNumberInput = (event: Event | InputEvent) => {
    const target = event.target as HTMLInputElement;
    const nextValue = target.valueAsNumber;

    if (Number.isNaN(nextValue)) {
      this.#setValue("");
      return;
    }

    this.#setValue(nextValue);
  };

  render() {
    if (this.type === "number") {
      const value = typeof this.value === "number" ? String(this.value) : "";

      return html`
        <input
          class="field"
          type="number"
          .value=${value}
          placeholder=${this.placeholder}
          ?disabled=${this.disabled}
          ?readonly=${this.readOnly}
          min=${ifDefined(this.min)}
          max=${ifDefined(this.max)}
          step=${ifDefined(this.step)}
          @input=${this.#onNumberInput}
        />
      `;
    }

    if (this.type === "text") {
      return html`
        <input
          class="field"
          type="text"
          .value=${String(this.value ?? "")}
          placeholder=${this.placeholder}
          ?disabled=${this.disabled}
          ?readonly=${this.readOnly}
          min=${ifDefined(this.min)}
          max=${ifDefined(this.max)}
          step=${ifDefined(this.step)}
          @input=${this.#onTextLikeInput}
        />
      `;
    }

    return html`
      <textarea
        class="field textarea"
        rows=${ifDefined(this.rows)}
        placeholder=${this.placeholder}
        ?disabled=${this.disabled}
        ?readonly=${this.readOnly}
        @input=${this.#onTextLikeInput}
      >${String(this.value ?? "")}</textarea>
    `;
  }

  static styles = [
    css`
      :host {
        display: block;
        min-width: 0;
      }

      .field {
        box-sizing: border-box;
        width: 100%;
        max-width: 100%;
        min-width: 0;
        padding: var(--casko-value-set-input-padding, 0.4rem 0.55rem);
        border: var(
          --casko-value-set-input-border,
          1px solid rgba(22, 50, 79, 0.16)
        );
        border-radius: 10px;
        background: var(--casko-value-set-input-background, white);
        color: inherit;
        font: inherit;
      }

      .textarea {
        resize: vertical;
        min-height: 2.5rem;
      }
    `,
  ];
}

export default CaskoValueSetInputElement;

declare global {
  interface HTMLElementTagNameMap {
    "casko-value-set-input": CaskoValueSetInputElement;
  }
}
