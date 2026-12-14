import type { ReactNode } from "react";
import { HERO_ART } from "../../assets/hero";
import { ArtSlot } from "../../components/art-slot/art-slot";
import { Bar } from "../../components/bar/bar";
import { Chip, type ChipTone } from "../../components/chip/chip";
import { Button } from "../../components/button/button";

export type HeroRailProps = {
  name: string;
  cls: string;
  level: number;
  hp: { value: number; max: number };
  sp: { value: number; max: number };
  statuses?: { label: string; tone: ChipTone }[];
  prayers?: { name: string; cost: number; cooldown: number; icon?: string }[];
  footnotes?: string[];
  /** The map adds its section list under the hero; combat passes nothing. */
  children?: ReactNode;
};

/** The left rail: portrait, name, two bars, statuses, prayers. 320 px, never wider. */
export function HeroRail({ name, cls, level, hp, sp, statuses = [], prayers = [], footnotes = [], children }: HeroRailProps) {
  return (
    <aside className="rail" aria-label="Состояние героя">
      <div className="hero-card">
        <ArtSlot id="portrait_ratnik" width={104} height={104} src={HERO_ART.portrait} label="Портрет героя" />
        <div className="hero-card__meta">
          <h2>{name}</h2>
          <div className="cls">
            {cls} · ур. {level}
          </div>
          <div className="statline">
            <span className="statline__label">Здоровье</span>
            <b className="num">
              {hp.value}/{hp.max}
            </b>
          </div>
          <Bar kind="hp" value={hp.value} max={hp.max} label={`Здоровье ${hp.value} из ${hp.max}`} />
          <div className="statline">
            <span>Дух</span>
            <b className="num">
              {sp.value}/{sp.max}
            </b>
          </div>
          <Bar kind="sp" value={sp.value} max={sp.max} label={`Дух ${sp.value} из ${sp.max}`} />
        </div>
      </div>

      {statuses.length ? (
        <section aria-labelledby="statuses">
          <div className="cap" id="statuses" style={{ marginBottom: 8 }}>
            Состояния
          </div>
          <div className="sb-row" style={{ gap: 8 }}>
            {statuses.map((status) => (
              <Chip key={status.label} tone={status.tone} dot>
                {status.label}
              </Chip>
            ))}
          </div>
        </section>
      ) : null}

      {prayers.length ? (
        <section aria-labelledby="prayers">
          <div className="cap" id="prayers" style={{ marginBottom: 8 }}>
            Молитвы
          </div>
          <div className="prayers">
            {prayers.map((prayer) => (
              <Button key={prayer.name} className="prayer">
                <span className="prayer__name">
                  {prayer.icon ? <img className="prayer__icon" src={prayer.icon} alt="" width={24} height={24} /> : null}
                  {prayer.name}
                </span>
                <span className="prayer__meta">
                  {prayer.cost} духа · кд {prayer.cooldown}
                </span>
              </Button>
            ))}
          </div>
        </section>
      ) : null}

      {footnotes.length ? (
        <div className="muted" style={{ fontSize: 12, lineHeight: 1.8 }}>
          {footnotes.map((line) => (
            <div key={line}>{line}</div>
          ))}
        </div>
      ) : null}

      {children}
    </aside>
  );
}
