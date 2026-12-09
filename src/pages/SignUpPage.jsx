import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { AuthScreen, AuthCard } from "./AuthPages.styled";

export default function SignUpPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!name.trim() || !email.trim() || password.length < 6) {
      setError("Укажите имя, почту и пароль не короче 6 символов.");
      return;
    }
    login({ name: name.trim(), email: email.trim() });
    navigate("/", { replace: true });
  };

  return (
    <AuthScreen>
      <AuthCard onSubmit={handleSubmit}>
        <h1>Регистрация</h1>
        <input type="text" placeholder="Имя" value={name}
          onChange={(e) => setName(e.target.value)} required />
        <input type="email" placeholder="Электронная почта" value={email}
          onChange={(e) => setEmail(e.target.value)} required />
        <input type="password" placeholder="Пароль (от 6 символов)" value={password}
          onChange={(e) => setPassword(e.target.value)} minLength={6} required />
        {error && <p className="error">{error}</p>}
        <button type="submit">Зарегистрироваться</button>
        <Link to="/login">Уже есть аккаунт? Войти</Link>
      </AuthCard>
    </AuthScreen>
  );
}
