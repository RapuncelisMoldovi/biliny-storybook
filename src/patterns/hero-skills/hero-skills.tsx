import { Chip } from "../../components/chip/chip";
import "./hero-skills.css";

export type HeroSkill = {
  id: string;
  name: string;
  icon?: string;
  unlock: number;
  ultimate: boolean;
  rank: number | null;
  unlocked: boolean;
  cost: number;
  cooldown: number;
  description: string;
};

export type HeroSkillsProps = {
  skills: HeroSkill[];
  /** The class and level the projection belongs to. */
  classLabel?: string;
};

/** The hero sheet's class skill list: unlock level, current rank, cost, cooldown and rank-scaled copy. */
export function HeroSkills({ skills, classLabel }: HeroSkillsProps) {
  return (
    <section className="hero-skills" aria-labelledby="hero-skills-heading">
      <div className="hero-skills__head">
        <div>
          <div className="cap">Умения и ранги</div>
          <h2 id="hero-skills-heading">Путь класса</h2>
        </div>
        {classLabel ? <div className="hero-skills__class">{classLabel}</div> : null}
      </div>
      <ul className="hero-skills__list">
        {skills.map((skill) => (
          <li key={skill.id} className={skill.unlocked ? "hero-skill" : "hero-skill hero-skill--locked"}>
            <div className="hero-skill__body">
              {skill.icon ? (
                <img className="hero-skill__icon" src={skill.icon} alt="" aria-hidden="true" />
              ) : null}
              <div className="hero-skill__main">
                <div className="hero-skill__title">
                  <span className="hero-skill__name">{skill.name}</span>
                  {!skill.unlocked ? (
                    <Chip>{"откроется на " + skill.unlock + "-м уровне"}</Chip>
                  ) : skill.ultimate ? (
                    <Chip tone="gold">ульта</Chip>
                  ) : skill.rank !== null ? (
                    <Chip tone="gold">{"ранг " + skill.rank}</Chip>
                  ) : null}
                  {skill.unlocked ? <Chip>{"ур. " + skill.unlock}</Chip> : null}
                </div>
                <p className="hero-skill__desc">{skill.description}</p>
              </div>
            </div>
            <div className="hero-skill__meta">
              <span>{skill.cost + " Духа"}</span>
              <span>{skill.cooldown > 0 ? "КД " + skill.cooldown + " р." : "без перезарядки"}</span>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
