import { html as d, css as p, property as m, customElement as h } from "@umbraco-cms/backoffice/external/lit";
import { UmbLitElement as v } from "@umbraco-cms/backoffice/lit-element";
var _ = Object.defineProperty, f = Object.getOwnPropertyDescriptor, c = (t) => {
  throw TypeError(t);
}, i = (t, e, o, l) => {
  for (var a = l > 1 ? void 0 : l ? f(e, o) : e, n = t.length - 1, s; n >= 0; n--)
    (s = t[n]) && (a = (l ? s(e, o, a) : s(a)) || a);
  return l && a && _(e, o, a), a;
}, y = (t, e, o) => e.has(t) || c("Cannot " + o), C = (t, e, o) => (y(t, e, "read from private field"), o ? o.call(t) : e.get(t)), b = (t, e, o) => e.has(t) ? c("Cannot add the same private member more than once") : e instanceof WeakSet ? e.add(t) : e.set(t, o), u;
let r = class extends v {
  constructor() {
    super(...arguments), b(this, u, () => {
      this.modalContext?.updateValue({ acknowledged: !0 }), this.modalContext?.submit();
    });
  }
  render() {
    const t = this.modalContext?.data.headline ?? "Generated output", e = this.modalContext?.data.json ?? "{}";
    return d`
      <umb-body-layout .headline=${t}>
        <uui-button
          slot="actions"
          look="primary"
          color="positive"
          label="Done"
          @click=${C(this, u)}>
          Done
        </uui-button>

        <div class="content">
          <p class="intro">
            This is the resolved dashboard output currently used for copy/export.
          </p>
          <umb-code-block language="json" copy>${e}</umb-code-block>
        </div>
      </umb-body-layout>
    `;
  }
};
u = /* @__PURE__ */ new WeakMap();
r.styles = [
  p`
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
    `
];
i([
  m({ attribute: !1 })
], r.prototype, "modalContext", 2);
r = i([
  h("circular-sector-output-modal")
], r);
const E = r, O = r;
export {
  r as CircularSectorOutputModalElement,
  E as default,
  O as element
};
//# sourceMappingURL=output-modal.element-BsfLPsNB.js.map
