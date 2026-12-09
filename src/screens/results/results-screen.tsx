import { ResultsSummary } from "../../patterns/results-summary/results-summary";
import "../screens.css";

export type ResultsScreenProps = {
  outcome?: "win" | "loss";
  levelUp?: boolean;
};

/** «Итоги»: what the expedition paid out, and one way forward. */
export function ResultsScreen({ outcome = "win", levelUp = false }: ResultsScreenProps) {
  return (
    <div className="app">
      <main className="auth">
        <ResultsSummary
          outcome={outcome}
          levelUp={levelUp}
          rows={[
            { label: "Опыт", value: outcome === "win" ? "+120" : "+30" },
            { label: "Сребреники", value: outcome === "win" ? "+80" : "0", icon: "silver" },
            { label: "Убито", value: outcome === "win" ? "3" : "1" },
          ]}
          loot={outcome === "win" ? ["Меч железный", "Зелье крови · 2"] : []}
        />
      </main>
    </div>
  );
}
