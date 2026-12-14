import bor from "./map/hex/bor.png";
import brod from "./map/hex/brod.png";
import chasovnya from "./map/hex/chasovnya.png";
import fieldA from "./map/hex/field_a.png";
import fieldB from "./map/hex/field_b.png";
import forestA from "./map/hex/forest_a.png";
import forestB from "./map/hex/forest_b.png";
import hillsA from "./map/hex/hills_a.png";
import kladbishe from "./map/hex/kladbishe.png";
import kurgan from "./map/hex/kurgan.png";
import logovo from "./map/hex/logovo.png";
import melnica from "./map/hex/melnica.png";
import ostrog from "./map/hex/ostrog.png";
import pole from "./map/hex/pole.png";
import roadA from "./map/hex/road_a.png";
import roadB from "./map/hex/road_b.png";
import ruinA from "./map/hex/ruin_a.png";
import travy from "./map/hex/travy.png";
import tropa from "./map/hex/tropa.png";
import ves from "./map/hex/ves.png";
import waterA from "./map/hex/water_a.png";
import waterB from "./map/hex/water_b.png";

/**
 * One picture per cell of the Заречье hex field, copied from the game repository's
 * `art/map/hex` (168 × 192, twice the 84 × 96 cell box). The twelve destination cells
 * are named by location id; the ten terrain pictures fill the quiet cells.
 */
export const HEX_ART = {
  ostrog,
  ves,
  bor,
  kurgan,
  pole,
  logovo,
  travy,
  melnica,
  brod,
  chasovnya,
  kladbishe,
  tropa,
  forest_a: forestA,
  forest_b: forestB,
  field_a: fieldA,
  field_b: fieldB,
  water_a: waterA,
  water_b: waterB,
  hills_a: hillsA,
  road_a: roadA,
  road_b: roadB,
  ruin_a: ruinA,
} as const;

export type HexArt = keyof typeof HEX_ART;
