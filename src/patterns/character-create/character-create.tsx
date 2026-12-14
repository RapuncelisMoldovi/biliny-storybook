import { useId, useState } from "react";
import { ArtSlot } from "../../components/art-slot/art-slot";
import { Button } from "../../components/button/button";
import { Chip } from "../../components/chip/chip";
import { Panel } from "../../components/panel/panel";
import "./character-create.css";

export type CharacterGender = "m" | "f";

export type CreateClassOption = {
  id: string;
  name: string;
  role: string;
  profile: string;
  lore: string;
  silhouette: string;
  starterKit: string;
  derivedSummary: string;
  skills: string[];
  art?: { m?: string; f?: string };
};

export type CreateGodOption = {
  id: string;
  name: string;
  domain: string;
  boon: string;
  firstPrayer: string;
};

export type CharacterCreateProps = {
  classes: CreateClassOption[];
  gods: CreateGodOption[];
  initialClassId?: string;
  initialGender?: CharacterGender;
  initialGodId?: string;
  initialName?: string;
  error?: string;
  onSubmit?: (payload: { classId: string; gender: CharacterGender; godId: string; name: string }) => void;
};

/** Character creation pattern mirrored from `prototype/screens/create.html`. */
export function CharacterCreate({
  classes,
  gods,
  initialClassId,
  initialGender = "m",
  initialGodId,
  initialName = "Ведагор",
  error,
  onSubmit,
}: CharacterCreateProps) {
  const [classId, setClassId] = useState(initialClassId ?? classes[0]?.id ?? "");
  const [gender, setGender] = useState<CharacterGender>(initialGender);
  const [godId, setGodId] = useState(initialGodId ?? gods[0]?.id ?? "");
  const [name, setName] = useState(initialName);
  const nameId = useId();

  const currentClass = classes.find((item) => item.id === classId) ?? classes[0];
  const currentGod = gods.find((item) => item.id === godId) ?? gods[0];

  if (!currentClass || !currentGod) return null;

  const genderLabel = gender === "m" ? "мужчина" : "женщина";
  const artSrc = currentClass.art ? (gender === "m" ? currentClass.art.m : currentClass.art.f) : undefined;
  const slotId = `class_${currentClass.id}_${gender}`;

  return (
    <section className="create-flow" aria-label="Создание персонажа">
      <div className="create-flow__head">
        <div>
          <p className="create-flow__kicker">Новый путь · 1-й уровень</p>
          <h1>Создание персонажа</h1>
        </div>
        <span className="create-flow__note">Выбери класс, пол, первого бога-покровителя и имя</span>
      </div>

      <div className="create-flow__grid">
        <Panel className="create-aside" label="Образ и стартовый набор">
          <div className="create-aside__top">
            <span className="create-flow__kicker">Образ героя</span>
            <div className="create-gender" role="group" aria-label="Пол персонажа">
              <button
                type="button"
                className="create-gender__btn"
                aria-pressed={gender === "m"}
                onClick={() => setGender("m")}
              >
                Мужской
              </button>
              <button
                type="button"
                className="create-gender__btn"
                aria-pressed={gender === "f"}
                onClick={() => setGender("f")}
              >
                Женский
              </button>
            </div>
          </div>

          <div className="create-art-frame">
            {artSrc ? (
              <div className="create-art__media">
                <img
                  src={artSrc}
                  alt={`${currentClass.name} (${genderLabel})`}
                  className="create-art__img"
                />
              </div>
            ) : (
              <ArtSlot
                id={slotId}
                width={320}
                height={420}
                label={`${currentClass.name} · ${genderLabel} · заглушка`}
                className="create-art__slot"
              >
                <span className="art-slot__label">
                  {slotId}
                  <br />
                  640×960 · {currentClass.silhouette}
                </span>
              </ArtSlot>
            )}
            <div className="create-art__caption">
              {currentClass.name} · {genderLabel} · {artSrc ? "640×960" : "заглушка"}
            </div>
          </div>

          <blockquote className="create-lore">{currentClass.lore}</blockquote>

          <div className="create-box">
            <span className="create-flow__kicker">Стартовый набор</span>
            <span className="create-box__line">Уровень 1 · 50 ср · 20 / 20 Сил</span>
            <span className="create-box__muted">{currentClass.starterKit}</span>
          </div>
        </Panel>

        <div className="create-main">
          <Panel className="create-step" label="Выбор класса">
            <div className="create-step__head">
              <h2>1. Класс (нельзя сменить позже)</h2>
              <span className="create-flow__note">{currentClass.role}</span>
            </div>

            <div className="create-choices">
              {classes.map((cls) => (
                <button
                  key={cls.id}
                  type="button"
                  className="create-choice"
                  aria-pressed={cls.id === currentClass.id}
                  onClick={() => setClassId(cls.id)}
                >
                  <div className="create-choice__top">
                    <span className="create-choice__name">{cls.name}</span>
                    <span className="create-choice__badge">{cls.profile}</span>
                  </div>
                  <span className="create-box__muted">{cls.role}</span>
                </button>
              ))}
            </div>

            <div className="create-box">
              <div className="create-step__head">
                <span className="create-flow__kicker">Умения класса</span>
                <span className="create-flow__note num">{currentClass.derivedSummary}</span>
              </div>
              <div className="create-skills">
                {currentClass.skills.map((skill) => (
                  <Chip key={skill}>{skill}</Chip>
                ))}
              </div>
            </div>
          </Panel>

          <Panel className="create-step" label="Первый покровитель">
            <div className="create-step__head">
              <h2>2. Первый покровитель</h2>
              <span className="create-flow__note">Второе место откроется на 5-м уровне</span>
            </div>

            <div className="create-gods">
              {gods.map((god) => (
                <button
                  key={god.id}
                  type="button"
                  className="create-choice"
                  aria-pressed={god.id === currentGod.id}
                  onClick={() => setGodId(god.id)}
                >
                  <span className="create-choice__name">{god.name}</span>
                  <span className="create-box__muted">{god.domain}</span>
                </button>
              ))}
            </div>

            <div className="create-box">
              <span className="create-box__line">
                <b>{currentGod.name}</b> — {currentGod.boon}
              </span>
              <span className="create-box__muted">Первая молитва (1-й ур.): {currentGod.firstPrayer}</span>
            </div>
          </Panel>

          <Panel className="create-step" label="Имя и завершение создания">
            <h2>3. Имя героя</h2>
            <div className="create-submit-row">
              <div className="create-box">
                <label htmlFor={nameId} className="sr-only">
                  Имя персонажа
                </label>
                <input
                  id={nameId}
                  type="text"
                  maxLength={20}
                  value={name}
                  placeholder="Имя (2–20 символов)"
                  className="create-input"
                  onChange={(e) => setName(e.target.value)}
                />
                <span className="create-box__muted">
                  После создания ты окажешься на карте у ворот Острога.
                </span>
              </div>
              <Button
                variant="gold"
                size="lg"
                wide
                onClick={() =>
                  onSubmit?.({ classId: currentClass.id, gender, godId: currentGod.id, name })
                }
              >
                Начать путь
              </Button>
            </div>
            {error ? (
              <div className="create-error" role="alert">
                {error}
              </div>
            ) : null}
          </Panel>
        </div>
      </div>
    </section>
  );
}
