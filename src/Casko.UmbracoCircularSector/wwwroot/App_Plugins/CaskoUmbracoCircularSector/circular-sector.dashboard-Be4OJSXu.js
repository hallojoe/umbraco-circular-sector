import { css as xe, property as g, customElement as Ce, LitElement as Ve, html as m, ifDefined as W, svg as $t, state as H } from "@umbraco-cms/backoffice/external/lit";
import { UmbElementMixin as sa } from "@umbraco-cms/backoffice/element-api";
import { UmbModalToken as la, umbOpenModal as oa } from "@umbraco-cms/backoffice/modal";
import { UMB_NOTIFICATION_CONTEXT as ca } from "@umbraco-cms/backoffice/notification";
var Y = {}, z = {}, le = {}, oe = {}, wt;
function ut() {
  if (wt) return oe;
  wt = 1, Object.defineProperty(oe, "__esModule", { value: !0 }), oe.calculatePolarToCartesian = e;
  function e(t, a, i) {
    var r = t.x + a * Math.cos(i), n = t.y + a * Math.sin(i);
    return { x: r, y: n };
  }
  return oe;
}
var St;
function ua() {
  if (St) return le;
  St = 1, Object.defineProperty(le, "__esModule", { value: !0 }), le.calculateArcPoints = t;
  var e = ut();
  function t(a, i, r, n) {
    var c = (0, e.calculatePolarToCartesian)(a, i, n), h = (0, e.calculatePolarToCartesian)(a, i, r + (n - r) / 2), p = (0, e.calculatePolarToCartesian)(a, i, r);
    return [c, h, p];
  }
  return le;
}
var ce = {}, xt;
function da() {
  if (xt) return ce;
  xt = 1, Object.defineProperty(ce, "__esModule", { value: !0 }), ce.calculateAnnularSectorCentroid = t;
  var e = ut();
  function t(a, i, r, n) {
    var c = i.end - i.start, h = (i.start + i.end) / 2, p = 4 * Math.sin(c / 2) / (3 * c) * ((Math.pow(r, 3) - Math.pow(n, 3)) / (Math.pow(r, 2) - Math.pow(n, 2)));
    return (0, e.calculatePolarToCartesian)(a, p, h);
  }
  return ce;
}
var ue = {}, Ct;
function ha() {
  if (Ct) return ue;
  Ct = 1, Object.defineProperty(ue, "__esModule", { value: !0 }), ue.calculateCircleCircumference = e;
  function e(t) {
    var a = 2 * Math.PI * t;
    return a;
  }
  return ue;
}
var de = {}, Vt;
function pa() {
  if (Vt) return de;
  Vt = 1, Object.defineProperty(de, "__esModule", { value: !0 }), de.calculateDistanceBetweenPoints = e;
  function e(t, a) {
    var i = a.x - t.x, r = a.y - t.y, n = Math.sqrt(Math.pow(i, 2) + Math.pow(r, 2));
    return n;
  }
  return de;
}
var he = {}, At;
function ga() {
  if (At) return he;
  At = 1, Object.defineProperty(he, "__esModule", { value: !0 }), he.calculateEndPointOfLine = e;
  function e(t, a, i, r) {
    r === void 0 && (r = !1);
    var n = r ? t.x + Math.cos(a) * i : t.x - Math.cos(a) * i, c = r ? t.y + Math.sin(a) * i : t.y - Math.sin(a) * i;
    return { x: n, y: c };
  }
  return he;
}
var pe = {}, kt;
function va() {
  if (kt) return pe;
  kt = 1, Object.defineProperty(pe, "__esModule", { value: !0 }), pe.calculateIsoscelesTriangleHeight = e;
  function e(t, a) {
    var i = (t + a + a) / 2, r = Math.sqrt(i * (i - t) * (i - a) * (i - a)), n = 2 * r / t;
    return n;
  }
  return pe;
}
var ge = {}, Pt;
function ma() {
  if (Pt) return ge;
  Pt = 1, Object.defineProperty(ge, "__esModule", { value: !0 }), ge.calculateMidpoint = e;
  function e(t, a) {
    var i = (t.x + a.x) / 2, r = (t.y + a.y) / 2;
    return { x: i, y: r };
  }
  return ge;
}
var ve = {}, Lt;
function ba() {
  if (Lt) return ve;
  Lt = 1, Object.defineProperty(ve, "__esModule", { value: !0 }), ve.calculateSectorAngles = e;
  function e(t, a) {
    var i = t * (2 * Math.PI);
    return {
      start: a,
      mid: a + i / 2,
      end: a + i
    };
  }
  return ve;
}
var me = {}, Mt;
function fa() {
  if (Mt) return me;
  Mt = 1, Object.defineProperty(me, "__esModule", { value: !0 }), me.calculateSectorCentroid = t;
  var e = ut();
  function t(a, i, r) {
    var n = i.end - i.start, c = (i.start + i.end) / 2, h = 4 * r * Math.sin(n / 2) / (3 * n);
    return (0, e.calculatePolarToCartesian)(a, h, c);
  }
  return me;
}
var be = {}, It;
function ya() {
  if (It) return be;
  It = 1, Object.defineProperty(be, "__esModule", { value: !0 }), be.calculateSectorLengthInRadians = e;
  function e(t) {
    return t * (2 * Math.PI);
  }
  return be;
}
var Ot;
function Wt() {
  if (Ot) return z;
  Ot = 1;
  var e = z && z.__assign || function() {
    return e = Object.assign || function(o) {
      for (var d, y = 1, V = arguments.length; y < V; y++) {
        d = arguments[y];
        for (var f in d) Object.prototype.hasOwnProperty.call(d, f) && (o[f] = d[f]);
      }
      return o;
    }, e.apply(this, arguments);
  };
  Object.defineProperty(z, "__esModule", { value: !0 }), z.createCircularSectorViewModel = re;
  var t = ua(), a = da(), i = ha(), r = pa(), n = ga(), c = va(), h = ma(), p = ba(), w = fa(), I = ya();
  function re(o) {
    return ke(o) ? j(o) : D(o);
  }
  function ke(o) {
    return !!o?.height && o.radius > o.height;
  }
  function j(o) {
    var d = O(o), y = d.outerSector, V = d.middleSector, f = d.innerSector, $ = e(e({}, y), { anchors: e(e({}, y.anchors), { middle: e({}, V.anchors.outer), inner: e({}, f.anchors.outer) }) });
    return $.radius < $.source.height && ($.anchors.inner = y.anchors.inner), $.anchors.centroid = (0, a.calculateAnnularSectorCentroid)($.center, $.angles, $.radius, (0, r.calculateDistanceBetweenPoints)($.center, $.anchors.inner.mid)), $;
  }
  function O(o) {
    return {
      outerSector: D(o),
      middleSector: D(X(o, o.radius - o.height / 2)),
      innerSector: D(X(o, o.radius - o.height))
    };
  }
  function X(o, d) {
    return e(e({}, o), { radius: d });
  }
  function se(o) {
    var d = (0, p.calculateSectorAngles)(o.ratio, o.theta), y = J(o.center);
    return {
      source: o,
      ratio: o.ratio,
      radius: o.radius,
      center: o.center,
      angles: d,
      anchors: {
        outer: F(o.center, o.radius, d.start, d.end),
        middle: F(o.center, o.radius / 2, d.start, d.end),
        inner: y,
        centroid: (0, w.calculateSectorCentroid)(o.center, d, o.radius)
      }
    };
  }
  function D(o) {
    var d = se(o);
    if (!d.source.gap || d.source.gap <= 0)
      return d;
    var y = aa(d.source.gap, d.radius), V = F(d.center, d.radius, d.angles.start + y / 2, d.angles.end - y / 2), f = ia(d, V), $ = {
      start: d.angles.start + y / 2,
      mid: d.angles.mid,
      end: d.angles.end - y / 2
    };
    return e(e({}, d), { center: f.center, radius: f.radius, angles: $, anchors: e(e({}, d.anchors), { outer: V, middle: F(f.center, f.radius / 2, d.angles.start, d.angles.end), inner: J(f.center), centroid: (0, w.calculateSectorCentroid)(f.center, $, f.radius) }) });
  }
  function F(o, d, y, V) {
    var f = (0, t.calculateArcPoints)(o, d, y, V), $ = f[0], Pe = f[1], Le = f[2];
    return { start: $, mid: Pe, end: Le };
  }
  function J(o) {
    return {
      start: o,
      mid: o,
      end: o
    };
  }
  function aa(o, d) {
    return o / (0, i.calculateCircleCircumference)(d) * (2 * Math.PI);
  }
  function ia(o, d) {
    var y = (0, r.calculateDistanceBetweenPoints)(o.anchors.outer.start, o.anchors.outer.end), V = (0, r.calculateDistanceBetweenPoints)(d.start, d.end), f = (0, h.calculateMidpoint)(d.start, d.end), $ = V / y, Pe = (0, r.calculateDistanceBetweenPoints)(o.anchors.outer.end, o.center), Le = $ * Pe, na = (0, c.calculateIsoscelesTriangleHeight)(V, Le), _t = (0, n.calculateEndPointOfLine)(f, o.angles.mid, na, (0, I.calculateSectorLengthInRadians)(o.ratio) > Math.PI), ra = (0, r.calculateDistanceBetweenPoints)(_t, o.anchors.outer.mid);
    return { center: _t, radius: ra };
  }
  return z;
}
var Tt;
function _a() {
  if (Tt) return Y;
  Tt = 1;
  var e = Y && Y.__assign || function() {
    return e = Object.assign || function(n) {
      for (var c, h = 1, p = arguments.length; h < p; h++) {
        c = arguments[h];
        for (var w in c) Object.prototype.hasOwnProperty.call(c, w) && (n[w] = c[w]);
      }
      return n;
    }, e.apply(this, arguments);
  };
  Object.defineProperty(Y, "__esModule", { value: !0 }), Y.buildCircularSectorPath = a;
  var t = Wt();
  function a(n, c) {
    if (c === void 0 && (c = 0), c > 0)
      return i(n, c);
    var h = r(n.ratio), p = [
      "M",
      n.anchors.outer.end.x,
      n.anchors.outer.end.y,
      "A",
      n.source.radius,
      n.source.radius,
      h,
      n.anchors.outer.start.x,
      n.anchors.outer.start.y,
      "L",
      n.anchors.inner.start.x,
      n.anchors.inner.start.y
    ];
    return n.anchors.inner.mid === n.anchors.inner.end ? p.push("L", n.anchors.inner.mid.x, n.anchors.inner.mid.y, "Z") : p.push("L", n.anchors.inner.start.x, n.anchors.inner.start.y, "A", n.source.radius - n.source.height, n.source.radius - n.source.height, h.split(" ").reverse().join(" "), n.anchors.inner.end.x, n.anchors.inner.end.y, "Z"), p.join(" ");
  }
  function i(n, c) {
    if (c === void 0 && (c = 0), c < 1)
      return a(n);
    var h = (0, t.createCircularSectorViewModel)(e(e({}, n.source), { radius: n.source.radius - c, height: n.source.height - c * 2 })), p = (0, t.createCircularSectorViewModel)(e(e({}, n.source), { gap: n.source.gap + c * 2 })), w = r(n.ratio), I = [
      "M",
      h.anchors.outer.end.x,
      h.anchors.outer.end.y,
      "Q",
      n.anchors.outer.end.x,
      n.anchors.outer.end.y,
      p.anchors.outer.end.x,
      p.anchors.outer.end.y,
      "A",
      p.source.radius,
      p.source.radius,
      w,
      p.anchors.outer.start.x,
      p.anchors.outer.start.y,
      "Q",
      n.anchors.outer.start.x,
      n.anchors.outer.start.y,
      h.anchors.outer.start.x,
      h.anchors.outer.start.y,
      "L",
      h.anchors.inner.start.x,
      h.anchors.inner.start.y
    ];
    return p.anchors.inner.mid === p.anchors.inner.end ? I.push("C", n.anchors.inner.start.x, n.anchors.inner.start.y, n.anchors.inner.end.x, n.anchors.inner.end.y, h.anchors.inner.end.x, h.anchors.inner.end.y) : I.push("Q", n.anchors.inner.start.x, n.anchors.inner.start.y, p.anchors.inner.start.x, p.anchors.inner.start.y, "A", p.source.radius - n.source.height, p.source.radius - n.source.height, w.split(" ").reverse().join(" "), p.anchors.inner.end.x, p.anchors.inner.end.y, "Q", n.anchors.inner.end.x, n.anchors.inner.end.y, h.anchors.inner.end.x, h.anchors.inner.end.y), I.push("L", h.anchors.outer.end.x, h.anchors.outer.end.y, "Z"), I.join(" ");
  }
  function r(n, c) {
    c === void 0 && (c = !1);
    var h = n * 360 > 180 ? "0 1 1" : "0 0 1";
    return c ? h.split(" ").reverse().join(" ") : h;
  }
  return Y;
}
var $a = _a(), wa = Wt(), Sa = Object.defineProperty, xa = Object.getOwnPropertyDescriptor, ne = (e, t, a, i) => {
  for (var r = i > 1 ? void 0 : i ? xa(t, a) : t, n = e.length - 1, c; n >= 0; n--)
    (c = e[n]) && (r = (i ? c(t, a, r) : c(r)) || r);
  return i && r && Sa(t, a, r), r;
};
let q = class extends Ve {
  constructor() {
    super(...arguments), this.label = "", this.description = "", this.hint = "", this.inlineControl = !1;
  }
  render() {
    return m`
      <label class="field ${this.inlineControl ? "inline" : "stacked"}">
        ${this.inlineControl ? m`
              <span class="row">
                <span class="label" title="${this.description === "" ? this.label : this.description}">${this.label}</span>
                <span class="control">
                  <slot></slot>
                </span>
              </span>
            ` : m`
              <span class="label" title="${this.description === "" ? this.label : this.description}">${this.label}</span>
              <span class="control">
                <slot></slot>
              </span>
            `}
        ${this.hint ? m`<span class="hint">${this.hint}</span>` : null}
      </label>
    `;
  }
};
q.styles = [
  xe`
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
    `
];
ne([
  g({ type: String })
], q.prototype, "label", 2);
ne([
  g({ type: String })
], q.prototype, "description", 2);
ne([
  g({ type: String })
], q.prototype, "hint", 2);
ne([
  g({ type: Boolean, attribute: "inline-control" })
], q.prototype, "inlineControl", 2);
q = ne([
  Ce("casko-compact-field")
], q);
var Ca = Object.defineProperty, Va = Object.getOwnPropertyDescriptor, Nt = (e) => {
  throw TypeError(e);
}, P = (e, t, a, i) => {
  for (var r = i > 1 ? void 0 : i ? Va(t, a) : t, n = e.length - 1, c; n >= 0; n--)
    (c = e[n]) && (r = (i ? c(t, a, r) : c(r)) || r);
  return i && r && Ca(t, a, r), r;
}, Gt = (e, t, a) => t.has(e) || Nt("Cannot " + a), Me = (e, t, a) => (Gt(e, t, "read from private field"), a ? a.call(e) : t.get(e)), Ie = (e, t, a) => t.has(e) ? Nt("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, a), Z = (e, t, a) => (Gt(e, t, "access private method"), a), B, qt, fe, dt, ye, Te;
const Re = "\\s|\\n|,", Aa = /^(?<value>.+?)\*(?<count>\d+)$/;
function ka(e) {
  const t = e.match(Aa);
  if (!t?.groups) return [e];
  const a = t.groups.value.trim(), i = Number(t.groups.count);
  return !a || !Number.isInteger(i) || i <= 0 ? [e] : Array.from({ length: i }, () => a);
}
function Ae(e, t = "textarea", a = Re) {
  if (t === "number")
    return typeof e == "number" && Number.isFinite(e) ? [e] : [];
  const i = String(e ?? "").trim();
  return i ? i.split(new RegExp(a.trim() || Re, "g")).map((n) => n.trim()).filter((n) => n.length > 0).flatMap((n) => ka(n)) : [];
}
let x = class extends Ve {
  constructor() {
    super(...arguments), Ie(this, B), this.type = "textarea", this.value = "", this.separators = Re, this.rows = 3, this.placeholder = "", this.disabled = !1, this.readOnly = !1, Ie(this, ye, (e) => {
      const t = e.target;
      Z(this, B, fe).call(this, t.value);
    }), Ie(this, Te, (e) => {
      const a = e.target.valueAsNumber;
      if (Number.isNaN(a)) {
        Z(this, B, fe).call(this, "");
        return;
      }
      Z(this, B, fe).call(this, a);
    });
  }
  connectedCallback() {
    super.connectedCallback(), Z(this, B, dt).call(this);
  }
  render() {
    if (this.type === "number") {
      const e = typeof this.value == "number" ? String(this.value) : "";
      return m`
        <input
          class="field"
          type="number"
          .value=${e}
          placeholder=${this.placeholder}
          ?disabled=${this.disabled}
          ?readonly=${this.readOnly}
          min=${W(this.min)}
          max=${W(this.max)}
          step=${W(this.step)}
          @input=${Me(this, Te)}
        />
      `;
    }
    return this.type === "text" ? m`
        <input
          class="field"
          type="text"
          .value=${String(this.value ?? "")}
          placeholder=${this.placeholder}
          ?disabled=${this.disabled}
          ?readonly=${this.readOnly}
          min=${W(this.min)}
          max=${W(this.max)}
          step=${W(this.step)}
          @input=${Me(this, ye)}
        />
      ` : m`
      <textarea
        class="field textarea"
        rows=${W(this.rows)}
        placeholder=${this.placeholder}
        ?disabled=${this.disabled}
        ?readonly=${this.readOnly}
        @input=${Me(this, ye)}
      >${String(this.value ?? "")}</textarea>
    `;
  }
};
B = /* @__PURE__ */ new WeakSet();
qt = function(e) {
  return Ae(e, this.type, this.separators);
};
fe = function(e) {
  this.value = e, Z(this, B, dt).call(this);
};
dt = function() {
  this.dispatchEvent(
    new CustomEvent("value-change", {
      detail: {
        rawValue: this.value,
        values: Z(this, B, qt).call(this, this.value)
      },
      bubbles: !0,
      composed: !0
    })
  );
};
ye = /* @__PURE__ */ new WeakMap();
Te = /* @__PURE__ */ new WeakMap();
x.styles = [
  xe`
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
    `
];
P([
  g({ type: String, reflect: !0 })
], x.prototype, "type", 2);
P([
  g({ attribute: !1 })
], x.prototype, "value", 2);
P([
  g({ type: String })
], x.prototype, "separators", 2);
P([
  g({ type: Number })
], x.prototype, "rows", 2);
P([
  g({ type: String })
], x.prototype, "placeholder", 2);
P([
  g({ type: Number })
], x.prototype, "min", 2);
P([
  g({ type: Number })
], x.prototype, "max", 2);
P([
  g({ type: Number })
], x.prototype, "step", 2);
P([
  g({ type: Boolean, reflect: !0 })
], x.prototype, "disabled", 2);
P([
  g({ type: Boolean, reflect: !0, attribute: "readonly" })
], x.prototype, "readOnly", 2);
x = P([
  Ce("casko-value-set-input")
], x);
var Pa = Object.defineProperty, La = Object.getOwnPropertyDescriptor, Ht = (e) => {
  throw TypeError(e);
}, _ = (e, t, a, i) => {
  for (var r = i > 1 ? void 0 : i ? La(t, a) : t, n = e.length - 1, c; n >= 0; n--)
    (c = e[n]) && (r = (i ? c(t, a, r) : c(r)) || r);
  return i && r && Pa(t, a, r), r;
}, jt = (e, t, a) => t.has(e) || Ht("Cannot " + a), te = (e, t, a) => (jt(e, t, "read from private field"), a ? a.call(e) : t.get(e)), U = (e, t, a) => t.has(e) ? Ht("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, a), A = (e, t, a) => (jt(e, t, "access private method"), a), S, ae, K, ht, pt, gt, vt, mt, Xt, Ft, Yt;
let b = class extends Ve {
  constructor() {
    super(...arguments), U(this, S), this.headline = "Details Box", this.headlineEditable = !1, this.addActionLabel = "", this.addActionIcon = "add", this.removeActionLabel = "", this.removeActionIcon = "remove", this.expandActionLabel = "Open", this.expandActionIcon = "icon-badge-add", this.collapseActionLabel = "Close", this.collapseActionIcon = "icon-badge-remove", this.open = !1, this.seeActionLabel = "", this.seeActionIcon = "see", this.unseeActionLabel = "", this.unseeActionIcon = "unsee", this.visible = !0, this.padding = "", U(this, ht, (e) => {
      const t = String(e.detail.rawValue ?? "");
      this.headline = t, A(this, S, ae).call(this, "headline-change", {
        headline: this.headline
      });
    }), U(this, pt, () => {
      this.open = !this.open, A(this, S, ae).call(this, "open-change", {
        open: this.open
      }), A(this, S, K).call(this, "toggle-open");
    }), U(this, gt, () => {
      this.visible = !this.visible, A(this, S, ae).call(this, "visible-change", {
        visible: this.visible
      }), A(this, S, K).call(this, "toggle-visible");
    }), U(this, vt, () => {
      A(this, S, K).call(this, "add");
    }), U(this, mt, () => {
      A(this, S, K).call(this, "remove");
    });
  }
  render() {
    const e = this.open ? this.padding : "0px", t = e ? `--uui-box-header-padding: 0; --uui-box-default-padding: ${e};` : "--uui-box-header-padding: 0;";
    return m`
      <uui-box style=${t}>
        <div slot="headline" class="headline">
          ${A(this, S, Xt).call(this)}
          ${A(this, S, Yt).call(this)}
        </div>

        ${A(this, S, Ft).call(this)}

        ${this.open ? m`
              <div class="body">
                <slot></slot>
              </div>
            ` : null}
      </uui-box>
    `;
  }
};
S = /* @__PURE__ */ new WeakSet();
ae = function(e, t) {
  this.dispatchEvent(
    new CustomEvent(e, {
      detail: t,
      bubbles: !0,
      composed: !0
    })
  );
};
K = function(e) {
  A(this, S, ae).call(this, "details-box-action", {
    action: e,
    headline: this.headline,
    open: this.open,
    visible: this.visible
  });
};
ht = /* @__PURE__ */ new WeakMap();
pt = /* @__PURE__ */ new WeakMap();
gt = /* @__PURE__ */ new WeakMap();
vt = /* @__PURE__ */ new WeakMap();
mt = /* @__PURE__ */ new WeakMap();
Xt = function() {
  const e = this.open ? this.collapseActionLabel : this.expandActionLabel, t = this.open ? this.collapseActionIcon : this.expandActionIcon;
  return e ? m`
      <uui-action-bar>
        <uui-button
          compact
          look="secondary"
          .label=${e}
          .title=${e}
          @click=${te(this, pt)}>
          <uui-icon name=${t}></uui-icon>
        </uui-button>
      </uui-action-bar>
    ` : null;
};
Ft = function() {
  const e = this.visible ? this.unseeActionLabel : this.seeActionLabel, t = this.visible ? this.unseeActionIcon : this.seeActionIcon, a = !!this.addActionLabel, i = !!this.removeActionLabel, r = !!e;
  return !a && !i && !r ? null : m`
      <div slot="header-actions">

          ${a ? m`
              <uui-action-bar>
                <uui-button
                  compact
                  look="secondary"
                  .label=${this.addActionLabel}
                  .title=${this.addActionLabel}
                  @click=${te(this, vt)}>
                  <uui-icon name=${this.addActionIcon}></uui-icon>
                </uui-button>
              </uui-action-bar>
            ` : null}

          ${r ? m`
              <uui-action-bar>
                <uui-button
                  compact
                  look="secondary"
                  .label=${e}
                  .title=${e}
                  @click=${te(this, gt)}>
                  <uui-icon name=${t}></uui-icon>
                </uui-button>
              </uui-action-bar>
            ` : null}

          ${i ? m`
              <uui-action-bar>
                <uui-button
                  compact
                  look="secondary"
                  .label=${this.removeActionLabel}
                  .title=${this.removeActionLabel}
                  @click=${te(this, mt)}>
                  <uui-icon name=${this.removeActionIcon}></uui-icon>
                </uui-button>
              </uui-action-bar>
            ` : null}

      </div>
    `;
};
Yt = function() {
  return this.headlineEditable ? m`
        <casko-value-set-input
          class="headline-input"
          type="text"
          .value=${this.headline}
          @value-change=${te(this, ht)}></casko-value-set-input>
      ` : m`<span class="headline-text">${this.headline}</span>`;
};
b.styles = [
  xe`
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
    `
];
_([
  g({ type: String })
], b.prototype, "headline", 2);
_([
  g({ type: Boolean, attribute: "headline-editable" })
], b.prototype, "headlineEditable", 2);
_([
  g({ type: String, attribute: "add-action-label" })
], b.prototype, "addActionLabel", 2);
_([
  g({ type: String, attribute: "add-action-icon" })
], b.prototype, "addActionIcon", 2);
_([
  g({ type: String, attribute: "remove-action-label" })
], b.prototype, "removeActionLabel", 2);
_([
  g({ type: String, attribute: "remove-action-icon" })
], b.prototype, "removeActionIcon", 2);
_([
  g({ type: String, attribute: "expand-action-label" })
], b.prototype, "expandActionLabel", 2);
_([
  g({ type: String, attribute: "expand-action-icon" })
], b.prototype, "expandActionIcon", 2);
_([
  g({ type: String, attribute: "collapse-action-label" })
], b.prototype, "collapseActionLabel", 2);
_([
  g({ type: String, attribute: "collapse-action-icon" })
], b.prototype, "collapseActionIcon", 2);
_([
  g({ type: Boolean })
], b.prototype, "open", 2);
_([
  g({ type: String, attribute: "see-action-label" })
], b.prototype, "seeActionLabel", 2);
_([
  g({ type: String, attribute: "see-action-icon" })
], b.prototype, "seeActionIcon", 2);
_([
  g({ type: String, attribute: "unsee-action-label" })
], b.prototype, "unseeActionLabel", 2);
_([
  g({ type: String, attribute: "unsee-action-icon" })
], b.prototype, "unseeActionIcon", 2);
_([
  g({ type: Boolean })
], b.prototype, "visible", 2);
_([
  g({ type: String })
], b.prototype, "padding", 2);
b = _([
  Ce("casko-details-box")
], b);
const Ma = new la("Casko.UmbracoCircularSector.Modal.Output", {
  modal: {
    type: "sidebar",
    size: "medium"
  }
});
var Ia = Object.defineProperty, Oa = Object.getOwnPropertyDescriptor, zt = (e) => {
  throw TypeError(e);
}, E = (e, t, a, i) => {
  for (var r = i > 1 ? void 0 : i ? Oa(t, a) : t, n = e.length - 1, c; n >= 0; n--)
    (c = e[n]) && (r = (i ? c(t, a, r) : c(r)) || r);
  return i && r && Ia(t, a, r), r;
}, bt = (e, t, a) => t.has(e) || zt("Cannot " + a), u = (e, t, a) => (bt(e, t, "read from private field"), a ? a.call(e) : t.get(e)), v = (e, t, a) => t.has(e) ? zt("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, a), Rt = (e, t, a, i) => (bt(e, t, "write to private field"), t.set(e, a), a), l = (e, t, a) => (bt(e, t, "access private method"), a), _e, $e, s, we, Ut, Se, ft, yt, Qt, Zt, Be, Jt, Kt, ea, N, Ee, ie, M, T, De, We, Ne, Ge, qe, He, R, je, Xe, Fe, Ye, ze, Ue, G, Qe, Ze, Je, Ke, et, tt, at, it, nt, rt, st, lt, C, ee, ot, ct, Q, ta;
const L = 640, Bt = {
  values: "1 1 2 3 5 8",
  distributeValues: !0,
  totalValue: 100,
  centerX: L / 2,
  centerY: L / 2,
  radiusValues: "300",
  alignment: "start",
  thetaDegrees: -90,
  gap: 10,
  heightValues: "300",
  borderRadius: 10
}, Et = {
  title: "Circular sector preview",
  width: L,
  height: L,
  viewBoxX: 0,
  viewBoxY: 0,
  viewBoxWidth: L,
  viewBoxHeight: L
}, Dt = [
  "#f05d23",
  "#f3a712",
  "#2c7da0",
  "#5c946e",
  "#c8553d",
  "#6b4f9c",
  "#1d7874",
  "#d17a22"
];
function Oe(e = 0) {
  return {
    id: crypto.randomUUID(),
    name: e === 0 ? "Base Layer" : `Layer ${e + 1}`,
    visible: !0,
    collapsed: !1,
    settings: {}
  };
}
let k = class extends sa(Ve) {
  constructor() {
    super(), v(this, s), this._globalSettings = structuredClone(
      Bt
    ), this._svgSettings = structuredClone(Et), this._layers = [Oe(0)], this._layersPanelOpen = !1, this._svgPanelOpen = !1, this._geometryPanelOpen = !0, this._copied = !1, v(this, _e), v(this, $e), v(this, T, (e) => (t) => {
      const a = t.detail.values[0];
      typeof a != "number" || Number.isNaN(a) || l(this, s, N).call(this, e, a);
    }), v(this, De, (e) => {
      const t = e.detail.rawValue;
      l(this, s, N).call(this, "values", typeof t == "string" ? t : String(t));
    }), v(this, We, () => {
      l(this, s, N).call(this, "distributeValues", !this._globalSettings.distributeValues);
    }), v(this, Ne, (e) => {
      const t = e.detail.rawValue;
      l(this, s, N).call(this, "radiusValues", typeof t == "string" ? t : String(t));
    }), v(this, Ge, (e) => () => {
      l(this, s, N).call(this, "alignment", e);
    }), v(this, qe, (e) => {
      const t = e.detail.rawValue;
      l(this, s, N).call(this, "heightValues", typeof t == "string" ? t : String(t));
    }), v(this, He, (e) => (t) => {
      const a = t.detail.rawValue;
      l(this, s, Ee).call(this, e, typeof a == "string" ? a : String(a));
    }), v(this, R, (e) => (t) => {
      const a = t.detail.values[0];
      typeof a != "number" || Number.isNaN(a) || l(this, s, Ee).call(this, e, a);
    }), v(this, je, (e) => () => {
      const t = l(this, s, Se).call(this, this._layers.find((a) => a.id === e)?.settings ?? {});
      l(this, s, M).call(this, e, "distributeValues", !t.distributeValues);
    }), v(this, Xe, (e) => (t) => {
      const a = t.detail.values[0];
      typeof a != "number" || Number.isNaN(a) || a <= 0 || l(this, s, M).call(this, e, "totalValue", a);
    }), v(this, Fe, (e) => (t) => {
      const a = t.detail.headline.trim() || "Untitled layer";
      l(this, s, ie).call(this, e, (i) => ({ ...i, name: a }));
    }), v(this, Ye, (e) => (t) => {
      l(this, s, ie).call(this, e, (a) => ({ ...a, collapsed: !t.detail.open }));
    }), v(this, ze, (e) => (t) => {
      l(this, s, ie).call(this, e, (a) => ({ ...a, visible: t.detail.visible }));
    }), v(this, Ue, (e) => (t) => {
      t.detail.action !== "remove" || this._layers.length === 1 || (this._layers = this._layers.filter((a) => a.id !== e));
    }), v(this, G, (e, t) => (a) => {
      if (a.detail.rawValue === "") {
        l(this, s, M).call(this, e, t, void 0);
        return;
      }
      const r = a.detail.values[0];
      l(this, s, M).call(this, e, t, typeof r == "number" && !Number.isNaN(r) ? r : void 0);
    }), v(this, Qe, (e) => (t) => {
      const a = t.detail.rawValue, i = typeof a == "string" ? a : String(a);
      l(this, s, M).call(this, e, "values", i.trim() === "" ? void 0 : i);
    }), v(this, Ze, (e) => (t) => {
      const a = t.detail.rawValue, i = typeof a == "string" ? a : String(a);
      l(this, s, M).call(this, e, "radiusValues", i.trim() === "" ? void 0 : i);
    }), v(this, Je, (e, t) => () => {
      l(this, s, M).call(this, e, "alignment", t);
    }), v(this, Ke, (e) => (t) => {
      const a = t.detail.rawValue, i = typeof a == "string" ? a : String(a);
      l(this, s, M).call(this, e, "heightValues", i.trim() === "" ? void 0 : i);
    }), v(this, et, () => {
      this._layers = [...this._layers, Oe(this._layers.length)];
    }), v(this, tt, () => {
      this._svgSettings = structuredClone(Et), this._globalSettings = structuredClone(Bt), this._layers = [Oe(0)];
    }), v(this, at, async () => {
      const e = u(this, s, we).data;
      e && (await navigator.clipboard.writeText(JSON.stringify(e, null, 2)), this._copied = !0, u(this, _e)?.peek("positive", {
        data: {
          headline: "Output copied",
          message: "The resolved layer output is now on your clipboard."
        }
      }), window.clearTimeout(u(this, $e)), Rt(this, $e, window.setTimeout(() => {
        this._copied = !1;
      }, 1600)));
    }), v(this, it, async () => {
      const e = u(this, s, we).data;
      e && await oa(this, Ma, {
        data: {
          headline: "Generated output",
          json: JSON.stringify(e, null, 2)
        }
      }).catch(() => {
      });
    }), v(this, nt, (e) => {
      e.target === e.currentTarget && e.detail.action === "add" && u(this, et).call(this);
    }), v(this, rt, (e) => {
      e.target === e.currentTarget && (this._layersPanelOpen = e.detail.open);
    }), v(this, st, (e) => {
      this._svgPanelOpen = e.detail.open;
    }), v(this, lt, (e) => {
      this._geometryPanelOpen = e.detail.open;
    }), this.consumeContext(ca, (e) => {
      Rt(this, _e, e);
    });
  }
  render() {
    const e = u(this, s, we), t = e.data, a = t?.layers.filter((i) => i.visible) ?? [];
    return m`
      <div class="layout">
        <div class="toolbar">
          <h1>Circular Sector Builder</h1>
          <div class="toolbar-actions">
            <uui-button look="secondary" @click=${u(this, tt)}>Reset</uui-button>
            <uui-button look="secondary" @click=${u(this, it)}>
              Show output
            </uui-button>
            <uui-button
              look="primary"
              color="positive"
              ?disabled=${!t}
              @click=${u(this, at)}>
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
              @open-change=${u(this, st)}>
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
                  @value-change=${u(this, He).call(this, "title")}>
                </casko-value-set-input>
              </casko-compact-field>

              <div class="fields compact-grid">
                ${l(this, s, C).call(this, {
      label: "Width",
      description: "Rendered SVG width.",
      value: this._svgSettings.width,
      min: 1,
      step: 1,
      onInput: u(this, R).call(this, "width")
    })}
                ${l(this, s, C).call(this, {
      label: "Height",
      description: "Rendered SVG height.",
      value: this._svgSettings.height,
      min: 1,
      step: 1,
      onInput: u(this, R).call(this, "height")
    })}
                ${l(this, s, C).call(this, {
      label: "ViewBox X",
      description: "Left position of the SVG viewBox.",
      value: this._svgSettings.viewBoxX,
      step: 1,
      onInput: u(this, R).call(this, "viewBoxX")
    })}
                ${l(this, s, C).call(this, {
      label: "ViewBox Y",
      description: "Top position of the SVG viewBox.",
      value: this._svgSettings.viewBoxY,
      step: 1,
      onInput: u(this, R).call(this, "viewBoxY")
    })}
                ${l(this, s, C).call(this, {
      label: "ViewBox width",
      description: "Width of the SVG viewBox.",
      value: this._svgSettings.viewBoxWidth,
      min: 1,
      step: 1,
      onInput: u(this, R).call(this, "viewBoxWidth")
    })}
                ${l(this, s, C).call(this, {
      label: "ViewBox height",
      description: "Height of the SVG viewBox.",
      value: this._svgSettings.viewBoxHeight,
      min: 1,
      step: 1,
      onInput: u(this, R).call(this, "viewBoxHeight")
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
              @open-change=${u(this, lt)}>
              <div class="layer-body">
                <div class="box-intro">
                  These values are the fallback for every layer unless the layer sets its own
                  override.
                </div>

                ${l(this, s, ot).call(this, {
      label: "Values",
      description: "Positive values separated by spaces, commas, or new lines.",
      value: this._globalSettings.values,
      distributeValues: this._globalSettings.distributeValues,
      totalValue: l(this, s, Be).call(this, this._globalSettings.values, this._globalSettings.distributeValues, this._globalSettings.totalValue),
      onInput: u(this, De),
      onDistributeToggle: u(this, We),
      onTotalInput: u(this, T).call(this, "totalValue")
    })}

                <div class="fields compact-grid">
                  ${l(this, s, ee).call(this, {
      label: "Radius values",
      description: "One or more positive radius values separated by spaces, commas, or new lines.",
      value: this._globalSettings.radiusValues,
      onInput: u(this, Ne)
    })}
                  ${l(this, s, ee).call(this, {
      label: "Height values",
      description: "One or more positive height values separated by spaces, commas, or new lines.",
      value: this._globalSettings.heightValues,
      onInput: u(this, qe)
    })}
                </div>

                <div class="fields compact-grid">
                  ${l(this, s, C).call(this, {
      label: "Theta",
      description: "Rotation in degrees.",
      value: this._globalSettings.thetaDegrees,
      min: -180,
      max: 180,
      step: 1,
      onInput: u(this, T).call(this, "thetaDegrees")
    })}
                  ${l(this, s, ct).call(this, {
      label: "Alignment",
      value: this._globalSettings.alignment,
      description: "Choose whether theta represents the start, center, or end of the first sector.",
      onChange: (i) => u(this, Ge).call(this, i)
    })}
                </div>

                <div class="fields compact-grid">
                  ${l(this, s, C).call(this, {
      label: "Gap",
      description: "Space between sectors.",
      value: this._globalSettings.gap,
      min: 0,
      max: 48,
      step: 1,
      onInput: u(this, T).call(this, "gap")
    })}
                  ${l(this, s, C).call(this, {
      label: "Border radius",
      description: "Rounds the rendered sector path corners.",
      value: this._globalSettings.borderRadius,
      min: 0,
      max: 48,
      step: 1,
      onInput: u(this, T).call(this, "borderRadius")
    })}
                </div>

                <div class="fields compact-grid">
                  ${l(this, s, C).call(this, {
      label: "Center X",
      description: "Horizontal center position of the sector set.",
      value: this._globalSettings.centerX,
      min: 0,
      max: L,
      step: 1,
      onInput: u(this, T).call(this, "centerX")
    })}
                  ${l(this, s, C).call(this, {
      label: "Center Y",
      description: "Vertical center position of the sector set.",
      value: this._globalSettings.centerY,
      min: 0,
      max: L,
      step: 1,
      onInput: u(this, T).call(this, "centerY")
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
              @open-change=${u(this, rt)}
              @details-box-action=${u(this, nt)}>
              <div class="layer-stack">
                ${this._layers.map((i) => {
      const r = l(this, s, Se).call(this, i.settings), n = i.settings.values ?? r.values, c = i.settings.distributeValues ?? r.distributeValues, h = i.settings.totalValue ?? r.totalValue, p = l(this, s, Be).call(this, n, c, h);
      return m`
                    <casko-details-box
                      class="layer-card"
                      .headline=${i.name}
                      headline-editable
                      .open=${!i.collapsed}
                      .visible=${i.visible}
                      .expandActionLabel=${"Expand layer"}
                      .collapseActionLabel=${"Collapse layer"}
                      .seeActionLabel=${"Show layer"}
                      .unseeActionLabel=${"Hide layer"}
                      .removeActionLabel=${this._layers.length === 1 ? "" : "Remove layer"}
                      @headline-change=${u(this, Fe).call(this, i.id)}
                      @open-change=${u(this, Ye).call(this, i.id)}
                      @visible-change=${u(this, ze).call(this, i.id)}
                      @details-box-action=${u(this, Ue).call(this, i.id)}>
                      <div class="layer-body">
                        ${l(this, s, ot).call(this, {
        label: "Values override",
        description: "Positive values separated by spaces, commas, or new lines. Leave blank to use global values.",
        value: i.settings.values ?? "",
        placeholder: r.values,
        distributeValues: c,
        totalValue: p,
        onInput: u(this, Qe).call(this, i.id),
        onDistributeToggle: u(this, je).call(this, i.id),
        onTotalInput: u(this, Xe).call(this, i.id)
      })}

                        <div class="fields compact-grid">
                          ${l(this, s, ee).call(this, {
        label: "Radius override",
        description: "One or more positive radius values separated by spaces, commas, or new lines.",
        value: i.settings.radiusValues ?? "",
        placeholder: r.radiusValues,
        onInput: u(this, Ze).call(this, i.id)
      })}
                          ${l(this, s, ee).call(this, {
        label: "Height override",
        description: "One or more positive height values separated by spaces, commas, or new lines.",
        value: i.settings.heightValues ?? "",
        placeholder: r.heightValues,
        onInput: u(this, Ke).call(this, i.id)
      })}
                        </div>

                        <div class="fields compact-grid">
                          ${l(this, s, Q).call(this, {
        label: "Theta",
        description: "Rotation in degrees.",
        value: i.settings.thetaDegrees,
        placeholder: r.thetaDegrees,
        min: -180,
        max: 180,
        step: 1,
        onInput: u(this, G).call(this, i.id, "thetaDegrees")
      })}
                          ${l(this, s, ct).call(this, {
        label: "Alignment",
        value: r.alignment,
        description: "Choose whether theta represents the start, center, or end of the first sector.",
        onChange: (w) => u(this, Je).call(this, i.id, w)
      })}
                        </div>

                        <div class="fields compact-grid">
                          ${l(this, s, Q).call(this, {
        label: "Gap",
        description: "Space between sectors.",
        value: i.settings.gap,
        placeholder: r.gap,
        min: 0,
        max: 48,
        step: 1,
        onInput: u(this, G).call(this, i.id, "gap")
      })}
                          ${l(this, s, Q).call(this, {
        label: "Border radius",
        description: "Rounds the rendered sector path corners.",
        value: i.settings.borderRadius,
        placeholder: r.borderRadius,
        min: 0,
        max: 48,
        step: 1,
        onInput: u(this, G).call(this, i.id, "borderRadius")
      })}
                        </div>

                        <div class="fields compact-grid">
                          ${l(this, s, Q).call(this, {
        label: "Center X",
        description: "Horizontal center position of the sector set.",
        value: i.settings.centerX,
        placeholder: r.centerX,
        min: 0,
        max: L,
        step: 1,
        onInput: u(this, G).call(this, i.id, "centerX")
      })}
                          ${l(this, s, Q).call(this, {
        label: "Center Y",
        description: "Vertical center position of the sector set.",
        value: i.settings.centerY,
        placeholder: r.centerY,
        min: 0,
        max: L,
        step: 1,
        onInput: u(this, G).call(this, i.id, "centerY")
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
                  ${t ? $t`
                        <svg
                          width=${String(this._svgSettings.width)}
                          height=${String(this._svgSettings.height)}
                          viewBox=${`${this._svgSettings.viewBoxX} ${this._svgSettings.viewBoxY} ${this._svgSettings.viewBoxWidth} ${this._svgSettings.viewBoxHeight}`}
                          aria-label=${this._svgSettings.title || "Circular sector preview"}>
                          <title>${this._svgSettings.title}</title>
                          <circle
                            cx=${String(this._globalSettings.centerX)}
                            cy=${String(this._globalSettings.centerY)}
                            r=${String(l(this, s, Zt).call(this))}
                            class="guide-circle">
                          </circle>

                          ${a.map(
      (i) => i.sectors.map(
        (r) => $t`
                                <path
                                  d=${r.path}
                                  fill=${r.fill}
                                  fill-opacity="0.76"
                                  stroke="#16324f"
                                  stroke-width="2">
                                </path>
                              `
      )
    )}
                        </svg>
                      ` : m`<div class="error-panel">${e.error}</div>`}
                </div>

                ${t ? l(this, s, ta).call(this, t) : null}

                ${t ? m`
                      <div class="layer-summary-list">
                        ${t.layers.map((i) => m`
                          <div class="layer-summary-item">
                            <strong>${i.name}</strong>
                            <span>${i.visible ? "Visible" : "Hidden"}</span>
                            <span>${i.sectors.length} sectors</span>
                          </div>
                        `)}
                      </div>
                    ` : null}
              </div>
            </uui-box>
          </div>
        </div>
      </div>
    `;
  }
};
_e = /* @__PURE__ */ new WeakMap();
$e = /* @__PURE__ */ new WeakMap();
s = /* @__PURE__ */ new WeakSet();
we = function() {
  try {
    return {
      data: {
        svg: this._svgSettings,
        globalSettings: this._globalSettings,
        layers: this._layers.map(
          (e, t) => l(this, s, Ut).call(this, e, t)
        )
      }
    };
  } catch (e) {
    return {
      error: e instanceof Error ? e.message : "Unable to generate circular sector preview."
    };
  }
};
Ut = function(e, t) {
  const a = l(this, s, Se).call(this, e.settings), i = l(this, s, ft).call(this, a.values), r = l(this, s, yt).call(this, a.radiusValues), n = l(this, s, Qt).call(this, a.heightValues);
  if (i.length === 0)
    throw new Error(`Layer "${e.name}" needs at least one positive value.`);
  if (r.length === 0)
    throw new Error(`Layer "${e.name}" needs at least one positive radius value.`);
  if (n.length === 0)
    throw new Error(`Layer "${e.name}" needs at least one positive height value.`);
  const c = i.reduce((j, O) => j + O, 0), h = a.distributeValues, p = h ? c : Math.max(a.totalValue, c), w = i[0] / p, I = l(this, s, Jt).call(this, w * Math.PI * 2, a.alignment);
  let re = 0;
  const ke = i.map((j, O) => {
    const X = j / p, se = r[O % r.length], D = n[O % n.length], F = l(this, s, Kt).call(this, a.thetaDegrees) + I + re * Math.PI * 2, J = wa.createCircularSectorViewModel({
      center: { x: a.centerX, y: a.centerY },
      radius: se,
      ratio: X,
      theta: F,
      gap: a.gap,
      height: D,
      borderRadius: a.borderRadius
    });
    return re += X, {
      index: O,
      inputValue: j,
      appliedRadius: se,
      appliedHeight: D,
      normalizedRatio: X,
      fill: l(this, s, ea).call(this, t, O),
      viewModel: J,
      path: $a.buildCircularSectorPath(J, a.borderRadius)
    };
  });
  return {
    id: e.id,
    name: e.name,
    visible: e.visible,
    distributeValues: a.distributeValues,
    totalValue: p,
    usedDistributedValues: h,
    authoredSettings: e.settings,
    effectiveSettings: a,
    sectors: ke
  };
};
Se = function(e) {
  return {
    values: e.values ?? this._globalSettings.values,
    distributeValues: e.distributeValues ?? this._globalSettings.distributeValues,
    totalValue: e.totalValue ?? this._globalSettings.totalValue,
    centerX: e.centerX ?? this._globalSettings.centerX,
    centerY: e.centerY ?? this._globalSettings.centerY,
    radiusValues: e.radiusValues ?? this._globalSettings.radiusValues,
    alignment: e.alignment ?? this._globalSettings.alignment,
    thetaDegrees: e.thetaDegrees ?? this._globalSettings.thetaDegrees,
    gap: e.gap ?? this._globalSettings.gap,
    heightValues: e.heightValues ?? this._globalSettings.heightValues,
    borderRadius: e.borderRadius ?? this._globalSettings.borderRadius
  };
};
ft = function(e) {
  return Ae(e, "textarea").map((t) => Number(t)).filter((t) => Number.isFinite(t) && t > 0);
};
yt = function(e) {
  return Ae(e, "text").map((t) => Number(t)).filter((t) => Number.isFinite(t) && t > 0);
};
Qt = function(e) {
  return Ae(e, "text").map((t) => Number(t)).filter((t) => Number.isFinite(t) && t > 0);
};
Zt = function() {
  return l(this, s, yt).call(this, this._globalSettings.radiusValues)[0] ?? 0;
};
Be = function(e, t, a) {
  if (t) return a;
  const i = l(this, s, ft).call(this, e).reduce((r, n) => r + n, 0);
  return Math.max(a, i);
};
Jt = function(e, t) {
  return t === "mid" ? -e / 2 : t === "end" ? -e : 0;
};
Kt = function(e) {
  return e * Math.PI / 180;
};
ea = function(e, t) {
  return Dt[(e * 2 + t) % Dt.length];
};
N = function(e, t) {
  this._globalSettings = {
    ...this._globalSettings,
    [e]: t
  };
};
Ee = function(e, t) {
  this._svgSettings = {
    ...this._svgSettings,
    [e]: t
  };
};
ie = function(e, t) {
  this._layers = this._layers.map(
    (a) => a.id === e ? t(a) : a
  );
};
M = function(e, t, a) {
  l(this, s, ie).call(this, e, (i) => ({
    ...i,
    settings: {
      ...i.settings,
      [t]: a
    }
  }));
};
T = /* @__PURE__ */ new WeakMap();
De = /* @__PURE__ */ new WeakMap();
We = /* @__PURE__ */ new WeakMap();
Ne = /* @__PURE__ */ new WeakMap();
Ge = /* @__PURE__ */ new WeakMap();
qe = /* @__PURE__ */ new WeakMap();
He = /* @__PURE__ */ new WeakMap();
R = /* @__PURE__ */ new WeakMap();
je = /* @__PURE__ */ new WeakMap();
Xe = /* @__PURE__ */ new WeakMap();
Fe = /* @__PURE__ */ new WeakMap();
Ye = /* @__PURE__ */ new WeakMap();
ze = /* @__PURE__ */ new WeakMap();
Ue = /* @__PURE__ */ new WeakMap();
G = /* @__PURE__ */ new WeakMap();
Qe = /* @__PURE__ */ new WeakMap();
Ze = /* @__PURE__ */ new WeakMap();
Je = /* @__PURE__ */ new WeakMap();
Ke = /* @__PURE__ */ new WeakMap();
et = /* @__PURE__ */ new WeakMap();
tt = /* @__PURE__ */ new WeakMap();
at = /* @__PURE__ */ new WeakMap();
it = /* @__PURE__ */ new WeakMap();
nt = /* @__PURE__ */ new WeakMap();
rt = /* @__PURE__ */ new WeakMap();
st = /* @__PURE__ */ new WeakMap();
lt = /* @__PURE__ */ new WeakMap();
C = function(e) {
  return m`
      <casko-compact-field
        .label=${e.label}
        .description=${e.description ?? ""}
        inline-control>
        <casko-value-set-input
          class="compact-input"
          type="number"
          .value=${e.value}
          .min=${e.min}
          .max=${e.max}
          .step=${e.step}
          ?disabled=${e.disabled ?? !1}
          @value-change=${e.onInput}>
        </casko-value-set-input>
      </casko-compact-field>
    `;
};
ee = function(e) {
  return m`
      <casko-compact-field
        .label=${e.label}
        .description=${e.description ?? ""}>
        <casko-value-set-input
          type="text"
          .value=${e.value}
          .placeholder=${e.placeholder ?? ""}
          @value-change=${e.onInput}>
        </casko-value-set-input>
      </casko-compact-field>
    `;
};
ot = function(e) {
  return m`
      <div class="values-controls-row">
        <casko-compact-field
          class="values-field"
          .label=${e.label}
          .description=${e.description ?? ""}>
          <casko-value-set-input
            class="value-row-input"
            type="text"
            .value=${e.value}
            .placeholder=${e.placeholder ?? ""}
            @value-change=${e.onInput}>
          </casko-value-set-input>
        </casko-compact-field>

        <div class="values-toggle-wrap">
          <uui-button
            compact
            look="secondary"
            label="Distribute values"
            title="Distribute values"
            @click=${e.onDistributeToggle}>
            <uui-icon
              name=${e.distributeValues ? "icon-target" : "icon-shape-circle"}></uui-icon>
          </uui-button>
        </div>
        <casko-compact-field
          class="values-total-field"
          .label=${"Total"}
          .description=${"Minimum total used when distribute values is off."}>
          <casko-value-set-input
            class="compact-input"
            type="number"
            .value=${e.totalValue}
            .min=${1}
            .step=${1}
            @value-change=${e.onTotalInput}>
          </casko-value-set-input>
        </casko-compact-field>
      </div>
    `;
};
ct = function(e) {
  return m`
      <casko-compact-field
        .label=${e.label}
        .description=${e.description ?? ""}
        inline-control>
        <uui-action-bar>
          <uui-button
            compact
            look=${e.value === "start" ? "primary" : "secondary"}
            label="Align start"
            title="Align start"
            @click=${e.onChange("start")}>
            <uui-icon name="icon-text-align-left"></uui-icon>
          </uui-button>
          <uui-button
            compact
            look=${e.value === "mid" ? "primary" : "secondary"}
            label="Align middle"
            title="Align middle"
            @click=${e.onChange("mid")}>
            <uui-icon name="icon-text-align-justify"></uui-icon>
          </uui-button>
          <uui-button
            compact
            look=${e.value === "end" ? "primary" : "secondary"}
            label="Align end"
            title="Align end"
            @click=${e.onChange("end")}>
            <uui-icon name="icon-text-align-right"></uui-icon>
          </uui-button>
        </uui-action-bar>
      </casko-compact-field>
    `;
};
Q = function(e) {
  return m`
      <casko-compact-field
        .label=${e.label}
        .description=${e.description ?? ""}
        inline-control>
        <casko-value-set-input
          class="compact-input"
          type="number"
          .value=${e.value !== void 0 ? e.value : ""}
          .placeholder=${String(e.placeholder)}
          .min=${e.min}
          .max=${e.max}
          .step=${e.step}
          @value-change=${e.onInput}>
        </casko-value-set-input>
      </casko-compact-field>
    `;
};
ta = function(e) {
  const t = e.layers.filter((i) => i.visible), a = t.flatMap((i) => i.sectors);
  return m`
      <div class="summary-grid">
        <div class="stat-card">
          <span class="stat-label">Layers</span>
          <strong>${e.layers.length}</strong>
        </div>
        <div class="stat-card">
          <span class="stat-label">Visible layers</span>
          <strong>${t.length}</strong>
        </div>
        <div class="stat-card">
          <span class="stat-label">Rendered sectors</span>
          <strong>${a.length}</strong>
        </div>
      </div>
    `;
};
k.styles = [
  xe`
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
    `
];
E([
  H()
], k.prototype, "_globalSettings", 2);
E([
  H()
], k.prototype, "_svgSettings", 2);
E([
  H()
], k.prototype, "_layers", 2);
E([
  H()
], k.prototype, "_layersPanelOpen", 2);
E([
  H()
], k.prototype, "_svgPanelOpen", 2);
E([
  H()
], k.prototype, "_geometryPanelOpen", 2);
E([
  H()
], k.prototype, "_copied", 2);
k = E([
  Ce("circular-sector-dashboard")
], k);
const Da = k;
export {
  k as CircularSectorDashboardElement,
  Da as default
};
//# sourceMappingURL=circular-sector.dashboard-Be4OJSXu.js.map
