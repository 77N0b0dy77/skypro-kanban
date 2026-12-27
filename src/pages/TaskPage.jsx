
import {
  Navigate,
  useLocation,
  useNavigate,
  useParams,
} from "react-router-dom";
import { useMemo, useState } from "react";
import styled from "styled-components";

import PageLayout from "../components/PageLayout";
import { useTasks } from "../context/TaskContext";
import { getApiError } from "../../services/http";

import {
  PageActions,
  ViewTaskOverlay,
  ViewTaskCard,
  TaskCalendar,
} from "./AuthPages.styled";

import {
  EditTaskButton,
  DeleteButton,
  CloseButton,
} from "./TaskButtons.styled";

const weekDays = ["пн", "вт", "ср", "чт", "пт", "сб", "вс"];

const monthNames = [
  "Январь", "Февраль", "Март", "Апрель",
  "Май", "Июнь", "Июль", "Август",
  "Сентябрь", "Октябрь", "Ноябрь", "Декабрь",
];

const ViewCard = styled(ViewTaskCard)`
  width: 630px;
  height: 492px;
  box-sizing: border-box;

  padding: 40px 30px 48px;
  border: 0.7px solid #D4DBE5;
  border-radius: 10px;

  background: #FFFFFF;
  color: #000000;

  display: flex;
  flex-direction: column;
  gap: 18px;

  h1 {
    margin: 0;
    font-family: Roboto, sans-serif;
    font-size: 20px;
    font-weight: 600;
    line-height: 30px;
    color: #000000;
  }

  .view-title-row {
    width: 100%;
    min-height: 30px;

    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
  }

  .status-label {
    margin: 0;
    font-family: Roboto, sans-serif;
    font-size: 14px;
    font-weight: 600;
    line-height: 18px;
    color: #000000;
  }

  .status-chip {
    width: 136px;
    height: 30px;
    box-sizing: border-box;

    padding: 10px 14px;
    border-radius: 24px;

    display: flex;
    align-items: center;
    justify-content: center;

    background: #94A6BE;
    color: #FFFFFF;

    font-family: Roboto, sans-serif;
    font-size: 14px;
    font-weight: 400;
    line-height: 10px;
    white-space: nowrap;
  }

  .view-grid {
    width: 100%;
    height: 230px;

    display: grid;
    grid-template-columns: 370px 168px;
    column-gap: 21px;
    align-items: start;
  }

  .description-section {
    width: 370px;
    height: 230px;

    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .description-title {
    margin: 0;

    font-family: Roboto, sans-serif;
    font-size: 14px;
    font-weight: 600;
    line-height: 18px;
    color: #000000;
  }

  .description-box {
    width: 370px;
    height: 200px;
    box-sizing: border-box;

    padding: 14px;
    border-radius: 8px;

    background: #EAEEF6;
    color: #94A6BE;

    font-family: Roboto, sans-serif;
    font-size: 14px;
    font-weight: 400;
    line-height: 20px;

    overflow-y: auto;
    overflow-wrap: anywhere;
  }

  .read-calendar {
    width: 168px;
    height: 228px;
  }

  .calendar-heading {
    margin: 0 0 10px;

    font-family: Roboto, sans-serif;
    font-size: 14px;
    font-weight: 600;
    line-height: 18px;
    color: #000000;
  }

  ${PageActions} {
    width: 100%;
    min-height: 30px;

    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: space-between;

    gap: 8px;
    margin-top: 18px;
  }

  .view-buttons-group {
    display: flex;
    flex-direction: row;
    align-items: center;
    gap: 8px;
  }

  .error {
    position: absolute;
    bottom: 12px;
    left: 30px;
    margin: 0;
  }

  @media (max-width: 680px) {
    width: calc(100vw - 32px);
    height: auto;
    min-height: 492px;

    padding: 28px 20px;

    .view-grid {
      height: auto;
      grid-template-columns: 1fr;
      row-gap: 18px;
    }

    .description-section,
    .description-box {
      width: 100%;
    }

    .read-calendar {
      width: 168px;
    }

    ${PageActions} {
      flex-wrap: wrap;
    }

    .view-buttons-group {
      flex-wrap: wrap;
    }
  }
`;

const ReadCalendar = styled(TaskCalendar)`
  width: 168px;
  height: 228px;
  box-sizing: border-box;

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

  .month-controls button:first-of-type {
    right: 26px;
  }

  .month-controls button:last-of-type {
    right: 0;
  }

  .weekdays span {
    font-size: 9px;
    padding: 3px 0;
  }

  .days {
    row-gap: 1px;
  }

  .days button {
    width: 23px;
    height: 23px;
    font-size: 9px;
    cursor: default;
  }

  .days button:disabled {
    opacity: 1;
  }

  .days button.selected {
    background: #94A6BE;
    color: #FFFFFF;
  }

  .days button.today {
    font-weight: 700;
  }

  .selected-date {
    min-height: 16px;
    text-align: left;
    font-size: 9px;
    margin-top: 8px;
    color: #94A6BE;
  }
`;

