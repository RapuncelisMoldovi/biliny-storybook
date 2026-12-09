import type { ReactNode } from "react";
import { Button, type ButtonVariant } from "../../components/button/button";

export type ActionItem = {
  id: string;
  label: string;
  /** The cost line under the label: spirit, cooldown or charges. */
  cost?: string;
  variant?: ButtonVariant;
  disabled?: boolean;
};

export type ActionBarProps = {
  actions?: ActionItem[];
  /** Travel mode shows a hint and a single primary action instead of a toolbar. */
  hint?: ReactNode;
  action?: { label: string; onClick?: () => void };
};

/** The 88 px footer. Combat carries eleven actions; travel carries a hint and one action. */
export function ActionBar({ actions, hint, action }: ActionBarProps) {
  if (hint || action) {
    return (
      <footer className="action-bar">
        <p className="action-bar__hint">{hint}</p>
        {action ? (
          <Button variant="primary" size="lg" onClick={action.onClick}>
            {action.label}
          </Button>
        ) : null}
      </footer>
    );
  }

  return (
    <footer className="action-bar" role="toolbar" aria-label="Действия в бою">
      {(actions ?? []).map((item) => (
        <Button
          key={item.id}
          size="lg"
          variant={item.variant}
          disabled={item.disabled}
          className="action-bar__action"
          onClick={() => undefined}
        >
          {item.label}
          {item.cost ? <span className="action-cost">{item.cost}</span> : null}
        </Button>
      ))}
    </footer>
  );
}
