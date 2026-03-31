const a = [
  {
    name: "Casko Umbraco Circular Sector Entrypoint",
    alias: "Casko.UmbracoCircularSector.Entrypoint",
    type: "backofficeEntryPoint",
    js: () => import("./entrypoint-CuqOucYJ.js")
  }
], o = [
  {
    name: "Casko Umbraco Circular Sector Dashboard",
    alias: "Casko.UmbracoCircularSector.Dashboard",
    type: "dashboard",
    js: () => import("./circular-sector.dashboard-Be4OJSXu.js"),
    meta: {
      label: "Circular Sector Builder",
      pathname: "circular-sector-builder"
    },
    conditions: [
      {
        alias: "Umb.Condition.SectionAlias",
        match: "Umb.Section.Content"
      }
    ]
  }
], t = [
  {
    type: "modal",
    alias: "Casko.UmbracoCircularSector.Modal.Output",
    name: "Circular Sector Output Modal",
    element: () => import("./output-modal.element-BsfLPsNB.js")
  }
], r = [
  ...a,
  ...o,
  ...t
];
export {
  r as manifests
};
//# sourceMappingURL=casko-umbraco-circular-sector.js.map
