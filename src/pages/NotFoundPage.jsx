import { Link } from "react-router-dom";
import { AuthScreen, AuthCard } from "./AuthPages.styled";

export default function NotFoundPage() {
  return (
    <AuthScreen>
      <AuthCard as="div">
        <h1>404 — страница не найдена</h1>
        <p>Похоже, такой страницы не существует.</p>
        <Link to="/">Вернуться на главную</Link>
      </AuthCard>
    </AuthScreen>
  );
}
