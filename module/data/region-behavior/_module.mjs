import {default as DifficultTerrainRegionBehaviorType} from "./difficult-terrain.mjs";
import {default as RotateAreaRegionBehaviorType} from "./rotate-area.mjs";

export {
  DifficultTerrainRegionBehaviorType,
  RotateAreaRegionBehaviorType
};

export const config = {
  "bb1e.difficultTerrain": DifficultTerrainRegionBehaviorType,
  "bb1e.rotateArea": RotateAreaRegionBehaviorType
};

export const icons = {
  "bb1e.difficultTerrain": "fa-solid fa-hill-rockslide",
  "bb1e.rotateArea": "fa-solid fa-arrows-spin"
};
