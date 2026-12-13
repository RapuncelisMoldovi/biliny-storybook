import { useId, useState, type FormEvent } from "react";
import { Button } from "../../components/button/button";
import { CarvedFrame } from "../../components/carved-frame/carved-frame";
import { KnotDivider } from "../../components/knot-divider/knot-divider";
import "./auth-card.css";

export type AuthMode = "login" | "register";

export type AuthCardProps = {
  mode?: AuthMode;
  nickname?: string;
  password?: string;
  passwordRepeat?: string;
  error?: string;
  pending?: boolean;
  onModeChange?: (mode: AuthMode) => void;
  onSubmit?: (payload: { mode: AuthMode; nickname: string; password: string; passwordRepeat: string }) => void;
  onDemoSkip?: () => void;
};

/** Entry and registration card mirrored from `prototype/screens/auth.html`. */
export function AuthCard({
  mode: initialMode = "login",
  nickname: initialNickname = "",
  password: initialPassword = "",
  passwordRepeat: initialPasswordRepeat = "",
  error,
  pending = false,
  onModeChange,
  onSubmit,
  onDemoSkip,
}: AuthCardProps) {
  const [mode, setMode] = useState<AuthMode>(initialMode);
  const [nickname, setNickname] = useState(initialNickname);
  const [password, setPassword] = useState(initialPassword);
  const [passwordRepeat, setPasswordRepeat] = useState(initialPasswordRepeat);

  const nickId = useId();
  const passId = useId();
  const pass2Id = useId();

  const selectMode = (next: AuthMode) => {
    setMode(next);
    onModeChange?.(next);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit?.({ mode, nickname, password, passwordRepeat });
  };

  return (
    <div className="auth-card">
      <CarvedFrame label="Вход и регистрация">
        <div className="auth-card__frame">
          <div className="auth-card__head">
            <p className="auth-card__kicker">Древняя Русь после Мора</p>
            <h1>{mode === "login" ? "Вход в Заречье" : "Новый путник"}</h1>
            <p className="auth-card__subtitle">
              Один персонаж на аккаунт. Прогресс, бой и Силы хранятся на сервере.
            </p>
          </div>

          <div className="auth-card__spacer">
            <KnotDivider />
          </div>

          <div className="auth-card__tabs" role="tablist" aria-label="Способ входа">
            <button
              type="button"
              role="tab"
              aria-selected={mode === "login"}
              className="auth-card__tab"
              onClick={() => selectMode("login")}
            >
              Вход
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === "register"}
              className="auth-card__tab"
              onClick={() => selectMode("register")}
            >
              Регистрация
            </button>
          </div>

          <form className="auth-card__form" onSubmit={handleSubmit} noValidate>
            <div className="auth-card__field">
              <label htmlFor={nickId} className="auth-card__label">
                Никнейм
              </label>
              <input
                id={nickId}
                type="text"
                maxLength={20}
                value={nickname}
                placeholder="Например: Ведагор"
                className="auth-card__input"
                onChange={(e) => setNickname(e.target.value)}
              />
              <span className="auth-card__hint">От 3 до 20 символов (буквы, цифры, _ или -)</span>
            </div>

            <div className="auth-card__field">
              <label htmlFor={passId} className="auth-card__label">
                Пароль
              </label>
              <input
                id={passId}
                type="password"
                value={password}
                placeholder="Не короче 8 символов"
                className="auth-card__input"
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            {mode === "register" ? (
              <div className="auth-card__field">
                <label htmlFor={pass2Id} className="auth-card__label">
                  Повтор пароля
                </label>
                <input
                  id={pass2Id}
                  type="password"
                  value={passwordRepeat}
                  placeholder="Повтори пароль"
                  className="auth-card__input"
                  onChange={(e) => setPasswordRepeat(e.target.value)}
                />
              </div>
            ) : null}

            {error ? (
              <div className="auth-card__error" role="alert">
                {error}
              </div>
            ) : null}

            <Button type="submit" variant="gold" size="lg" wide pending={pending} disabled={pending}>
              {pending ? "Проверка..." : mode === "login" ? "Войти в Заречье" : "Создать аккаунт"}
            </Button>
          </form>

          <div className="auth-card__spacer">
            <KnotDivider />
          </div>

          <div className="auth-card__demo">
            <Button wide onClick={onDemoSkip}>
              Войти демо-героем (Ведагор · ур. 5)
            </Button>
            <p className="auth-card__demo-note">
              Для быстрого осмотра карты, Острога, боя и Капища без сброса прогресса.
            </p>
          </div>
        </div>
      </CarvedFrame>
    </div>
  );
}
