import { Button } from "../../components/button/button";
import "../screens.css";

export type LoginScreenProps = {
  error?: string;
  pending?: boolean;
};

/** «Вход»: one form, one action, one link to registration. */
export function LoginScreen({ error, pending = false }: LoginScreenProps) {
  return (
    <div className="app">
      <main className="auth" aria-labelledby="login-title">
        <h1 id="login-title">БЫЛИНЫ</h1>
        <p className="muted">Войди, чтобы продолжить путь.</p>
        <form className="auth__form" onSubmit={(event) => event.preventDefault()}>
          <label className="field">
            <span className="field__label">Имя</span>
            <input className="field__input" name="login" autoComplete="username" />
          </label>
          <label className="field">
            <span className="field__label">Пароль</span>
            <input className="field__input" name="password" type="password" autoComplete="current-password" />
          </label>
          {error ? <p className="log-line log-line--bad">{error}</p> : null}
          <Button variant="primary" size="lg" wide type="submit" pending={pending}>
            Войти
          </Button>
        </form>
        <a className="auth__link" href="#register">
          Нет учётной записи? Создать
        </a>
      </main>
    </div>
  );
}
