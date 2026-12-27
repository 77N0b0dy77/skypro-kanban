import { useState } from "react";
import { useNavigate } from "react-router-dom";
import PageLayout from "../components/PageLayout";
import { TaskScreen, AuthCard, PageActions } from "./AuthPages.styled";

const topics = ["Web Design", "Research", "Copywriting"];
const statuses = ["Без статуса", "Нужно сделать", "В работе", "Тестирование", "Готово"];

export default function TaskFormPage({ initialTask, onSave, title, taskId }) {
  const navigate = useNavigate();
  const [name, setName] = useState(initialTask?.title || "");
  const [description, setDescription] = useState(initialTask?.description || "");
  const [topic, setTopic] = useState(initialTask?.topic || topics[0]);
  const [status, setStatus] = useState(initialTask?.status || statuses[0]);
  const [date, setDate] = useState(initialTask?.date || "");

  const submit = (event) => {
    event.preventDefault();
    onSave({ title: name.trim(), description, topic, status, date });
    navigate("/");
  };

  return (
    <PageLayout>
      <TaskScreen>
        <AuthCard onSubmit={submit}>
          <h1>{title}</h1>
          {taskId && <p><b>ID задачи:</b> {taskId}</p>}
          <input value={name} onChange={(e) => setName(e.target.value)}
            placeholder="Название задачи" required />
          <textarea value={description} onChange={(e) => setDescription(e.target.value)}
            placeholder="Описание задачи" rows={5} />
          <label>Категория
            <select value={topic} onChange={(e) => setTopic(e.target.value)}>
              {topics.map((item) => <option key={item}>{item}</option>)}
            </select>
          </label>
          <label>Статус
            <select value={status} onChange={(e) => setStatus(e.target.value)}>
              {statuses.map((item) => <option key={item}>{item}</option>)}
            </select>
          </label>
          <label>Срок исполнения
            <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
          </label>
          <PageActions>
            <button type="submit">Сохранить</button>
            <button type="button" className="secondary" onClick={() => navigate(-1)}>Отмена</button>
          </PageActions>
        </AuthCard>
      </TaskScreen>
    </PageLayout>
  );
}
