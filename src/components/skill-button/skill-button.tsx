import "./skill-button.css";
import "../art-slot/art-slot.css";

export type SkillTone = "attack" | "skill" | "ultimate" | "prayer" | "guard" | "item" | "flee";

export type SkillButtonProps = {
  /** Stable skill id; also the future art slot name. */
  id: string;
  name: string;
  /** One sentence for the tooltip: what the skill does, in plain Russian. */
  description: string;
  tone?: SkillTone;
  /** Badge in the corner: spirit cost, cooldown or charges. Omit for a free action. */
  cost?: string;
  /** Small line under the description: «9 духа · кд 2», «1 заряд». */
  meta?: string;
  /** PNG dropped in later; while absent the square shows a placeholder. */
  icon?: string;
  /** Level-derived rank for an unlocked regular skill; omit for attacks, prayers and ultimates. */
  rank?: number;
  /** Placeholder mark, replaced by the painted PNG. */
  glyph?: string;
  /** Bar layout group; a new group gets extra space, the flee action sits on the right. */
  group?: "attack" | "prayer" | "utility" | "flee";
  /** First item of a new group; the bar adds space before it. */
  groupStart?: boolean;
  disabled?: boolean;
  /** Keeps the tooltip open in docs; real use is hover and focus. */
  open?: boolean;
  /** Tooltip alignment at the edges of the bar. */
  edge?: "start" | "center" | "end";
};

/**
 * A 64 px ability square. The art is a PNG when it exists and a labelled placeholder
 * until then; the name and the description live in a tooltip on hover and on focus.
 */
export function SkillButton({
  id,
  name,
  description,
  tone = "skill",
  cost,
  meta,
  icon,
  rank,
  glyph,
  group,
  groupStart = false,
  disabled = false,
  open = false,
  edge = "center",
}: SkillButtonProps) {
  const tooltipId = `skill-tip-${id}`;

  return (
    <div className="skill" data-tone={tone} data-edge={edge} data-group={group} data-group-start={groupStart || undefined} data-open={open || undefined}>
      <button
        type="button"
        className="skill__button"
        aria-label={rank ? `${name}, ранг ${rank}` : name}
        aria-describedby={tooltipId}
        disabled={disabled}
      >
        {icon ? (
          <img className="skill__image" src={icon} alt="" aria-hidden="true" draggable={false} />
        ) : (
          <span className="art-slot skill__placeholder" data-slot={`${id} · 64×64`} aria-hidden="true">
            <span className="skill__glyph">{glyph ?? "✦"}</span>
          </span>
        )}
        {rank ? (
          <span className="skill__rank" aria-hidden="true">
            р. {rank}
          </span>
        ) : null}
        {cost ? <span className="skill__cost num">{cost}</span> : null}
      </button>

      <span className="skill__tooltip" id={tooltipId} role="tooltip">
        <b className="skill__name">{rank ? `${name} · ранг ${rank}` : name}</b>
        <span className="skill__desc">{description}</span>
        {meta ? <span className="skill__meta">{meta}</span> : null}
      </span>
    </div>
  );
}
