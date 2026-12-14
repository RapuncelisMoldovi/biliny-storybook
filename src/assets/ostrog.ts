import night from "./ostrog/hub_ostrog_night.jpg";
import day from "./ostrog/hub_ostrog_day.jpg";
import healer from "./ostrog/npc_healer.png";
import merchant from "./ostrog/npc_merchant.png";
import priest from "./ostrog/npc_priest.png";
import voevoda from "./ostrog/npc_voevoda.png";
import tavern from "./ostrog/npc_tavern.png";
import arena from "./ostrog/npc_arena.png";

/** Ostrog hub panoramas (day/night) and all six 640x960 NPC portraits. */
export const OSTROG_ART = {
  night,
  day,
  healer,
  merchant,
  priest,
  voevoda,
  tavern,
  arena,
} as const;
