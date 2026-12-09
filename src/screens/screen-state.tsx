export type ScreenStateKind = "full" | "loading" | "empty" | "error";

/** The non-full state of any screen: one honest sentence, no skeleton theatre. */
export function ScreenState({ kind, title }: { kind: Exclude<ScreenStateKind, "full">; title: string }) {
  const message =
    kind === "loading"
      ? "Загружаем…"
      : kind === "empty"
        ? "Здесь пока пусто."
        : "Что-то пошло не так. Попробуйте ещё раз.";

  return (
    <div className="screen-state" role="status">
      <h1>{title}</h1>
      <p>{message}</p>
    </div>
  );
}
