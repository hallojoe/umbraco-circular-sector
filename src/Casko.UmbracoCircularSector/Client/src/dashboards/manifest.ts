export const manifests: Array<UmbExtensionManifest> = [
  {
    name: "Casko Umbraco Circular Sector Dashboard",
    alias: "Casko.UmbracoCircularSector.Dashboard",
    type: "dashboard",
    js: () => import("./circular-sector.dashboard.js"),
    meta: {
      label: "Circular Sector Builder",
      pathname: "circular-sector-builder",
    },
    conditions: [
      {
        alias: "Umb.Condition.SectionAlias",
        match: "Umb.Section.Content",
      },
    ],
  },
];
