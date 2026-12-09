import { HERO_ART } from "../../assets/hero";
import type { GearArt } from "../../assets/gear";
import { ArtSlot } from "../../components/art-slot/art-slot";
import { EquipmentSlot } from "../../components/equipment-slot/equipment-slot";
import type { Rarity } from "../../components/rarity/rarity";

export type DollSlot = {
  slotName: string;
  itemName?: string;
  rarity?: Rarity;
  glyph?: string;
  art?: GearArt;
  empty?: boolean;
  selected?: boolean;
};

export type PaperDollProps = {
  name: string;
  cls: string;
  level: number;
  left: DollSlot[];
  right: DollSlot[];
};

/**
 * Ten slots around the painted portrait. Each slot is 76 px (56 square, 4 gap,
 * 16 caption) on an 84 px step; the 264×392 art is the height of the five slot
 * squares, so it ends level with the last slot. The step matches the mockups.
 */
export function PaperDoll({ name, cls, level, left, right }: PaperDollProps) {
  return (
    <div className="doll">
      <div className="doll__column">
        {left.map((slot) => (
          <EquipmentSlot key={slot.slotName} {...slot} />
        ))}
      </div>
      <div className="doll__center">
        <ArtSlot id="class_ratnik" width={264} height={392} src={HERO_ART.full} label={`Портрет: ${name}`} />
        <span className="doll__name">
          {name} · {cls} · ур. {level}
        </span>
      </div>
      <div className="doll__column">
        {right.map((slot) => (
          <EquipmentSlot key={slot.slotName} {...slot} />
        ))}
      </div>
    </div>
  );
}
