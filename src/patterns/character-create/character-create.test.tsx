import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { CharacterCreate, type CreateClassOption, type CreateGodOption } from "./character-create";

const CLASSES: CreateClassOption[] = [
  {
    id: "ratnik",
    name: "Ратник",
    role: "Стойкий боец",
    profile: "Сила",
    lore: "Стоит у ворот.",
    silhouette: "Меч и кольчуга.",
    starterKit: "Меч железный",
    derivedSummary: "Здоровье 116 · Урон 15",
    skills: ["Выпад"],
    art: { m: "/ratnik-m.jpg", f: "/ratnik-f.jpg" },
  },
  {
    id: "strelets",
    name: "Стрелец",
    role: "Лесной охотник",
    profile: "Ловкость",
    lore: "Одна стрела.",
    silhouette: "Тисовый лук и колчан.",
    starterKit: "Лук охотничий",
    derivedSummary: "Здоровье 95 · Крит 13%",
    skills: ["Прицельный выстрел"],
  },
];

const GODS: CreateGodOption[] = [
  { id: "perun", name: "Перун", domain: "Гроза и сила", boon: "+5% к силе удара", firstPrayer: "Громовой удар" },
  { id: "veles", name: "Велес", domain: "Чаща", boon: "+5% к криту", firstPrayer: "Сглаз" },
];

describe("Character create", () => {
  it("switches Ratnik M/F portrait and shows slot placeholder for classes without art", () => {
    render(<CharacterCreate classes={CLASSES} gods={GODS} />);
    expect(screen.getByRole("img", { name: "Ратник (мужчина)" })).toHaveAttribute("src", "/ratnik-m.jpg");

    fireEvent.click(screen.getByRole("button", { name: "Женский" }));
    expect(screen.getByRole("img", { name: "Ратник (женщина)" })).toHaveAttribute("src", "/ratnik-f.jpg");

    fireEvent.click(screen.getByRole("button", { name: /Стрелец/ }));
    expect(screen.getByRole("img", { name: "Стрелец · женщина · заглушка" })).toBeInTheDocument();
  });

  it("renders validation alert when error is passed", () => {
    render(<CharacterCreate classes={CLASSES} gods={GODS} error="Имя слишком короткое" />);
    expect(screen.getByRole("alert")).toHaveTextContent("Имя слишком короткое");
  });
});
