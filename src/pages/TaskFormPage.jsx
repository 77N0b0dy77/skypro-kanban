
import { useMemo, useState } from "react";
import styled from "styled-components";
import { useLocation, useNavigate } from "react-router-dom";
import PageLayout from "../components/PageLayout";
import { getApiError } from "../../services/http";
import {
  TaskOverlay,
  TaskCard,
  TaskActions,
  TaskCalendar,
} from "./AuthPages.styled";

const topics = ["Web Design", "Research", "Copywriting"];

const statuses = [
  "Без статуса",
  "Нужно сделать",
  "В работе",
  "Тестирование",
  "Готово",
];

const weekDays = ["пн", "вт", "ср", "чт", "пт", "сб", "вс"];

const monthNames = [
  "Январь", "Февраль", "Март", "Апрель",
  "Май", "Июнь", "Июль", "Август",
  "Сентябрь", "Октябрь", "Ноябрь", "Декабрь",
];

const FormCard = styled(TaskCard)`
  width: 630px;
  max-width: 630px;
  min-height: 596px;
  box-sizing: border-box;
  padding: 40px 30px 48px;
  border: 0.7px solid #D4DBE5;
  border-radius: 10px;
  background: #FFFFFF;

  h1 {
    width: 570px;
    margin: 0;
    color: #000000;
    font-family: Roboto, sans-serif;
    font-size: 20px;
    font-weight: 600;
    line-height: 100%;
  }

  .task-main {
    display: grid;
    grid-template-columns: 370px 168px;
    gap: 32px;
    width: 570px;
  }

  .task-fields {
    display: flex;
    flex-direction: column;
    gap: 20px;
    width: 370px;
  }

  label {
    display: flex;
    flex-direction: column;
    gap: 14px;
    color: #000000;
    font-family: Roboto, sans-serif;
    font-size: 14px;
    font-weight: 600;
    line-height: 100%;
  }

  input,
  textarea {
    box-sizing: border-box;
    width: 370px;
    border: 0.7px solid #94A6BE66;
    border-radius: 8px;
    padding: 14px;
    background: #FFFFFF;
    color: #000000;
    font-family: Roboto, sans-serif;
    font-size: 14px;
    font-weight: 400;
  }

  input {
    height: 49px;
    line-height: 150%;
  }

  textarea {
    height: 200px;
    min-height: 200px;
    resize: none;
    line-height: 100%;
  }

  input::placeholder,
  textarea::placeholder {
    color: #94A6BE;
  }

  .topic-picker {
    width: 570px;
    height: 60px;
    margin: 20px 0 0;
    padding: 0;
    border: 0;
    display: flex;
    flex-direction: column;
    gap: 14px;
  }

  .topic-picker legend {
    color: #000000;
    font-family: Roboto, sans-serif;
    font-size: 14px;
    font-weight: 600;
    line-height: 100%;
  }

  .topic-options {
    display: flex;
    gap: 8px;
  }

  /* Категории */

  .topic-chip,
  .edit-topic {
    box-sizing: border-box;
    height: 30px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 8px 20px;
    border: 0;
    border-radius: 24px;
    font-family: Roboto, sans-serif;
    font-size: 14px;
    font-weight: 600;
    line-height: 14.21px;
    letter-spacing: 0;
    text-align: center;
    white-space: nowrap;
  }

  .topic-chip {
    cursor: pointer;
    opacity: 1;
  }

  .topic-0 {
    width: 115px;
    background: #FFE4C2;
    color: #FF6D00;
  }

  .topic-1 {
    width: 98px;
    background: #B4FDD1;
    color: #06B16E;
  }

  .topic-2 {
    width: 114px;
    background: #E9D4FF;
    color: #9A48F1;
  }

  .topic-chip.active {
    opacity: 1;
  }

  /* Строка названия и категории */

  .task-title-row {
    width: 570px;
    height: 30px;
    flex: 0 0 30px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
  }

  .task-title-row h1 {
    min-width: 0;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
  }

  .edit-topic {
    flex: 0 0 auto;
  }

  .edit-topic.topic-0 {
    width: 115px;
  }

  .edit-topic.topic-1 {
    width: 98px;
  }

  .edit-topic.topic-2 {
    width: 114px;
  }

  /* Статус */

  .status-picker {
    width: 570px;
    height: 60px;
    flex: 0 0 60px;
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    gap: 0;
    margin: 0;
    padding: 0;
    border: 0;
  }

  .status-picker legend {
    display: block;
    width: 100%;
    margin: 0;
    padding: 0;
    color: #000000;
    font-family: Roboto, sans-serif;
    font-size: 14px;
    font-weight: 600;
    line-height: 14px;
  }

  .status-options {
    width: 570px;
    height: 30px;
    margin-top: 14px;
    display: flex;
    align-items: center;
    flex-wrap: nowrap;
    gap: 8px;
  }

  .status-chip {
    height: 30px;
    box-sizing: border-box;
    flex: 0 0 auto;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 10px 14px;
    border: 0.7px solid #94A6BE66;
    border-radius: 24px;
    background: transparent;
    color: #94A6BE;
    font-family: Roboto, sans-serif;
    font-size: 14px;
    font-weight: 400;
    line-height: 10px;
    letter-spacing: -0.01em;
    text-align: center;
    white-space: nowrap;
    cursor: pointer;
  }

  .status-chip:nth-child(1) { width: 111px; }
  .status-chip:nth-child(2) { width: 136px; }
  .status-chip:nth-child(3) { width: 91px; }
  .status-chip:nth-child(4) { width: 127px; }
  .status-chip:nth-child(5) { width: 77px; }

  .status-chip.active {
    border: 0.7px solid #94A6BE66;
    background: #94A6BE;
    color: #FFFFFF;
  }

  /* Нижняя панель */

  .task-footer {
    width: 570px;
    height: 30px;
    flex: 0 0 30px;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .task-footer-left {
    width: 339px;
    height: 30px;
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .task-footer button {
    height: 30px;
    box-sizing: border-box;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 10px 14px;
    border-radius: 4px;
    font-family: Roboto, sans-serif;
    font-size: 14px;
    font-weight: 500;
    line-height: 10px;
    letter-spacing: -0.01em;
    white-space: nowrap;
    cursor: pointer;
    transition: background 0.15s ease, color 0.15s ease;
  }

  .save-button {
    width: 99px;
    border: 0.7px solid #565EEF;
    background: #565EEF;
    color: #FFFFFF;
  }

  .delete-button {
    width: 131px;
    border: 0.7px solid #565EEF;
    background: #565EEF;
    color: #FFFFFF;
  }

  .cancel-button,
  .close-button {
    border: 0.7px solid #565EEF;
    background: transparent;
    color: #565EEF;
  }

  .cancel-button { width: 93px; }
  .close-button { width: 86px; }

  .cancel-button:hover,
  .cancel-button:active,
  .cancel-button:focus-visible,
  .close-button:hover,
  .close-button:active,
  .close-button:focus-visible {
    background: #565EEF;
    color: #FFFFFF;
  }

  .task-footer button:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }

  .error {
    margin: 0;
    color: #E53935;
    font-family: Roboto, sans-serif;
    font-size: 12px;
  }

  /* Редактирование: строго 630 × 492 */

  &.edit-mode {
    width: 630px;
    height: 492px;
    min-height: 492px;
    max-height: 492px;
    box-sizing: border-box;
    padding: 40px 30px 48px;
    display: flex;
    flex-direction: column;
    gap: 18px;
    overflow: hidden;
    background: #FFFFFF;
    border: 0.7px solid #D4DBE5;
    border-radius: 10px;
  }

  &.edit-mode .task-title-row {
    margin: 0;
  }

  &.edit-mode .status-picker {
    margin: 0;
  }

  &.edit-mode .task-main {
    width: 570px;
    height: 230px;
    min-height: 230px;
    margin: 0;
    flex: 0 0 230px;
    grid-template-columns: 370px 168px;
    gap: 32px;
  }

  &.edit-mode .task-fields {
    width: 370px;
    height: 230px;
  }

  &.edit-mode .task-fields label {
    height: 230px;
  }

  &.edit-mode textarea {
    height: 200px;
    min-height: 200px;
  }

  &.edit-mode .task-footer {
    margin: 0;
  }

  &.edit-mode .error {
    position: absolute;
    left: 30px;
    bottom: 82px;
    max-width: 570px;
  }

  @media (max-width: 700px) {
    width: calc(100vw - 24px);
    max-width: calc(100vw - 24px);
    min-height: auto;
    height: auto;
    max-height: calc(100vh - 24px);
    padding: 30px 20px;
    overflow-y: auto;

    h1,
    .task-title-row,
    .task-main,
    .topic-picker,
    .status-picker,
    .status-options,
    .task-footer {
      max-width: 100%;
    }

    .task-main {
      grid-template-columns: 1fr;
      height: auto;
    }

    .task-fields,
    input,
    textarea {
      width: 100%;
    }

    .status-options {
      flex-wrap: wrap;
      height: auto;
    }

    .task-footer {
      height: auto;
      flex-wrap: wrap;
      gap: 12px;
    }

    .task-footer-left {
      max-width: 100%;
      width: auto;
      flex-wrap: wrap;
      height: auto;
    }

    &.edit-mode {
      height: auto;
      min-height: 0;
      max-height: calc(100vh - 24px);
      overflow-y: auto;
      gap: 18px;
    }

    &.edit-mode .task-main {
      height: auto;
      min-height: 230px;
      flex: 0 0 auto;
      grid-template-columns: 1fr;
    }

    &.edit-mode .task-fields {
      width: 100%;
    }

    &.edit-mode .task-footer {
      flex: 0 0 auto;
    }
  }
`;

