import type { ReactNode } from "react";
import { Button } from "../../components/button/button";
import { SkillButton, type SkillButtonProps } from "../../components/skill-button/skill-button";

export type ActionBarProps = {
  /** Combat: eleven 64 px squares. */
  skills?: SkillButtonProps[];
  /** Travel: a hint and a single primary action. */
  hint?: ReactNode;
  action?: { label: string; onClick?: () => void };
};

/**
 * The 88 px footer. Combat carries square abilities with hover tooltips; travel carries
 * a hint and one action. The retreat sits on the far right, away from the rotation.
 */
export function ActionBar({ skills, hint, action }: ActionBarProps) {
  if (hint || action) {
    return (
      <footer className="action-bar action-bar--travel">
        <p className="action-bar__hint">{hint}</p>
        {action ? (
          <Button variant="primary" size="lg" onClick={action.onClick}>
            {action.label}
          </Button>
        ) : null}
      </footer>
    );
  }

  const list = skills ?? [];

  return (
    <footer className="action-bar action-bar--skills" role="toolbar" aria-label="Действия в бою">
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
