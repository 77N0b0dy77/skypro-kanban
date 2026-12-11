import { useState } from "react";
import { useNavigate } from "react-router-dom";
import PageLayout from "../components/PageLayout";
import { getApiError } from "../../services/http";
import { TaskScreen, AuthCard, PageActions } from "./AuthPages.styled";

const topics = ["Web Design", "Research", "Copywriting"];
const statuses = ["Без статуса", "Нужно сделать", "В работе", "Тестирование", "Готово"];

function toDateInputValue(value) {
  if (!value) return "";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "" : date.toISOString().slice(0, 10);
}

export default function TaskFormPage({ initialTask, onSave, title, taskId }) {
  const navigate = useNavigate();
  const [name, setName] = useState(initialTask?.title || "");
  const [description, setDescription] = useState(initialTask?.description || "");
  const [topic, setTopic] = useState(initialTask?.topic || topics[0]);
  const [status, setStatus] = useState(initialTask?.status || statuses[0]);
  const [date, setDate] = useState(toDateInputValue(initialTask?.date));
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    setError("");
    if (name.trim().length < 2) {
      setError("Название задачи должно содержать не менее 2 символов.");
      return;
    }
    if (!topic || !statuses.includes(status) || !topics.includes(topic)) {
      setError("Проверьте категорию и статус задачи.");
      return;
    }
    setIsSubmitting(true);
    try {
      await onSave({
        title: name.trim(),
        description: description.trim(),
        topic,
        status,
        date: date ? new Date(`${date}T12:00:00`).toISOString() : new Date().toISOString(),
      });
      navigate("/");
    } catch (requestError) {
      setError(getApiError(requestError));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <PageLayout>
      <TaskScreen>
        <AuthCard onSubmit={submit}>
          <h1>{title}</h1>
          {taskId && <p><b>ID задачи:</b> {taskId}</p>}
          <input value={name} onChange={(e) => setName(e.target.value)}
            placeholder="Название задачи" minLength={2} required />
          <textarea value={description} onChange={(e) => setDescription(e.target.value)}
            placeholder="Описание задачи" rows={5} />
          <label>Категория
            <select value={topic} onChange={(e) => setTopic(e.target.value)}>
              {topics.map((item) => <option key={item} value={item}>{item}</option>)}
            </select>
          </label>
          <label>Статус
            <select value={status} onChange={(e) => setStatus(e.target.value)}>
              {statuses.map((item) => <option key={item} value={item}>{item}</option>)}
            </select>
          </label>
          <label>Срок исполнения
            <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
          </label>
          {error && <p className="error" role="alert">{error}</p>}
          <PageActions>
            <button type="submit" disabled={isSubmitting}>{isSubmitting ? "Сохраняем..." : "Сохранить"}</button>
            <button type="button" className="secondary" onClick={() => navigate(-1)}>Отмена</button>
          </PageActions>
        </AuthCard>
      </TaskScreen>
    </PageLayout>
  );
}
