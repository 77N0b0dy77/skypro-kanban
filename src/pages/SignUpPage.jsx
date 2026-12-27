import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { getApiError } from "../../services/http";
import { AuthScreen, AuthCard } from "./AuthPages.styled";

export default function SignUpPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordRepeat, setPasswordRepeat] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    const normalizedName = name.trim();
    const normalizedEmail = email.trim();
    if (normalizedName.length < 3) {
      setError("Имя должно содержать не менее 3 символов.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
      setError("Введите корректную электронную почту.");
      return;
    }
    if (password.length < 6) {
      setError("Пароль должен содержать не менее 6 символов.");
      return;
    }
    if (password !== passwordRepeat) {
      setError("Пароли не совпадают.");
      return;
    }

    setIsSubmitting(true);
    try {
      await register({ name: normalizedName, login: normalizedEmail, password });
      navigate("/", { replace: true });
    } catch (requestError) {
      setError(getApiError(requestError));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AuthScreen>
      <AuthCard onSubmit={handleSubmit}>
        <h1>Регистрация</h1>
        <input type="text" placeholder="Имя" value={name}
          onChange={(e) => setName(e.target.value)} autoComplete="name" minLength={3} required />
        <input type="email" placeholder="Электронная почта" value={email}
          onChange={(e) => setEmail(e.target.value)} autoComplete="email" required />
        <input type="password" placeholder="Пароль (от 6 символов)" value={password}
          onChange={(e) => setPassword(e.target.value)} autoComplete="new-password" minLength={6} required />
        <input type="password" placeholder="Повторите пароль" value={passwordRepeat}
          onChange={(e) => setPasswordRepeat(e.target.value)} autoComplete="new-password" required />
        {error && <p className="error" role="alert">{error}</p>}
        <button type="submit" disabled={isSubmitting}>{isSubmitting ? "Регистрируем..." : "Зарегистрироваться"}</button>
        <Link to="/login">Уже есть аккаунт? Войти</Link>
      </AuthCard>
    </AuthScreen>
  );
}
