import { ArtSlot } from "../../components/art-slot/art-slot";
import { EquipmentSlot } from "../../components/equipment-slot/equipment-slot";
import type { Rarity } from "../../components/rarity/rarity";

export type DollSlot = {
  slotName: string;
  itemName?: string;
  rarity?: Rarity;
  glyph?: string;
  empty?: boolean;
};

export type PaperDollProps = {
  name: string;
  cls: string;
  level: number;
  left: DollSlot[];
  right: DollSlot[];
};

/** Ten slots around a 232×300 portrait. The caption sits 4 px under each slot. */
export function PaperDoll({ name, cls, level, left, right }: PaperDollProps) {
  return (
    <div className="doll">
      <div className="doll__column">
        {left.map((slot) => (
          <EquipmentSlot key={slot.slotName} {...slot} />
        ))}
      </div>
      <div className="doll__center">
        <ArtSlot id="class_ratnik" width={232} height={300} label={`Портрет: ${name}`} />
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
