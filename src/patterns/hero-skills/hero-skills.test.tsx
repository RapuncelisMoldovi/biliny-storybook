import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { HeroSkills, type HeroSkill } from "./hero-skills";

const skills: HeroSkill[] = [
  {
    id: "vypad",
    name: "Выпад",
    unlock: 1,
    ultimate: false,
    rank: 2,
    unlocked: true,
    cost: 9,
    cooldown: 2,
    description: "173% урона, пробитие 30%",
    icon: "/skills/vypad.png",
  },
  {
    id: "klich",
    name: "Боевой клич",
    unlock: 6,
    ultimate: false,
    rank: null,
    unlocked: false,
    cost: 10,
    cooldown: 4,
    description: "Мощь: +40% к урону на 3 р.",
  },
  {
    id: "sokrushenie",
    name: "Сокрушение",
    unlock: 7,
    ultimate: true,
    rank: null,
    unlocked: true,
    cost: 20,
    cooldown: 0,
    description: "270% урона, пробитие 50% · Оглушение",
  },
];

describe("HeroSkills", () => {
  it("names the panel, its class and every skill with rank, unlock, cost and cooldown", () => {
    render(<HeroSkills skills={skills} classLabel="Ратник · уровень 5" />);
    expect(screen.getByRole("heading", { name: "Путь класса" })).toBeInTheDocument();
    expect(screen.getByText("Ратник · уровень 5")).toBeInTheDocument();
    expect(screen.getByText("Выпад")).toBeInTheDocument();
    expect(screen.getByText("ранг 2")).toBeInTheDocument();
    expect(screen.getByText("173% урона, пробитие 30%")).toBeInTheDocument();
    expect(screen.getByText("9 Духа")).toBeInTheDocument();
    expect(screen.getByText("КД 2 р.")).toBeInTheDocument();
  });

  it("explains a locked skill by its unlock level and keeps an ultimate rankless", () => {
    render(<HeroSkills skills={skills} classLabel="Ратник · уровень 5" />);
    expect(screen.getByText("откроется на 6-м уровне")).toBeInTheDocument();
    expect(screen.getByText("ульта")).toBeInTheDocument();
    expect(screen.getByText("без перезарядки")).toBeInTheDocument();
    expect(document.querySelectorAll(".hero-skill--locked")).toHaveLength(1);
    expect(screen.queryByText("ранг 1")).toBeNull();
  });
});
