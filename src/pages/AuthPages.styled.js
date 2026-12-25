
import styled from "styled-components";

export const AuthScreen = styled.main`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  background: var(--bg, #eaebf0);
  color: var(--text, #20202c);
  transition: background .2s ease, color .2s ease;
`;

export const AuthCard = styled.form`
  width: 100%;
  max-width: 368px;
  padding: 45px 40px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  background: var(--surface, #fff);
  color: var(--text, #20202c);
  border: 1px solid var(--border, #d4dbe5);
  border-radius: 12px;
  box-shadow: var(--shadow, 0 4px 12px rgba(0, 0, 0, .06));
  transition: background .2s ease, border-color .2s ease;

  h1 {
    margin: 0 0 12px;
    color: var(--text-h, #20202c);
    font-size: 20px;
    font-weight: 600;
    text-align: center;
  }

  input,
  textarea,
  select {
    width: 100%;
    min-height: 42px;
    padding: 12px 14px;
    border: 1px solid var(--border, #d4dbe5);
    border-radius: 8px;
    background: var(--surface, #fff);
    color: var(--text, #20202c);
    font: inherit;
    font-size: 14px;
    outline: none;
    transition: border-color .2s ease, background .2s ease;

    &::placeholder {
      color: var(--muted, #94a6be);
    }

    &:focus {
      border-color: var(--accent, #565eef);
    }
  }

  button {
    min-height: 42px;
    border: 0;
    border-radius: 6px;
    color: #fff;
    background: var(--accent, #565eef);
    font-size: 14px;
    font-weight: 500;
    cursor: pointer;
    transition: background .2s ease;

    &:hover {
      background: var(--accent-hover, #33399b);
    }

    &:disabled {
      opacity: .65;
      cursor: wait;
    }
  }

  a {
    color: var(--accent, #565eef);
    text-align: center;
    font-size: 14px;
    transition: color .2s ease;

    &:hover {
      color: var(--accent-hover, #33399b);
    }
  }

  .error {
    color: #e05252;
    font-size: 13px;
  }

  @media (max-width: 495px) {
    padding: 32px 22px;
  }
`;

