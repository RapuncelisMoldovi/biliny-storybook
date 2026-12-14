import type { Meta, StoryObj } from "@storybook/react-vite";
import { HERO_ART } from "../../assets/hero";
import { CharacterCreate, type CreateClassOption, type CreateGodOption } from "./character-create";

const CLASSES: CreateClassOption[] = [
  {
    id: "ratnik",
    name: "Ратник",
    role: "Стойкий боец · долгий размен",
    profile: "Сила",
    lore: "«Пока ратник стоит у ворот, можно спать. Сам ратник говорит: спи, я посторожу».",
    silhouette: "Прямой меч остриём в землю, кольчуга, красное солнечное колесо.",
    starterKit: "Меч железный · Рубаха льняная · 3 Зелья здоровья",
    derivedSummary: "Здоровье 116 · Дух 30 · Урон 15",
    skills: ["Выпад (1 ур.)", "Рассечение (2 ур.)", "Стойка (4 ур.)", "Боевой клич (6 ур.)", "Сокрушение (7 ур.)"],
    art: { m: HERO_ART.ratnikMale, f: HERO_ART.ratnikFemale },
  },
  {
    id: "strelets",
    name: "Стрелец",
    role: "Лесной охотник · криты и урон",
    profile: "Ловкость",
    lore: "«Одна стрела — один вдох; последнюю он всегда оставляет на дорогу домой».",
    silhouette: "Поза три четверти на опушке бора, тисовый лук и колчан.",
    starterKit: "Лук охотничий · Рубаха льняная · 3 Зелья здоровья",
    derivedSummary: "Здоровье 95 · Дух 30 · Крит 13%",
    skills: ["Прицельный выстрел (1 ур.)", "Град стрел (2 ур.)", "Шаг назад (4 ур.)", "Смертельный залп (7 ур.)"],
    art: { m: HERO_ART.streletsMale, f: HERO_ART.streletsFemale },
  },
  {
    id: "plastun",
    name: "Пластун",
    role: "Тень троп · скрытность и яд",
    profile: "Ловкость",
    lore: "«Тихий ответ рода на то, против чего не хватает стены».",
    silhouette: "Низкая стойка, капюшон, латаный плащ, костяной нож.",
    starterKit: "Нож костяной · Рубаха льняная · 3 Зелья здоровья",
    derivedSummary: "Здоровье 95 · Дух 36 · Уклон 11%",
    skills: ["Удар в спину (1 ур.)", "Отравленный клинок (2 ур.)", "Скрытность (4 ур.)", "Удар из тьмы (7 ур.)"],
    art: { m: HERO_ART.plastunMale },
  },
  {
    id: "volhv",
    name: "Волхв",
    role: "Магия мимо брони · контроль",
    profile: "Разум",
    lore: "«Волхв не просит. Он называет — и с той стороны отвечают».",
    silhouette: "Ясеневый посох, серые одежды, зола и кость.",
    starterKit: "Посох ясеневый · Рубаха льняная · 3 Зелья здоровья",
    derivedSummary: "Здоровье 95 · Дух 42 · Магрезист 16%",
    skills: ["Огонь (1 ур.)", "Порча (2 ур.)", "Ледяные оковы (4 ур.)", "Навьи оковы (7 ур.)"],
    art: { f: HERO_ART.volkhvFemale },
  },
];

const GODS: CreateGodOption[] = [
  { id: "perun", name: "Перун", domain: "Гроза и сила", boon: "+5% к силе удара", firstPrayer: "Громовой удар (10 духа · кд 3)" },
  { id: "mokosh", name: "Мокошь", domain: "Нить судьбы", boon: "+15% к исцелению", firstPrayer: "Пряжа (8 духа · кд 3)" },
  { id: "veles", name: "Велес", domain: "Чаща и хитрость", boon: "+5% к криту и уклону", firstPrayer: "Сглаз (8 духа · кд 3)" },
  { id: "morana", name: "Морана", domain: "Холод и тишина", boon: "+8% к защите от магии", firstPrayer: "Стужа (9 духа · кд 3)" },
  { id: "svarog", name: "Сварог", domain: "Огонь и железо", boon: "+2 к броне", firstPrayer: "Закалка (7 духа · кд 3)" },
  { id: "stribog", name: "Стрибог", domain: "Ветер и скорость", boon: "Первое действие раньше", firstPrayer: "Порыв (6 духа · кд 3)" },
];

const meta = {
  title: "Patterns/Character creation",
  component: CharacterCreate,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Character creation flow mirrored from `prototype/screens/create.html`: M/F Ратник art, `640×960` slot placeholders for the other three MVP classes, 6 starting gods, and name confirmation.",
      },
    },
  },
  args: { classes: CLASSES, gods: GODS },
} satisfies Meta<typeof CharacterCreate>;

export default meta;
type Story = StoryObj<typeof meta>;

export const RatnikMale: Story = {};

export const RatnikFemale: Story = {
  args: { initialGender: "f" },
};

export const PlastunFemalePlaceholder: Story = {
  args: { initialClassId: "plastun", initialGender: "f", initialGodId: "veles", initialName: "Морока" },
};

export const InvalidName: Story = {
  args: {
    initialName: "А",
    error: "Имя героя должно содержать от 2 до 20 символов (буквы, пробел или дефис).",
  },
};
