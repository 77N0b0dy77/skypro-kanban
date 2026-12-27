import { Link, Navigate, useLocation, useNavigate, useParams } from "react-router-dom";
import { useState } from "react";
import PageLayout from "../components/PageLayout";
import { useTasks } from "../context/TasksContext";
import { getApiError } from "../../services/http";
import {
  PageActions,
  ViewTaskOverlay,
  ViewTaskCard,
} from "./AuthPages.styled";

export default function TaskPage() {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  const { tasks, deleteTask, isLoading, error } = useTasks();
  const [actionError, setActionError] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  const backgroundLocation = location.state?.backgroundLocation;
  const isModal = Boolean(backgroundLocation);

  const task = tasks.find((item) => String(item._id || item.id) === id);

  const closeTask = () => {
    if (isModal) {
      navigate(-1);
    } else {
      navigate("/");
    }
  };

  const handleDelete = async () => {
    setActionError("");
    setIsDeleting(true);

    try {
      await deleteTask(id);
      closeTask();
    } catch (requestError) {
      setActionError(getApiError(requestError));
    } finally {
      setIsDeleting(false);
    }
  };

  if (isLoading) {
    const loading = (
      <ViewTaskOverlay>
        <ViewTaskCard>
          <p>Загрузка задачи...</p>
        </ViewTaskCard>
      </ViewTaskOverlay>
    );

    return isModal ? loading : <PageLayout>{loading}</PageLayout>;
  }

  if (error && !task) {
    const errorContent = (
      <ViewTaskOverlay>
        <ViewTaskCard>
          <p className="error" role="alert">{error}</p>
          <PageActions>
            <button type="button" onClick={closeTask}>Закрыть</button>
          </PageActions>
        </ViewTaskCard>
      </ViewTaskOverlay>
    );

    return isModal ? errorContent : <PageLayout>{errorContent}</PageLayout>;
  }

  if (!task) return <Navigate to="/404" replace />;

  const content = (
    <ViewTaskOverlay>
      <ViewTaskCard role="dialog" aria-modal="true" aria-labelledby="task-view-title">
        <button
          className="task-view-close"
          type="button"
          aria-label="Закрыть окно"
          onClick={closeTask}
        >
          ×
        </button>

        <h1 id="task-view-title">{task.title}</h1>

        <p><b>ID задачи:</b> {id}</p>
        <p><b>Категория:</b> {task.topic}</p>
        <p><b>Статус:</b> {task.status}</p>
        <p>
          <b>Срок:</b>{" "}
          {task.date
            ? new Date(task.date).toLocaleDateString("ru-RU")
            : "Не указан"}
        </p>

        <p className="task-view-description">
          {task.description || "Описание отсутствует."}
        </p>

        {actionError && (
          <p className="error" role="alert">{actionError}</p>
        )}

        <Link
          to={`/card/${id}/edit`}
          state={isModal ? { backgroundLocation } : undefined}
        >
          Редактировать
        </Link>

        <PageActions>
          <button type="button" disabled={isDeleting} onClick={handleDelete}>
            {isDeleting ? "Удаляем..." : "Удалить задачу"}
          </button>
          <button type="button" className="secondary" onClick={closeTask}>
            Закрыть
          </button>
        </PageActions>
      </ViewTaskCard>
    </ViewTaskOverlay>
  );

  return isModal ? content : <PageLayout>{content}</PageLayout>;
}