export const PageActions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 12px;

  button {
    min-height: 40px;
    padding: 0 16px;
    border: 0;
    border-radius: 6px;
    color: #fff;
    background: var(--accent, #565eef);
    cursor: pointer;
    transition: background .2s ease;

    &:hover {
      background: var(--accent-hover, #33399b);
    }
  }

  button.secondary {
    color: var(--accent, #565eef);
    background: var(--surface, #fff);
    border: 1px solid var(--accent, #565eef);
  }
`;

/* Окно подтверждения выхода */
export const ExitOverlay = styled.main`
  position: fixed;
  inset: 0;
  z-index: 1000;

  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;

  background: rgba(21, 21, 28, 0.3);
  backdrop-filter: blur(1px);
  -webkit-backdrop-filter: blur(1px);

  body.dark-theme & {
    background: rgba(0, 0, 0, 0.35);
  }
`;

export const ExitDialog = styled.section`
  width: 100%;
  max-width: 460px;
  padding: 40px;

  border: 1px solid rgba(255, 255, 255, 0.5);
  border-radius: 10px;

  background: rgba(255, 255, 255, 0.92);
  color: #20202c;

  box-shadow: 0 15px 50px rgba(0, 0, 0, 0.2);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);

  text-align: center;

  h1 {
    margin: 0 0 30px;
    color: #20202c;
    font-size: 20px;
    font-weight: 500;
  }

  body.dark-theme & {
    background: rgba(32, 32, 43, 0.82);
    border-color: rgba(255, 255, 255, 0.1);
    color: #f3f5f9;

    h1 {
      color: #f3f5f9;
    }
  }

  @media (max-width: 495px) {
    padding: 30px 20px;
  }
`;

export const ExitActions = styled.div`
  display: flex;
  justify-content: center;
  gap: 10px;
  flex-wrap: wrap;

  button {
    min-height: 40px;
    padding: 0 20px;
    border: 0;
    border-radius: 6px;
    background: var(--accent, #565eef);
    color: #fff;
    font-size: 14px;
    cursor: pointer;
    transition: background .2s ease;

    &:hover {
      background: var(--accent-hover, #33399b);
    }
  }

  button.secondary {
    background: #e8eaf0;
    color: #20202c;
  }

  button.secondary:hover {
    background: #d5d8e0;
  }

  body.dark-theme & button.secondary {
    background: #414654;
    color: #f3f5f9;
  }

  body.dark-theme & button.secondary:hover {
    background: #51596b;
  }

  @media (max-width: 400px) {
    flex-direction: column;

    button {
      width: 100%;
    }
  }
`;

/* Окно создания и редактирования задачи */
export const TaskOverlay = styled.main`
  position: fixed;
  inset: 0;
  z-index: 1000;

  display: flex;
  align-items: center;
  justify-content: center;

  overflow-y: auto;
  padding: 24px 20px;

  background: rgba(0, 0, 0, 0.42);
  backdrop-filter: blur(2px);
  -webkit-backdrop-filter: blur(2px);

  @media (max-width: 700px) {
    padding: 16px 10px;
  }
`;

export const TaskCard = styled.form`
  position: relative;
  width: 100%;
  max-width: 850px;
  max-height: calc(100vh - 48px);
  overflow-y: auto;

  padding: 34px 38px 30px;
  border: 1px solid var(--border, #d4dbe5);
  border-radius: 12px;

  background: rgba(255, 255, 255, 0.92);
  color: var(--text, #20202c);

  box-shadow: 0 12px 42px rgba(0, 0, 0, .2);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  transition: background .2s ease, color .2s ease;

  body.dark-theme & {
    background: rgba(32, 32, 43, 0.82);
    border-color: rgba(255, 255, 255, 0.1);
    color: #f3f5f9;
  }

  h1 {
    margin: 0 42px 26px 0;
    color: var(--text-h, #20202c);
    font-size: 20px;
    line-height: 1.3;
    font-weight: 600;
  }

  body.dark-theme & h1 {
    color: #f3f5f9;
  }

  .task-close {
    position: absolute;
    top: 17px;
    right: 22px;
    padding: 0;
    border: 0;
    background: transparent;
    color: var(--muted, #94a6be);
    font-size: 30px;
    line-height: 1;
    cursor: pointer;
  }

  .task-id {
    margin: -12px 0 18px;
    color: var(--muted, #94a6be);
    font-size: 12px;
  }

  .task-main {
    display: grid;
    grid-template-columns: minmax(0, 1fr) 300px;
    gap: 34px;
    align-items: start;
  }

  .task-fields {
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 18px;
  }

  label {
    display: flex;
    flex-direction: column;
    gap: 8px;
    color: var(--text, #20202c);
    font-size: 14px;
    font-weight: 600;
  }

  body.dark-theme & label {
    color: #f3f5f9;
  }

  input,
  textarea {
    width: 100%;
    min-height: 42px;
    padding: 12px 14px;
    border: 1px solid var(--border, #d4dbe5);
    border-radius: 8px;
    outline: none;
    background: rgba(255, 255, 255, 0.75);
    color: var(--text, #20202c);
    font: inherit;
    font-size: 14px;
    font-weight: 400;
    transition: border-color .2s ease, background .2s ease;

    &::placeholder {
      color: var(--muted, #94a6be);
    }
  }

  body.dark-theme & input,
  body.dark-theme & textarea {
    background: rgba(20, 20, 30, 0.45);
    color: #f3f5f9;
    border-color: rgba(255, 255, 255, 0.15);
  }

  textarea {
    min-height: 168px;
    resize: vertical;
  }

  input:focus,
  textarea:focus {
    border-color: var(--accent, #565eef);
  }

  .error {
    margin-top: 14px;
    color: #e05252;
    font-size: 13px;
  }

  .topic-picker {
    margin: 25px 0 0;
    padding: 0;
    border: 0;
  }

  .topic-picker legend {
    margin-bottom: 11px;
    color: var(--text, #20202c);
    font-size: 14px;
    font-weight: 600;
  }

  body.dark-theme & .topic-picker legend {
    color: #f3f5f9;
  }

  .topic-options {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }

  .topic-chip {
    padding: 8px 14px;
    border: 1px solid transparent;
    border-radius: 20px;
    color: #333;
    font: inherit;
    font-size: 12px;
    cursor: pointer;
    opacity: .85;
    transition: opacity .15s, box-shadow .15s, transform .15s;

    &:hover {
      opacity: 1;
    }
  }

  .topic-chip.active {
    opacity: 1;
    box-shadow: 0 0 0 2px var(--accent, #565eef);
    font-weight: 600;
  }

  .topic-0 {
    background: #e4e6fd;
    color: #565eef;
  }

  .topic-1 {
    background: #e2f5e9;
    color: #2b9a59;
  }

  .topic-2 {
    background: #ffe4c7;
    color: #d58a32;
  }

  @media (max-width: 900px) {
    .task-main {
      grid-template-columns: minmax(0, 1fr) 260px;
      gap: 20px;
    }
  }

  @media (max-width: 700px) {
    max-width: 540px;
    max-height: calc(100vh - 32px);
    padding: 28px 20px 24px;

    .task-main {
      grid-template-columns: 1fr;
      gap: 24px;
    }
  }

  @media (max-width: 495px) {
    padding: 24px 16px;

    h1 {
      font-size: 18px;
    }
  }
`;

export const TaskCalendar = styled.section`
  min-width: 0;
  padding: 15px 14px 12px;
  border: 1px solid var(--border, #d4dbe5);
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.7);
  color: var(--text, #20202c);

  body.dark-theme & {
    background: rgba(20, 20, 30, 0.4);
    border-color: rgba(255, 255, 255, 0.12);
    color: #f3f5f9;
  }

  .calendar-heading {
    display: flex;
    flex-direction: column;
    gap: 12px;
    margin-bottom: 15px;
  }

  .calendar-heading > span {
    color: var(--text, #20202c);
    font-size: 14px;
    font-weight: 600;
  }

  body.dark-theme & .calendar-heading > span {
    color: #f3f5f9;
  }

  .month-controls {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
  }

  .month-controls strong {
    color: var(--text-h, #20202c);
    font-size: 13px;
    font-weight: 600;
    text-align: center;
  }

  body.dark-theme & .month-controls strong {
    color: #f3f5f9;
  }

  .month-controls button {
    width: 28px;
    height: 28px;
    border: 0;
    border-radius: 6px;
    background: var(--column-bg, #f1f2f6);
    color: var(--accent, #565eef);
    font-size: 22px;
    line-height: 1;
    cursor: pointer;
  }

  .calendar-grid {
    display: grid;
    grid-template-columns: repeat(7, minmax(0, 1fr));
    text-align: center;
  }

  .weekdays {
    margin-bottom: 7px;
  }

  .weekdays span {
    padding: 5px 0;
    color: var(--muted, #94a6be);
    font-size: 11px;
  }

  .days {
    row-gap: 4px;
  }

  .days button {
    justify-self: center;
    width: 30px;
    height: 30px;
    padding: 0;
    border: 0;
    border-radius: 50%;
    background: transparent;
    color: var(--text, #20202c);
    font-size: 12px;
    cursor: pointer;
    transition: background .15s ease;
  }

  body.dark-theme & .days button {
    color: #f3f5f9;
  }

  .days button:hover {
    background: var(--accent-bg, rgba(86, 94, 239, .1));
  }

  .days button.outside {
    color: var(--muted, #94a6be);
    opacity: .6;
  }

  .days button.today {
    font-weight: 700;
  }

  .days button.selected {
    background: var(--accent, #565eef);
    color: #fff;
    font-weight: 600;
  }

  .selected-date {
    min-height: 16px;
    margin: 12px 0 0;
    color: var(--muted, #94a6be);
    font-size: 11px;
    text-align: center;
  }
`;

export const TaskActions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  justify-content: flex-end;
  margin-top: 24px;

  button {
    min-width: 132px;
    min-height: 40px;
    padding: 0 18px;
    border: 0;
    border-radius: 6px;
    background: var(--accent, #565eef);
    color: #fff;
    font-size: 14px;
    font-weight: 500;
    cursor: pointer;
    transition: background .2s ease;

    &:hover {
      background: var(--accent-hover, #33399b);
    }

    &:disabled {
      opacity: .65;
      cursor: wait;
    }
  }

  button.secondary {
    border: 1px solid var(--accent, #565eef);
    background: transparent;
    color: var(--accent, #565eef);
  }

  @media (max-width: 495px) {
    flex-direction: column-reverse;

    button {
      width: 100%;
      min-height: 42px;
    }
  }
`;

/* Страница просмотра задачи */
export const TaskScreen = styled.main`
  width: 100%;
  min-height: calc(100vh - 70px);
  padding: 40px 30px;
  background: var(--bg, #eaebf0);
  color: var(--text, #20202c);
  transition: background .2s ease, color .2s ease;

  @media (max-width: 495px) {
    padding: 20px 16px;
  }
`;

/* Модальное окно просмотра задачи */
export const ViewTaskOverlay = styled.main`
  position: fixed;
  inset: 0;
  z-index: 1000;

  display: flex;
  align-items: center;
  justify-content: center;

  overflow-y: auto;
  padding: 24px 20px;

  background: rgba(0, 0, 0, 0.42);
  backdrop-filter: blur(2px);
  -webkit-backdrop-filter: blur(2px);

  @media (max-width: 700px) {
    padding: 16px 10px;
  }
`;

export const ViewTaskCard = styled.section`
  position: relative;
  width: 100%;
  max-width: 600px;
  max-height: calc(100vh - 48px);
  overflow-y: auto;

  padding: 36px;
  border: 1px solid var(--border, #d4dbe5);
  border-radius: 12px;

  background: rgba(255, 255, 255, 0.92);
  color: #20202c;

  box-shadow: 0 12px 42px rgba(0, 0, 0, 0.2);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);

  body.dark-theme & {
    background: rgba(32, 32, 43, 0.82);
    border-color: rgba(255, 255, 255, 0.1);
    color: #f3f5f9;
  }

  h1 {
    margin: 0 36px 24px 0;
    color: #20202c;
    font-size: 22px;
    line-height: 1.3;
  }

  body.dark-theme & h1 {
    color: #f3f5f9;
  }

  p {
    margin: 0 0 16px;
    line-height: 1.5;
    overflow-wrap: anywhere;
  }

  .task-view-close {
    position: absolute;
    top: 16px;
    right: 20px;
    padding: 0;
    border: 0;
    background: transparent;
    color: var(--muted, #94a6be);
    font-size: 30px;
    line-height: 1;
    cursor: pointer;
  }

  .task-view-description {
    margin-top: 22px;
    white-space: pre-wrap;
  }

  a {
    display: inline-block;
    margin-top: 8px;
    color: var(--accent, #565eef);
  }

  .error {
    color: #e05252;
    font-size: 13px;
  }

  @media (max-width: 495px) {
    padding: 28px 20px;
    max-height: calc(100vh - 32px);

    h1 {
      font-size: 19px;
    }
  }
`;
