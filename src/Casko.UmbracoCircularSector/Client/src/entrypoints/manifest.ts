export const manifests: Array<UmbExtensionManifest> = [
  {
    name: "Casko Umbraco Circular Sector Entrypoint",
    alias: "Casko.UmbracoCircularSector.Entrypoint",
    type: "backofficeEntryPoint",
    js: () => import("./entrypoint.js"),
  },
];
