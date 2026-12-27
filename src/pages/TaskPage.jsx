import { Link, Navigate, useLocation, useNavigate, useParams } from "react-router-dom";
import { useState } from "react";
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

const ViewCard = styled(ViewTaskCard)`
  box-sizing: border-box;
  width: 630px;
  max-width: 100%;
  min-height: 492px;
  max-height: calc(100vh - 48px);
  overflow: hidden;
  padding: 40px 30px 48px;
  border: 0.7px solid #D4DBE5;
  border-radius: 10px;
  background: #FFFFFF;
  color: #000000;

  .view-title-row {
    width: 570px;
    min-height: 30px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    margin-bottom: 18px;
  }

  h1 {
    min-width: 0;
    margin: 0;
    padding: 0;
    overflow: hidden;
    color: #000000;
    font-family: Roboto, sans-serif;
    font-size: 20px;
    font-weight: 600;
    line-height: 100%;
    white-space: nowrap;
    text-overflow: ellipsis;
  }

  .topic {
    flex: 0 0 auto;
    height: 30px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    padding: 8px 20px;
    border: 0;
    border-radius: 24px;
    font-family: Roboto, sans-serif;
    font-size: 14px;
    line-height: 14.21px;
    text-align: center;
    white-space: nowrap;
  }

  .topic-0 {
    width: 115px;
    background: #FFE4C2;
    color: #FF6D00;
    font-weight: 600;
    letter-spacing: 0;
  }

  .topic-1 {
    width: 98px;
    background: #B4FDD1;
    color: #06B16E;
    font-weight: 700;
    letter-spacing: -0.01em;
  }

  .topic-2 {
    width: 114px;
    background: #E9D4FF;
    color: #9A48F1;
    font-weight: 700;
    letter-spacing: -0.01em;
  }

  .status-label {
    margin: 0 0 14px;
    color: #000000;
    font-family: Roboto, sans-serif;
    font-size: 14px;
    font-weight: 600;
    line-height: 14px;
  }

  .status {
    display: inline-flex;
    align-items: center;
    min-height: 30px;
    margin: 0 0 18px;
    padding: 0 14px;
    border-radius: 24px;
    background: #94A6BE;
    color: #FFFFFF;
    font-family: Roboto, sans-serif;
    font-size: 14px;
    font-weight: 400;
  }

  .view-grid {
    display: grid;
    grid-template-columns: 370px 168px;
    gap: 32px;
    width: 570px;
    align-items: start;
  }

  .description-label,
  .dates-label {
    margin: 0 0 14px;
    color: #000000;
    font-family: Roboto, sans-serif;
    font-size: 14px;
    font-weight: 600;
    line-height: 14px;
  }

  .description {
    box-sizing: border-box;
    width: 370px;
    min-height: 200px;
    padding: 14px;
    border: 0.7px solid #94A6BE66;
    border-radius: 8px;
    background: #E9EDF5;
    color: #94A6BE;
    font-family: Roboto, sans-serif;
    font-size: 14px;
    font-weight: 400;
    line-height: 150%;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
  }

  .error {
    margin-top: 14px;
    color: #E05252;
    font-size: 13px;
  }

  .edit-link {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    width: 176px;
    height: 30px;
    min-height: 30px;
    padding: 10px 14px;
    border: 0.7px solid #565EEF;
    border-radius: 4px;
    color: #565EEF;
    background: transparent;
    font-family: Roboto, sans-serif;
    font-size: 14px;
    font-weight: 500;
    line-height: 10px;
    letter-spacing: -0.01em;
    text-align: center;
    text-decoration: none;
    white-space: nowrap;
    cursor: pointer;
    transition: background 0.15s ease, color 0.15s ease;
  }

  .edit-link:hover,
  .edit-link:active,
  .edit-link:focus-visible {
    background: #565EEF;
    color: #FFFFFF;
  }

  ${PageActions} {
    display: flex;
    flex-wrap: wrap;
    justify-content: flex-end;
    gap: 8px;
    margin-top: 18px;

    button {
      box-sizing: border-box;
      height: 30px;
      min-height: 30px;
      padding: 10px 14px;
      border: 0.7px solid #565EEF;
      border-radius: 4px;
      background: #565EEF;
      color: #FFFFFF;
      font-family: Roboto, sans-serif;
      font-size: 14px;
      font-weight: 500;
      line-height: 10px;
      letter-spacing: -0.01em;
      text-align: center;
      white-space: nowrap;
      cursor: pointer;
    }

    button.secondary {
      width: 131px;
      background: transparent;
      color: #565EEF;
    }

    button:last-child {
      width: 86px;
      letter-spacing: 0;
    }

    button.secondary:hover,
    button.secondary:active,
    button.secondary:focus-visible {
      background: #565EEF;
      color: #FFFFFF;
    }

    button:disabled {
      opacity: 0.65;
      cursor: not-allowed;
    }
  }

  @media (max-width: 700px) {
    width: calc(100vw - 24px);
    min-height: auto;
    max-height: calc(100vh - 32px);
    overflow-y: auto;
    padding: 30px 20px;

    .view-title-row,
    .view-grid {
      width: 100%;
    }

    .view-grid {
      grid-template-columns: minmax(0, 1fr);
      gap: 24px;
    }

    .description {
      width: 100%;
    }
  }

  @media (max-width: 495px) {
    padding: 24px 16px;

    h1 { font-size: 18px; }

    ${PageActions} { justify-content: flex-start; }
  }
`;

