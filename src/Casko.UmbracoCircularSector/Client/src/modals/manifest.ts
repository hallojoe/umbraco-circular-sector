export const manifests: Array<UmbExtensionManifest> = [
  {
    type: "modal",
    alias: "Casko.UmbracoCircularSector.Modal.Output",
    name: "Circular Sector Output Modal",
    element: () => import("./output-modal.element.js"),
  },
];
