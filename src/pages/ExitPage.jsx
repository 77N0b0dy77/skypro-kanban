
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import {
  ExitOverlay,
  ExitDialog,
  ExitActions,
} from "./AuthPages.styled";

export default function ExitPage() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const confirmExit = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <ExitOverlay>
      <ExitDialog
        role="dialog"
        aria-modal="true"
        aria-labelledby="exit-title"
      >
        <h1 id="exit-title">Выйти из аккаунта?</h1>

        <ExitActions>
          <button type="button" onClick={confirmExit}>
            Да, выйти
          </button>

          <button
            type="button"
            className="secondary"
            onClick={() => navigate(-1)}
          >
            Нет, остаться
          </button>
        </ExitActions>
      </ExitDialog>
    </ExitOverlay>
  );
}
