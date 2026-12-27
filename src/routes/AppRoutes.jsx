
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import ProtectedRoute from "./ProtectedRoute";

import MainPage from "../pages/MainPage";
import SignInPage from "../pages/SignInPage";
import SignUpPage from "../pages/SignUpPage";
import NewTaskPage from "../pages/NewTaskPage";
import TaskPage from "../pages/TaskPage";
import EditTaskPage from "../pages/EditTaskPage";
import ExitPage from "../pages/ExitPage";
import NotFoundPage from "../pages/NotFoundPage";

export default function AppRoutes() {
  const location = useLocation();
  const backgroundLocation = location.state?.backgroundLocation;

  return (
    <>
      <Routes location={backgroundLocation || location}>
        <Route path="/login" element={<SignInPage />} />
        <Route path="/register" element={<SignUpPage />} />
        <Route path="/404" element={<NotFoundPage />} />

        <Route element={<ProtectedRoute />}>
          <Route path="/" element={<MainPage />} />
          <Route path="/card/:id" element={<TaskPage />} />
          <Route path="/card/:id/edit" element={<EditTaskPage />} />
          <Route path="/tasks/new" element={<NewTaskPage />} />
          <Route path="/exit" element={<ExitPage />} />
        </Route>

        <Route path="*" element={<Navigate to="/404" replace />} />
      </Routes>

      {backgroundLocation && (
        <Routes>
          <Route element={<ProtectedRoute />}>
            <Route path="/exit" element={<ExitPage />} />
            <Route path="/tasks/new" element={<NewTaskPage />} />
            <Route path="/card/:id" element={<TaskPage />} />
            <Route path="/card/:id/edit" element={<EditTaskPage />} />
          </Route>
        </Routes>
      )}
    </>
  );
}
