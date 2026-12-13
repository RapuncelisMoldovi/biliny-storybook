import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { AuthCard } from "./auth-card";

describe("Auth card", () => {
  it("switches between login and registration and reveals repeat password", () => {
    render(<AuthCard />);
    expect(screen.queryByLabelText("Повтор пароля")).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("tab", { name: "Регистрация" }));
    expect(screen.getByLabelText("Повтор пароля")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Создать аккаунт" })).toBeInTheDocument();
  });

  it("renders validation errors and handles demo skip", () => {
    const onDemo = vi.fn();
    render(<AuthCard error="Неверный пароль" onDemoSkip={onDemo} />);
    expect(screen.getByRole("alert")).toHaveTextContent("Неверный пароль");

    fireEvent.click(screen.getByRole("button", { name: /Войти демо-героем/ }));
    expect(onDemo).toHaveBeenCalledTimes(1);
  });
});
