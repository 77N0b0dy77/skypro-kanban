import { useAppTheme } from "../../context/ThemeContext";
import { ToggleButton } from "./ThemeToggle.styled";

function ThemeToggle() {
  const { mode, toggleTheme } = useAppTheme();

  return (
    <ToggleButton
      type="button"
      onClick={toggleTheme}
      aria-label="Переключить тему"
      title="Переключить тему"
    >
      {mode === "light" ? "🌙 Тёмная тема" : "☀️ Светлая тема"}
    </ToggleButton>
  );
}

export default ThemeToggle;