const Calendar = styled(TaskCalendar)`
  width: 168px;
  height: 228px;
  border: 0;
  padding: 0;
  background: transparent;

  .calendar-heading {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 14px;
    margin-bottom: 7px;
  }

  .calendar-heading > span {
    color: #000000;
    font-family: Roboto, sans-serif;
    font-size: 14px;
    font-weight: 600;
    line-height: 100%;
  }

  .month-controls {
    position: relative;
    display: flex;
    align-items: center;
    width: 175px;
    height: 16px;
    gap: 10px;
  }

  .month-controls strong {
    display: block;
    flex: 0 0 129px;
    width: 129px;
    min-width: 129px;
    height: 16px;
    margin: 0;
    overflow: hidden;
    white-space: nowrap;
    color: #94A6BE;
    font-family: Roboto, sans-serif;
    font-size: 12px;
    line-height: 16px;
  }

  .month-controls button {
    position: absolute;
    top: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 10px;
    height: 16px;
    padding: 0;
    border: 0;
    background: transparent;
    color: #94A6BE;
    font-size: 20px;
    line-height: 16px;
    cursor: pointer;
  }

  .month-controls button:first-of-type { right: 26px; }
  .month-controls button:last-of-type { right: 0; }

  .weekdays span {
    font-size: 9px;
    padding: 3px 0;
  }

  .days { row-gap: 1px; }

  .days button {
    width: 23px;
    height: 23px;
    font-size: 9px;
  }

  .days button.selected {
    background: #94A6BE;
  }

  .days button.today {
    font-weight: 700;
  }

  .selected-date {
    text-align: left;
    font-size: 9px;
    margin-top: 8px;
  }
`;

