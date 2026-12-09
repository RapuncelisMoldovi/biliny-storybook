import type { ReactNode } from "react";
import { LogLine, type LogTone } from "../../components/log-line/log-line";

export type CombatLogProps = {
  lines: { round?: number; tone?: LogTone; text: ReactNode }[];
  advice?: ReactNode;
};

/** The right rail: the last three rounds, then one line of advice. */
export function CombatLog({ lines, advice }: CombatLogProps) {
  return (
    <section className="combat-log" aria-label="Журнал боя" role="log" aria-live="polite">
      <div className="cap">Последние раунды</div>
      {lines.map((line, index) => (
        <LogLine key={index} round={line.round} tone={line.tone}>
          {line.text}
        </LogLine>
      ))}
      {advice ? (
        <>
          <div className="cap" style={{ marginTop: 12 }}>
            Совет
          </div>
          <LogLine>{advice}</LogLine>
        </>
      ) : null}
    </section>
  );
}
