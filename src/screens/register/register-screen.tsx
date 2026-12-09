import { Button } from "../../components/button/button";
import "../screens.css";

export type RegisterScreenProps = {
  taken?: boolean;
};

/** «Регистрация»: nickname and password, then character creation. */
export function RegisterScreen({ taken = false }: RegisterScreenProps) {
  return (
    <div className="app">
      <main className="auth" aria-labelledby="register-title">
        <h1 id="register-title">НОВЫЙ ПУТНИК</h1>
        <p className="muted">Одно имя, один пароль, один герой.</p>
        <form className="auth__form" onSubmit={(event) => event.preventDefault()}>
          <label className="field">
            <span className="field__label">Имя</span>
            <input className="field__input" name="nickname" autoComplete="username" aria-invalid={taken || undefined} />
          </label>
          {taken ? <p className="log-line log-line--bad">Это имя уже занято.</p> : null}
          <label className="field">
            <span className="field__label">Пароль</span>
            <input className="field__input" name="password" type="password" autoComplete="new-password" />
          </label>
          <label className="field">
            <span className="field__label">Пароль ещё раз</span>
            <input className="field__input" name="password2" type="password" autoComplete="new-password" />
          </label>
          <Button variant="primary" size="lg" wide type="submit">
            Создать
          </Button>
        </form>
        <a className="auth__link" href="#login">
          Уже есть учётная запись? Войти
        </a>
      </main>
    </div>
  );
}