function dateKey(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

function parseDate(value) {
  if (!value) return null;
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return null;
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
}

function toInputDate(value) {
  const d = parseDate(value);
  return d ? dateKey(d) : "";
}

function calendarDays(month) {
  const first = new Date(month.getFullYear(), month.getMonth(), 1);
  const start = new Date(first);
  start.setDate(1 - ((first.getDay() + 6) % 7));

  return Array.from({ length: 42 }, (_, i) => {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    return d;
  });
}

function displayDate(value) {
  const d = parseDate(value);
  return d
    ? d.toLocaleDateString("ru-RU", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "Выберите срок исполнения";
}

function topicClass(topic) {
  const index = topics.indexOf(topic);
  return `topic-${index < 0 ? 0 : index}`;
}

export default function TaskFormPage({
  initialTask,
  onSave,
  onDelete,
  title,
  taskId,
}) {
  const navigate = useNavigate();
  const location = useLocation();

  const isModal = Boolean(location.state?.backgroundLocation);
  const isEdit = Boolean(initialTask);

  const [name, setName] = useState(initialTask?.title || "");
  const [description, setDescription] = useState(initialTask?.description || "");
  const [topic, setTopic] = useState(initialTask?.topic || topics[0]);
  const [status, setStatus] = useState(initialTask?.status || statuses[1]);
  const [date, setDate] = useState(toInputDate(initialTask?.date));
  const [todayKey] = useState(() => dateKey(new Date()));

  const [month, setMonth] = useState(() => {
    const d = parseDate(initialTask?.date) || new Date();
    return new Date(d.getFullYear(), d.getMonth(), 1);
  });

  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const days = useMemo(() => calendarDays(month), [month]);

  const close = () => {
    if (isModal) navigate(-1);
    else navigate("/");
  };

  const submit = async (event) => {
    event.preventDefault();
    setError("");

    if ((!isEdit && !name.trim()) || !description.trim()) {
      setError("Заполните название и описание задачи.");
      return;
    }

    if (!isEdit && name.trim().length < 2) {
      setError("Название задачи должно содержать не менее 2 символов.");
      return;
    }

    setSaving(true);

    try {
      const selected = parseDate(date || todayKey);

      await onSave({
        title: isEdit ? initialTask.title : name.trim(),
        description: description.trim(),
        topic,
        status,
        date: selected
          ? new Date(
              selected.getFullYear(),
              selected.getMonth(),
              selected.getDate(),
              12
            ).toISOString()
          : null,
      });

      close();
    } catch (e) {
      setError(getApiError(e));
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    setError("");

    if (typeof onDelete !== "function") {
      setError("Удаление задачи пока не подключено.");
      return;
    }

    const id = taskId || initialTask?._id || initialTask?.id;

    if (!id) {
      setError("Не удалось определить задачу для удаления.");
      return;
    }

    setDeleting(true);

    try {
      await onDelete(id);
      close();
    } catch (e) {
      setError(getApiError(e));
    } finally {
      setDeleting(false);
    }
  };

  const content = (
    <TaskOverlay>
      <FormCard
        className={isEdit ? "edit-mode" : "create-mode"}
        onSubmit={submit}
        role="dialog"
        aria-modal="true"
        aria-labelledby="task-form-title"
      >
        {isEdit ? (
          <>
            <div className="task-title-row">
              <h1 id="task-form-title">{initialTask.title}</h1>
              <span className={`edit-topic ${topicClass(topic)}`}>
                {topic}
              </span>
            </div>

            <fieldset className="status-picker">
              <legend>Статус</legend>
              <div className="status-options">
                {statuses.map((s) => (
                  <button
                    key={s}
                    type="button"
                    className={`status-chip ${status === s ? "active" : ""}`}
                    aria-pressed={status === s}
                    onClick={() => setStatus(s)}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </fieldset>
          </>
        ) : (
          <h1 id="task-form-title">{title || "Создание задачи"}</h1>
        )}

        <div className="task-main">
          <div className="task-fields">
            {!isEdit && (
              <label>
                Название задачи
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Введите название задачи..."
                  required
                  minLength={2}
                />
              </label>
            )}

            <label>
              Описание задачи
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Введите описание задачи..."
                rows={7}
                required
              />
            </label>
          </div>

          <Calendar>
            <div className="calendar-heading">
              <span>Даты</span>
              <div className="month-controls">
                <strong>
                  {monthNames[month.getMonth()]} {month.getFullYear()}
                </strong>

                <button
                  type="button"
                  aria-label="Предыдущий месяц"
                  onClick={() =>
                    setMonth((m) => new Date(m.getFullYear(), m.getMonth() - 1, 1))
                  }
                >
                  ‹
                </button>

                <button
                  type="button"
                  aria-label="Следующий месяц"
                  onClick={() =>
                    setMonth((m) => new Date(m.getFullYear(), m.getMonth() + 1, 1))
                  }
                >
                  ›
                </button>
              </div>
            </div>

            <div className="calendar-grid weekdays">
              {weekDays.map((d) => <span key={d}>{d}</span>)}
            </div>

            <div className="calendar-grid days">
              {days.map((d) => {
                const key = dateKey(d);
                return (
                  <button
                    key={key}
                    type="button"
                    className={`
                      ${d.getMonth() !== month.getMonth() ? "outside" : ""}
                      ${key === date ? "selected" : ""}
                      ${key === todayKey ? "today" : ""}
                    `}
                    onClick={() => setDate(key)}
                    aria-pressed={key === date}
                  >
                    {d.getDate()}
                  </button>
                );
              })}
            </div>

            <p className="selected-date">
              Срок исполнения: <b>{displayDate(date)}</b>
            </p>
          </Calendar>
        </div>

        {!isEdit && (
          <fieldset className="topic-picker">
            <legend>Категория</legend>
            <div className="topic-options">
              {topics.map((item, i) => (
                <button
                  key={item}
                  type="button"
                  className={`topic-chip topic-${i} ${topic === item ? "active" : ""}`}
                  aria-pressed={topic === item}
                  onClick={() => setTopic(item)}
                >
                  {item}
                </button>
              ))}
            </div>
          </fieldset>
        )}

        {error && <p className="error" role="alert">{error}</p>}

        {isEdit ? (
          <div className="task-footer">
            <div className="task-footer-left">
              <button
                className="save-button"
                type="submit"
                disabled={saving || deleting}
              >
                {saving ? "Сохраняем..." : "Сохранить"}
              </button>

              <button
                className="cancel-button"
                type="button"
                onClick={close}
                disabled={saving || deleting}
              >
                Отменить
              </button>

              <button
                className="delete-button"
                type="button"
                onClick={handleDelete}
                disabled={saving || deleting}
              >
                {deleting ? "Удаляем..." : "Удалить задачу"}
              </button>
            </div>

            <button
              className="close-button"
              type="button"
              onClick={close}
              disabled={saving || deleting}
            >
              Закрыть
            </button>
          </div>
        ) : (
          <TaskActions>
            <button type="submit" disabled={saving}>
              {saving ? "Сохраняем..." : "Создать задачу"}
            </button>
          </TaskActions>
        )}
      </FormCard>
    </TaskOverlay>
  );

  return isModal ? content : <PageLayout>{content}</PageLayout>;
}
