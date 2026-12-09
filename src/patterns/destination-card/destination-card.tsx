import type { ReactNode } from "react";
import { Button } from "../../components/button/button";
import "./destination-card.css";

export type DestinationFact = { label: string; value: string };

export type DestinationAction = {
  label: string;
  /** A real link when the action navigates; a button otherwise. */
  href?: string;
  onClick?: () => void;
  disabled?: boolean;
};

export type DestinationCardProps = {
  name: string;
  summary: string;
  /** The state line: current location, a locked destination or a future landmark. */
  status?: { text: string; tone?: "current" | "muted" };
  facts?: DestinationFact[];
  action: DestinationAction;
  /** The steady sentence under the action; it never repeats the summary. */
  hint?: ReactNode;
};

/**
 * The 280 px right column of the free map: what the selected destination is, what the
 * confirmation costs and the one action that confirms it. Selection alone never moves
 * the character — the action is the only control that does.
 */
export function DestinationCard({ name, summary, status, facts = [], action, hint }: DestinationCardProps) {
  return (
    <aside className="destination-card" aria-labelledby="destination-title">
      <div className="cap">Точка пути</div>
      <h2 id="destination-title">{name}</h2>

      <div className="destination-card__body">
        <p>{summary}</p>

        {status ? (
          <p className={status.tone === "muted" ? "status-note status-note--muted" : "status-note"}>{status.text}</p>
        ) : null}

        {facts.length ? (
          <dl className="destination-facts">
            {facts.map((fact) => (
              <div key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        ) : null}

        <Button
          size="lg"
          variant="primary"
          wide
          href={action.disabled ? undefined : action.href}
          disabled={action.disabled}
          onClick={action.onClick}
        >
          {action.label}
        </Button>
      </div>

      {hint ? <p className="destination-card__hint">{hint}</p> : null}
    </aside>
  );
}
