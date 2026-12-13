import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { StatRow } from "./stat-row";

describe("StatRow", () => {
  it("puts the prototype mark before the stat name", () => {
    render(
      <StatRow name="Сила" description="+2% к урону за очко, Ратнику +7%" profile="Ратник" value={10} icon="str" allocated="+2" />,
    );
    expect(document.querySelector(".stat-row__icon")).toHaveTextContent("⚔️");
    expect(document.querySelector(".stat-row__alloc")).toHaveTextContent("+2");
    expect(screen.getByText("Сила")).toBeInTheDocument();
  });
});
