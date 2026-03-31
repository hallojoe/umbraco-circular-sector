import {
  LitElement,
  css,
  customElement,
  html,
  property,
} from "@umbraco-cms/backoffice/external/lit";

@customElement("casko-compact-field")
export class CaskoCompactFieldElement extends LitElement {
  @property({ type: String })
  label = "";

  @property({ type: String })
  description = "";

  @property({ type: String })
  hint = "";

  @property({ type: Boolean, attribute: "inline-control" })
  inlineControl = false;

  render() {
    return html`
      <label class="field ${this.inlineControl ? "inline" : "stacked"}">
        ${this.inlineControl
          ? html`
              <span class="row">
                <span class="label" title="${this.description === "" ? this.label : this.description}">${this.label}</span>
                <span class="control">
                  <slot></slot>
                </span>
              </span>
            `
          : html`
              <span class="label" title="${this.description === "" ? this.label : this.description}">${this.label}</span>
              <span class="control">
                <slot></slot>
              </span>
            `}
        ${this.hint ? html`<span class="hint">${this.hint}</span>` : null}
      </label>
    `;
  }

  static styles = [
    css`
      :host {
        display: block;
        min-width: 0;
      }

      .field {
        display: grid;
        gap: 0.2rem;
        min-width: 0;
      }

      .row {
        display: grid;
        grid-template-columns: minmax(0, 1fr) minmax(84px, 108px);
        gap: 0.5rem;
        align-items: center;
        min-width: 0;
      }

      .label {
        font-size: 0.75rem;
        font-weight: 700;
        color: #274060;
        line-height: 1.2;
        min-width: 0;
      }

      .control {
        min-width: 0;
      }

      .hint {
        font-size: 0.73rem;
        line-height: 1.35;
        color: #5c6780;
      }
    `,
  ];
}

export default CaskoCompactFieldElement;

declare global {
  interface HTMLElementTagNameMap {
    "casko-compact-field": CaskoCompactFieldElement;
  }
}
