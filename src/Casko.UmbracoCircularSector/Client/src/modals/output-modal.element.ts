import {
  customElement,
  html,
  property,
  css,
} from "@umbraco-cms/backoffice/external/lit";
import { UmbLitElement } from "@umbraco-cms/backoffice/lit-element";
import type {
  UmbModalContext,
  UmbModalExtensionElement,
} from "@umbraco-cms/backoffice/modal";
import type {
  CircularSectorOutputModalData,
  CircularSectorOutputModalValue,
} from "./output-modal.token.js";

@customElement("circular-sector-output-modal")
export class CircularSectorOutputModalElement
  extends UmbLitElement
  implements
    UmbModalExtensionElement<
      CircularSectorOutputModalData,
      CircularSectorOutputModalValue
    >
{
  @property({ attribute: false })
  modalContext?: UmbModalContext<
    CircularSectorOutputModalData,
    CircularSectorOutputModalValue
  >;

  #close = () => {
    this.modalContext?.updateValue({ acknowledged: true });
    this.modalContext?.submit();
  };

  render() {
    const headline = this.modalContext?.data.headline ?? "Generated output";
    const json = this.modalContext?.data.json ?? "{}";

    return html`
      <umb-body-layout .headline=${headline}>
        <uui-button
          slot="actions"
          look="primary"
          color="positive"
          label="Done"
          @click=${this.#close}>
          Done
        </uui-button>

        <div class="content">
          <p class="intro">
            This is the resolved dashboard output currently used for copy/export.
          </p>
          <umb-code-block language="json" copy>${json}</umb-code-block>
        </div>
      </umb-body-layout>
    `;
  }

  static styles = [
    css`
      .content {
        display: grid;
        gap: 0.75rem;
        padding: 0 0 1rem;
      }

      .intro {
        margin: 0;
        color: var(--uui-color-text-alt);
        line-height: 1.4;
      }
    `,
  ];
}

export default CircularSectorOutputModalElement;

export const element = CircularSectorOutputModalElement;
