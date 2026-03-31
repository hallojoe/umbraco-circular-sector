import { UmbModalToken } from "@umbraco-cms/backoffice/modal";

export interface CircularSectorOutputModalData {
  headline: string;
  json: string;
}

export interface CircularSectorOutputModalValue {
  acknowledged: boolean;
}

export const CIRCULAR_SECTOR_OUTPUT_MODAL = new UmbModalToken<
  CircularSectorOutputModalData,
  CircularSectorOutputModalValue
>("Casko.UmbracoCircularSector.Modal.Output", {
  modal: {
    type: "sidebar",
    size: "medium",
  },
});
