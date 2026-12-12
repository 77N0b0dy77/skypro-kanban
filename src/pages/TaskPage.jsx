import { Link, Navigate, useNavigate, useParams } from "react-router-dom";
import { useState } from "react";
import PageLayout from "../components/PageLayout";
import { useTasks } from "../context/TasksContext";
import { getApiError } from "../../services/http";
import { TaskScreen, AuthCard, PageActions } from "./AuthPages.styled";

export default function TaskPage() {
  const { id } = useParams();
  const { tasks, deleteTask, isLoading, error } = useTasks();
  const navigate = useNavigate();
  const [actionError, setActionError] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const task = tasks.find((item) => String(item._id || item.id) === id);

  const handleDelete = async () => {
    setActionError("");
    setIsDeleting(true);
    try {
      await deleteTask(id);
      navigate("/");
    } catch (requestError) {
      setActionError(getApiError(requestError));
    } finally {
      setIsDeleting(false);
    }
  };

  if (isLoading) return <PageLayout><TaskScreen><p>Загрузка задачи...</p></TaskScreen></PageLayout>;
  if (error && !task) return <PageLayout><TaskScreen><p role="alert">{error}</p></TaskScreen></PageLayout>;
  if (!task) return <Navigate to="/404" replace />;

  return (
    <PageLayout>
      <TaskScreen>
        <AuthCard onSubmit={(e) => e.preventDefault()}>
          <h1>{task.title}</h1>
          <p><b>ID задачи:</b> {id}</p>
          <p><b>Категория:</b> {task.topic}</p>
          <p><b>Статус:</b> {task.status}</p>
          <p><b>Срок:</b> {task.date ? new Date(task.date).toLocaleDateString("ru-RU") : "Не указан"}</p>
          <p>{task.description || "Описание отсутствует."}</p>
          {actionError && <p className="error" role="alert">{actionError}</p>}
          <Link to={`/card/${id}/edit`}>Редактировать</Link>
          <PageActions>
            <button type="button" disabled={isDeleting} onClick={handleDelete}>
              {isDeleting ? "Удаляем..." : "Удалить задачу"}
            </button>
            <button type="button" className="secondary" onClick={() => navigate("/")}>На главную</button>
          </PageActions>
        </AuthCard>
      </TaskScreen>
    </PageLayout>
  );
}