function dateKey(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

function parseDate(value) {
  if (!value) return null;

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return null;

  return new Date(
    date.getFullYear(),
    date.getMonth(),
    date.getDate()
  );
}

function calendarDays(month) {
  const first = new Date(
    month.getFullYear(),
    month.getMonth(),
    1
  );

  const start = new Date(first);

  start.setDate(
    1 - ((first.getDay() + 6) % 7)
  );

  return Array.from({ length: 42 }, (_, index) => {
    const date = new Date(start);
    date.setDate(start.getDate() + index);
    return date;
  });
}

function displayDate(value) {
  const date = parseDate(value);

  return date
    ? date.toLocaleDateString("ru-RU", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "Не указан";
}

export default function TaskPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const {
    tasks,
    deleteTask,
    isLoading,
    error,
  } = useTasks();

  const [deleting, setDeleting] = useState(false);

  const task = tasks.find(
    (item) => String(item._id || item.id) === String(id)
  );

  const [todayKey] = useState(() => dateKey(new Date()));

  const [month, setMonth] = useState(() => {
    const date = parseDate(task?.date) || new Date();

    return new Date(
      date.getFullYear(),
      date.getMonth(),
      1
    );
  });

  const selectedDate = task?.date
    ? dateKey(parseDate(task.date) || new Date())
    : "";

  const days = useMemo(
    () => calendarDays(month),
    [month]
  );

  const handleClose = () => {
    navigate("/");
  };

  const handleEdit = () => {
    if (!task) return;

    const taskId = task._id || task.id;

    navigate(`/card/${taskId}/edit`, {
      state: {
        backgroundLocation: location,
      },
    });
  };

  const handleDelete = async () => {
    if (!task || deleting) return;

    const confirmed = window.confirm(
      "Вы действительно хотите удалить задачу?"
    );

    if (!confirmed) return;

    try {
      setDeleting(true);

      await deleteTask(task._id || task.id);

      navigate("/");
    } catch (err) {
      console.error(getApiError(err));
    } finally {
      setDeleting(false);
    }
  };

  if (isLoading) {
    return (
      <PageLayout>
        <ViewTaskOverlay>
          <ViewCard>
            <p>Загрузка задачи...</p>
          </ViewCard>
        </ViewTaskOverlay>
      </PageLayout>
    );
  }

  if (error) {
    return (
      <PageLayout>
        <ViewTaskOverlay>
          <ViewCard>
            <p className="error">
              {getApiError(error)}
            </p>

            <PageActions>
              <CloseButton onClick={handleClose}>
                Закрыть
              </CloseButton>
            </PageActions>
          </ViewCard>
        </ViewTaskOverlay>
      </PageLayout>
    );
  }

  if (!task) {
    return <Navigate to="/" replace />;
  }

  return (
    <PageLayout>
      <ViewTaskOverlay>
        <ViewCard>

          <div className="view-title-row">
            <h1>{task.title}</h1>

            <span className="status-chip">
              {task.status || "Не указано"}
            </span>
          </div>

          <p className="status-label">
            Статус задачи
          </p>

          <div className="view-grid">

            <div className="description-section">
              <p className="description-title">
                Описание задачи
              </p>

              <div className="description-box">
                {task.description || "Описание отсутствует"}
              </div>
            </div>

            <ReadCalendar className="read-calendar">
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
                      setMonth((current) =>
                        new Date(
                          current.getFullYear(),
                          current.getMonth() - 1,
                          1
                        )
                      )
                    }
                  >
                    ‹
                  </button>

                  <button
                    type="button"
                    aria-label="Следующий месяц"
                    onClick={() =>
                      setMonth((current) =>
                        new Date(
                          current.getFullYear(),
                          current.getMonth() + 1,
                          1
                        )
                      )
                    }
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
                {days.map((day) => {
                  const key = dateKey(day);

                  return (
                    <button
                      key={key}
                      type="button"
                      disabled
                      className={`
                        ${day.getMonth() !== month.getMonth() ? "outside" : ""}
                        ${key === selectedDate ? "selected" : ""}
                        ${key === todayKey ? "today" : ""}
                      `}
                      aria-pressed={key === selectedDate}
                    >
                      {day.getDate()}
                    </button>
                  );
                })}
              </div>

              <p className="selected-date">
                Срок исполнения: <b>{displayDate(task.date)}</b>
              </p>
            </ReadCalendar>

          </div>

          <PageActions>

            <div className="view-buttons-group">

              <EditTaskButton onClick={handleEdit}>
                Редактировать
              </EditTaskButton>

              <DeleteButton
                onClick={handleDelete}
                disabled={deleting}
              >
                {deleting ? "Удаление..." : "Удалить"}
              </DeleteButton>

            </div>

            <CloseButton onClick={handleClose}>
              Закрыть
            </CloseButton>

          </PageActions>

        </ViewCard>
      </ViewTaskOverlay>
    </PageLayout>
  );
}
