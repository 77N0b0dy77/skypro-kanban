import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { AuthScreen, AuthCard } from "./AuthPages.styled";

export default function SignInPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!email.trim() || !password.trim()) {
      setError("Заполните электронную почту и пароль.");
      return;
    }
    login({ email: email.trim() });
    navigate(location.state?.from?.pathname || "/", { replace: true });
  };

  return (
    <AuthScreen>
      <AuthCard onSubmit={handleSubmit}>
        <h1>Вход</h1>
        <input type="email" placeholder="Электронная почта" value={email}
          onChange={(e) => setEmail(e.target.value)} required />
        <input type="password" placeholder="Пароль" value={password}
          onChange={(e) => setPassword(e.target.value)} required />
        {error && <p className="error">{error}</p>}
        <button type="submit">Войти</button>
        <Link to="/register">Зарегистрироваться</Link>
      </AuthCard>
    </AuthScreen>
  );
}