const ReadCalendar = styled(TaskCalendar)`
  box-sizing: border-box;
  width: 168px;
  height: 228px;
  padding: 0;
  border: 0;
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
    font-weight: 600;
    line-height: 16px;
  }

  .weekdays span {
    padding: 3px 0;
    color: #94A6BE;
    font-size: 9px;
  }

  .days { row-gap: 1px; }

  .days button {
    justify-self: center;
    width: 23px;
    height: 23px;
    padding: 0;
    border: 0;
    border-radius: 50%;
    background: transparent;
    color: #000000;
    font-size: 9px;
    cursor: default;
  }

  .days button.outside {
    color: #94A6BE;
    opacity: 0.6;
  }

  .days button.selected {
    background: #94A6BE;
    color: #FFFFFF;
  }

  .selected-date {
    min-height: 16px;
    margin: 8px 0 0;
    color: #94A6BE;
    font-family: Roboto, sans-serif;
    font-size: 9px;
    line-height: 1.4;
    text-align: left;
  }
`;

export default function TaskPage() {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  const { tasks, deleteTask, isLoading, error } = useTasks();

  const [actionError, setActionError] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  const backgroundLocation = location.state?.backgroundLocation;
  const isModal = Boolean(backgroundLocation);

  const task = tasks.find(
    (item) => String(item._id || item.id) === id
  );

  const closeTask = () => {
    isModal ? navigate(-1) : navigate("/");
  };

  const handleDelete = async () => {
    setActionError("");
    setIsDeleting(true);

    try {
      await deleteTask(id);
      closeTask();
    } catch (e) {
      setActionError(getApiError(e));
    } finally {
      setIsDeleting(false);
    }
  };

  if (isLoading) {
    const loading = (
      <ViewTaskOverlay>
        <ViewCard>
          <p>Загрузка задачи...</p>
        </ViewCard>
      </ViewTaskOverlay>
    );

    return isModal ? loading : <PageLayout>{loading}</PageLayout>;
  }

  if (error && !task) {
    const errorView = (
      <ViewTaskOverlay>
        <ViewCard>
          <p role="alert">{error}</p>
          <PageActions>
            <button type="button" onClick={closeTask}>Закрыть</button>
          </PageActions>
        </ViewCard>
      </ViewTaskOverlay>
    );

    return isModal ? errorView : <PageLayout>{errorView}</PageLayout>;
  }

  if (!task) return <Navigate to="/404" replace />;

  const date = task.date ? new Date(task.date) : null;
  const validDate = date && !Number.isNaN(date.getTime());
  const monthDate = validDate ? date : new Date();

  const firstDay = new Date(
    monthDate.getFullYear(),
    monthDate.getMonth(),
    1
  );

  const start = new Date(firstDay);
  start.setDate(1 - ((firstDay.getDay() + 6) % 7));

  const days = Array.from({ length: 42 }, (_, i) => {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    return d;
  });

  const dateKey = (d) =>
    `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

  const selectedKey = validDate ? dateKey(date) : "";

  const monthNames = [
    "Январь", "Февраль", "Март", "Апрель",
    "Май", "Июнь", "Июль", "Август",
    "Сентябрь", "Октябрь", "Ноябрь", "Декабрь",
  ];

  const topicIndex = {
    "Web Design": 0,
    Research: 1,
    Copywriting: 2,
  }[task.topic] ?? 0;

  const content = (
    <ViewTaskOverlay>
      <ViewCard
        role="dialog"
        aria-modal="true"
        aria-labelledby="task-view-title"
      >
        <div className="view-title-row">
          <h1 id="task-view-title">{task.title}</h1>
          <span className={`topic topic-${topicIndex}`}>
            {task.topic || "Web Design"}
          </span>
        </div>

        <p className="status-label">Статус</p>
        <span className="status">{task.status || "Без статуса"}</span>

        <div className="view-grid">
          <section>
            <p className="description-label">Описание задачи</p>
            <div className="description">
              {task.description || "Описание отсутствует."}
            </div>
          </section>

          <section>
            <p className="dates-label">Даты</p>
            <ReadCalendar>
              <div className="calendar-heading">
                <span>Даты</span>
                <div className="month-controls">
                  <strong>
                    {monthNames[monthDate.getMonth()]} {monthDate.getFullYear()}
                  </strong>
                </div>
              </div>

              <div className="calendar-grid weekdays">
                {["пн", "вт", "ср", "чт", "пт", "сб", "вс"].map((d) => (
                  <span key={d}>{d}</span>
                ))}
              </div>

              <div className="calendar-grid days">
                {days.map((d) => (
                  <button
                    type="button"
                    key={dateKey(d)}
                    className={`
                      ${d.getMonth() !== monthDate.getMonth() ? "outside" : ""}
                      ${dateKey(d) === selectedKey ? "selected" : ""}
                    `}
                    tabIndex={-1}
                    aria-pressed={dateKey(d) === selectedKey}
                  >
                    {d.getDate()}
                  </button>
                ))}
              </div>

              <p className="selected-date">
                Срок исполнения:{" "}
                <b>
                  {validDate ? date.toLocaleDateString("ru-RU") : "Не указан"}
                </b>
              </p>
            </ReadCalendar>
          </section>
        </div>

        {actionError && (
          <p className="error" role="alert">{actionError}</p>
        )}

        <PageActions>
          <Link
            className="edit-link"
            to={`/card/${id}/edit`}
            state={isModal ? { backgroundLocation } : undefined}
          >
            Редактировать задачу
          </Link>

          <button
            type="button"
            className="secondary"
            disabled={isDeleting}
            onClick={handleDelete}
          >
            {isDeleting ? "Удаляем..." : "Удалить задачу"}
          </button>

          <button type="button" onClick={closeTask}>
            Закрыть
          </button>
        </PageActions>
      </ViewCard>
    </ViewTaskOverlay>
  );

  return isModal ? content : <PageLayout>{content}</PageLayout>;
}