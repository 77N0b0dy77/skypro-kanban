
import { useMemo, useState } from "react";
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

const weekDays = ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"];

const monthNames = [
  "Январь",
  "Февраль",
  "Март",
  "Апрель",
  "Май",
  "Июнь",
  "Июль",
  "Август",
  "Сентябрь",
  "Октябрь",
  "Ноябрь",
  "Декабрь",
];

function toDateInputValue(value) {
  if (!value) return "";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "";

  return `${date.getFullYear()}-${String(
    date.getMonth() + 1
  ).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

function parseDate(value) {
  if (!value) return null;

  const [year, month, day] = value.split("-").map(Number);

  return new Date(year, month - 1, day);
}

function formatDateKey(date) {
  return `${date.getFullYear()}-${String(
    date.getMonth() + 1
  ).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

function getCalendarDays(monthDate) {
  const year = monthDate.getFullYear();
  const month = monthDate.getMonth();

  const firstDay = new Date(year, month, 1);
  const mondayOffset = (firstDay.getDay() + 6) % 7;

  const start = new Date(year, month, 1 - mondayOffset);

  return Array.from({ length: 42 }, (_, index) => {
    const day = new Date(start);
    day.setDate(start.getDate() + index);
    return day;
  });
}

function formatSelectedDate(value) {
  const date = parseDate(value);

  if (!date) return "Дата не выбрана";

  return date.toLocaleDateString("ru-RU", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default function TaskFormPage({
  initialTask,
  onSave,
  title,
  taskId,
}) {
  const navigate = useNavigate();
  const location = useLocation();

  const isModal = Boolean(
    location.state?.backgroundLocation
  );

  const [name, setName] = useState(
    initialTask?.title || ""
  );

  const [description, setDescription] = useState(
    initialTask?.description || ""
  );

  const [topic, setTopic] = useState(
    initialTask?.topic || topics[0]
  );

  const [status] = useState(
    initialTask?.status || statuses[0]
  );

  const [date, setDate] = useState(
    toDateInputValue(initialTask?.date)
  );

  const [visibleMonth, setVisibleMonth] = useState(() => {
    const selected = parseDate(
      toDateInputValue(initialTask?.date)
    );

    if (selected) {
      return new Date(
        selected.getFullYear(),
        selected.getMonth(),
        1
      );
    }

    const now = new Date();

    return new Date(
      now.getFullYear(),
      now.getMonth(),
      1
    );
  });

  const [todayKey] = useState(() =>
    formatDateKey(new Date())
  );

  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const calendarDays = useMemo(
    () => getCalendarDays(visibleMonth),
    [visibleMonth]
  );

  const changeMonth = (step) => {
    setVisibleMonth((current) =>
      new Date(
        current.getFullYear(),
        current.getMonth() + step,
        1
      )
    );
  };

  const selectDate = (day) => {
    setDate(formatDateKey(day));
  };

  const closeForm = () => {
    if (isModal) {
      navigate(-1);
    } else {
      navigate("/");
    }
  };

  const submit = async (event) => {
  event.preventDefault();
  setError("");

  const trimmedName = name.trim();
  const trimmedDescription = description.trim();

  if (!trimmedName || !trimmedDescription) {
    setError("Заполните название и описание задачи.");
    return;
  }

  if (trimmedName.length < 2) {
    setError("Название задачи должно содержать не менее 2 символов.");
    return;
  }

  if (
    !topic ||
    !statuses.includes(status) ||
    !topics.includes(topic)
  ) {
    setError("Проверьте категорию и статус задачи.");
    return;
  }

  setIsSubmitting(true);

  try {
    const chosenDate = date || todayKey;
    const parsed = parseDate(chosenDate);

    await onSave({
      title: trimmedName,
      description: trimmedDescription,
      topic,
      status,
      date: parsed
        ? new Date(
            parsed.getFullYear(),
            parsed.getMonth(),
            parsed.getDate(),
            12
          ).toISOString()
        : new Date().toISOString(),
    });

    closeForm();
  } catch (requestError) {
    setError(getApiError(requestError));
  } finally {
    setIsSubmitting(false);
  }
};

  const content = (
    <TaskOverlay>
      <TaskCard onSubmit={submit}>
        <button
          className="task-close"
          type="button"
          aria-label="Закрыть окно"
          onClick={closeForm}
        >
          ×
        </button>

        <h1>{title || "Создание задачи"}</h1>

        {taskId && (
          <p className="task-id">
            <b>ID задачи:</b> {taskId}
          </p>
        )}

        <div className="task-main">
          <div className="task-fields">
            <label>
              Название задачи

              <input
                value={name}
                onChange={(event) =>
                  setName(event.target.value)
                }
                placeholder="Введите название задачи"
                minLength={2}
                required
              />
            </label>

            <label>
              Описание задачи

              <textarea
                value={description}
                onChange={(event) =>
                  setDescription(event.target.value)
                }
                placeholder="Введите описание задачи"
                rows={7}
              />
            </label>
          </div>

          <TaskCalendar>
            <div className="calendar-heading">
              <span>Даты</span>

              <div className="month-controls">
                <button
                  type="button"
                  aria-label="Предыдущий месяц"
                  onClick={() => changeMonth(-1)}
                >
                  ‹
                </button>

                <strong>
                  {monthNames[visibleMonth.getMonth()]}{" "}
                  {visibleMonth.getFullYear()}
                </strong>

                <button
                  type="button"
                  aria-label="Следующий месяц"
                  onClick={() => changeMonth(1)}
                >
                  ›
                </button>
              </div>
            </div>

            <div className="calendar-grid weekdays">
              {weekDays.map((day) => (
                <span key={day}>{day}</span>
              ))}
            </div>

            <div className="calendar-grid days">
              {calendarDays.map((day) => {
                const key = formatDateKey(day);
                const outsideMonth =
                  day.getMonth() !== visibleMonth.getMonth();
                const selected = key === date;
                const today = key === todayKey;

                return (
                  <button
                    key={key}
                    type="button"
                    className={[
                      outsideMonth ? "outside" : "",
                      selected ? "selected" : "",
                      today ? "today" : "",
                    ]
                      .filter(Boolean)
                      .join(" ")}
                    onClick={() => selectDate(day)}
                    aria-pressed={selected}
                    aria-label={day.toLocaleDateString("ru-RU")}
                  >
                    {day.getDate()}
                  </button>
                );
              })}
            </div>

            <p className="selected-date">
              {formatSelectedDate(date)}
            </p>
          </TaskCalendar>
        </div>

        <fieldset className="topic-picker">
          <legend>Категория</legend>

          <div className="topic-options">
            {topics.map((item, index) => (
              <button
                key={item}
                type="button"
                className={`topic-chip ${
                  topic === item ? "active" : ""
                } topic-${index}`}
                onClick={() => setTopic(item)}
                aria-pressed={topic === item}
              >
                {item}
              </button>
            ))}
          </div>
        </fieldset>

        {error && (
          <p className="error" role="alert">
            {error}
          </p>
        )}

        <TaskActions>
          <button type="submit" disabled={isSubmitting}>
            {isSubmitting
              ? "Сохраняем..."
              : title?.toLowerCase().includes("редакт")
                ? "Сохранить"
                : "Создать задачу"}
          </button>

          <button
            type="button"
            className="secondary"
            onClick={closeForm}
          >
            Отмена
          </button>
        </TaskActions>
      </TaskCard>
    </TaskOverlay>
  );

  return isModal
    ? content
    : <PageLayout>{content}</PageLayout>;
}
