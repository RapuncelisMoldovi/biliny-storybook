import { describe, expect, it } from "vitest";
import { SKILL_ART } from "../assets/skills";
import { combatSkills, prayers } from "./index";

describe("painted skill icons", () => {
  it("covers all eleven combat skills and both visible prayers", () => {
    expect(combatSkills).toHaveLength(11);
    for (const skill of combatSkills) expect(skill.icon, skill.id).toBeTruthy();
    for (const prayer of prayers) expect(prayer.icon, prayer.name).toBeTruthy();
  });

  it("binds the class and god slots to the right files", () => {
    const byId = Object.fromEntries(combatSkills.map((skill) => [skill.id, skill.icon]));
    expect(byId.attack).toBe(SKILL_ART.attack);
    expect(byId.lunge).toBe(SKILL_ART.vypad);
    expect(byId.stance).toBe(SKILL_ART.stoyka);
    expect(byId.call).toBe(SKILL_ART.klich);
    expect(byId.slash).toBe(SKILL_ART.rassechenie);
    expect(byId.crush).toBe(SKILL_ART.sokrushenie);
    expect(byId.prayer1).toBe(SKILL_ART.pryazha);
    expect(byId.prayer2).toBe(SKILL_ART.sglaz);
    expect(byId.guard).toBe(SKILL_ART.guard);
    expect(byId.item).toBe(SKILL_ART.potion_health);
    expect(byId.flee).toBe(SKILL_ART.flee);
    expect(prayers[0]?.icon).toBe(SKILL_ART.pryazha);
    expect(prayers[1]?.icon).toBe(SKILL_ART.sglaz);
  });
});
