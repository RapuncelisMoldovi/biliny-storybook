import type { ReactNode } from "react";
import { TopBar } from "../patterns/top-bar/top-bar";
import { hero } from "../fixtures";
import "./screens.css";

export type ScreenShellProps = {
  title: string;
  sub?: string;
  back?: { href: string; label: string };
  children: ReactNode;
};

/** A consistent frame for the screens that are still shells: real layout, real copy, no fake depth. */
export function ScreenShell({ title, sub, back, children }: ScreenShellProps) {
  return (
    <div className="app">
      <TopBar
        region="ОСТРОГ"
        place={title.toLowerCase()}
        forces={hero.forces}
        gold={hero.gold} silver={hero.silver}
        level={hero.level}
        back={back ?? { href: "#travel", label: "Вернуться на карту" }}
      />
      <main className="shell">
        <h1>{title}</h1>
        {sub ? <p className="shell__sub">{sub}</p> : null}
        <div className="shell__body">{children}</div>
      </main>
    </div>
  );
}
