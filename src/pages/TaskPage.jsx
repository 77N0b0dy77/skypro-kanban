import { Link, Navigate, useNavigate, useParams } from "react-router-dom";
import PageLayout from "../components/PageLayout";
import { useTasks } from "../context/TasksContext";
import { TaskScreen, AuthCard, PageActions } from "./AuthPages.styled";

export default function TaskPage() {
  const { id } = useParams();
  const { tasks, deleteTask } = useTasks();
  const navigate = useNavigate();
  const task = tasks.find((item) => String(item.id) === id);
  if (!task) return <Navigate to="/404" replace />;

  return (
    <PageLayout>
      <TaskScreen>
        <AuthCard onSubmit={(e) => e.preventDefault()}>
          <h1>{task.title}</h1>
          <p><b>ID задачи:</b> {id}</p>
          <p><b>Категория:</b> {task.topic}</p>
          <p><b>Статус:</b> {task.status}</p>
          <p><b>Срок:</b> {task.date || "Не указан"}</p>
          <p>{task.description || "Описание отсутствует."}</p>
          <Link to={`/card/${id}/edit`}>Редактировать</Link>
          <PageActions>
            <button type="button" onClick={() => { deleteTask(id); navigate("/"); }}>Удалить задачу</button>
            <button type="button" className="secondary" onClick={() => navigate("/")}>На главную</button>
          </PageActions>
        </AuthCard>
      </TaskScreen>
    </PageLayout>
  );
}
