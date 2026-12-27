import AppRoutes from "./routes/AppRoutes";
import { AuthProvider } from "./context/AuthContext";
import { TaskProvider } from "./context/TaskContext";
import { AppThemeProvider } from "./context/ThemeContext";
import GlobalStyle from "./GlobalStyle.styled";

export default function App() {
  return (
    <AppThemeProvider>
      <GlobalStyle />
      <AuthProvider>
        <TaskProvider>
          <AppRoutes />
        </TaskProvider>
      </AuthProvider>
    </AppThemeProvider>
  );
}
