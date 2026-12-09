import type { ReactNode } from "react";
import { SkillButton, type SkillButtonProps } from "../../components/skill-button/skill-button";

export type ActionBarProps = {
  /** Eleven 64 px squares in four groups. */
  skills?: SkillButtonProps[];
  /** Optional line above the tiles; screens usually leave it empty. */
  hint?: ReactNode;
};

/**
 * The 88 px footer of combat: square abilities with hover tooltips, grouped by kind and
 * retreat pushed to the far edge. The map's confirmation lives in the destination card,
 * not here.
 */
export function ActionBar({ skills, hint }: ActionBarProps) {
  const list = skills ?? [];

  return (
    <footer className="action-bar action-bar--skills" role="group" aria-label="Действия в бою">
      {hint ? <p className="action-bar__hint">{hint}</p> : null}
      {list.map((skill, index) => {
        const edge = list.length === 1 ? "center" : index < 2 ? "start" : index >= list.length - 2 ? "end" : "center";
        return (
          <SkillButton
            key={skill.id}
            {...skill}
            edge={edge}
            groupStart={index > 0 && list[index - 1]?.group !== skill.group}
          />
        );
      })}
    </footer>
  );
}
