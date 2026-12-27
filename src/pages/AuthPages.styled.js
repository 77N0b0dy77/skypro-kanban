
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

    &::placeholder { color: var(--muted, #94a6be); }
    &:focus { border-color: var(--accent, #565eef); }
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

    &:hover { background: var(--accent-hover, #33399b); }
    &:disabled { opacity: .65; cursor: wait; }
  }

  a {
    color: var(--accent, #565eef);
    text-align: center;
    font-size: 14px;
    transition: color .2s ease;
    &:hover { color: var(--accent-hover, #33399b); }
  }

  .error { color: #e05252; font-size: 13px; }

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
    &:hover { background: var(--accent-hover, #33399b); }
  }

  button.secondary {
    color: var(--accent, #565eef);
    background: var(--surface, #fff);
    border: 1px solid var(--accent, #565eef);
  }
`;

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

  body.dark-theme & { background: rgba(0, 0, 0, 0.35); }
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
    h1 { color: #f3f5f9; }
  }

  @media (max-width: 495px) { padding: 30px 20px; }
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
    &:hover { background: var(--accent-hover, #33399b); }
  }

  button.secondary {
    background: #e8eaf0;
    color: #20202c;
  }

  button.secondary:hover { background: #d5d8e0; }

  body.dark-theme & button.secondary {
    background: #414654;
    color: #f3f5f9;
  }

  body.dark-theme & button.secondary:hover { background: #51596b; }

  @media (max-width: 400px) {
    flex-direction: column;
    button { width: 100%; }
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
  box-sizing: border-box;
  overflow: hidden;
  padding: 24px 12px;
  background: rgba(0, 0, 0, 0.42);
  backdrop-filter: blur(2px);
  -webkit-backdrop-filter: blur(2px);

  @media (max-width: 700px) {
    overflow-y: auto;
    align-items: flex-start;
    padding: 12px;
  }
`;

export const TaskCard = styled.form`
  position: relative;
  box-sizing: border-box;
  width: 630px;
  max-width: 100%;
  min-height: 596px;
  max-height: calc(100vh - 48px);
  overflow-x: hidden;
  overflow-y: auto;
  padding: 40px 30px 48px;
  border: 0.7px solid #D4DBE5;
  border-radius: 10px;
  background: #FFFFFF;
  color: #000000;
  box-shadow: 0 12px 42px rgba(0, 0, 0, .2);

  h1 {
    width: 100%;
    margin: 0 0 20px;
    color: #000000;
    font-family: Roboto, sans-serif;
    font-size: 20px;
    font-weight: 600;
    line-height: 100%;
  }

  .task-close {
    display: none;
  }

  .task-main {
    display: grid;
    grid-template-columns: minmax(0, 370px) 168px;
    gap: 30px;
    width: 100%;
    align-items: start;
  }

  .task-fields {
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 20px;
  }

  label {
    min-width: 0;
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
    width: 100%;
    min-width: 0;
    padding: 14px;
    border: 0.7px solid #94A6BE66;
    border-radius: 8px;
    outline: none;
    background: #FFFFFF;
    color: #000000;
    font-family: Roboto, sans-serif;
    font-size: 14px;
    font-weight: 400;
  }

  input {
    height: 49px;
    min-height: 49px;
    line-height: 150%;
  }

  textarea {
    height: 200px;
    min-height: 200px;
    resize: none;
    line-height: 100%;
  }

  input::placeholder,
  textarea::placeholder { color: #94A6BE; }

  input:focus,
  textarea:focus { border-color: #565EEF; }

  .error {
    margin-top: 14px;
    color: #e05252;
    font-size: 13px;
  }

  .topic-picker {
    box-sizing: border-box;
    width: 100%;
    min-width: 0;
    height: 60px;
    margin: 20px 0 0;
    padding: 0;
    border: 0;
    display: flex;
    flex-direction: column;
    gap: 14px;
  }

  .topic-picker legend {
    margin-bottom: 0;
    color: #000000;
    font-family: Roboto, sans-serif;
    font-size: 14px;
    font-weight: 600;
    line-height: 100%;
  }

  .topic-options {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }

  /* Единые стили категорий для создания, редактирования и просмотра */

  .topic-chip,
  .edit-topic,
  .topic {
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

  .topic-chip { cursor: pointer; }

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

  .topic-chip.active { opacity: 1; }

  .edit-topic.topic-0,
  .topic.topic-0 { width: 115px; }

  .edit-topic.topic-1,
  .topic.topic-1 { width: 98px; }

  .edit-topic.topic-2,
  .topic.topic-2 { width: 114px; }

  .status-picker {
    margin: 0 0 18px;
    padding: 0;
    border: 0;
  }

  .status-picker legend {
    margin-bottom: 10px;
    font-size: 14px;
    font-weight: 600;
  }

  .status-options {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }

  .status-chip {
    border: 0.7px solid #94A6BE66;
    border-radius: 24px;
    padding: 10px 14px;
    background: transparent;
    color: #94A6BE;
    font-family: Roboto, sans-serif;
    font-size: 14px;
    font-weight: 400;
    line-height: 10px;
    cursor: pointer;
  }

  .status-chip.active {
    border-color: #94A6BE66;
    background: #94A6BE;
    color: #FFFFFF;
  }

  .readonly-field {
    background: #e9edf5 !important;
    color: #94a6be !important;
    border-color: transparent !important;
  }

  @media (max-width: 700px) {
    width: 100%;
    min-height: auto;
    max-height: calc(100vh - 24px);
    padding: 30px 20px;
    overflow-y: auto;

    .task-main {
      grid-template-columns: minmax(0, 1fr);
      gap: 24px;
    }

    .topic-picker { height: auto; }
  }

  @media (max-width: 495px) {
    padding: 24px 16px;
    h1 { font-size: 18px; padding-right: 25px; }
  }
`;

export const TaskCalendar = styled.section`
  box-sizing: border-box;
  width: 168px;
  min-width: 0;
  height: 228px;
  padding: 0;
  border: 0;
  background: transparent;
  color: #000000;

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
    flex-direction: row;
    align-items: center;
    justify-content: flex-start;
    gap: 16px;
    width: 168px;
  }

  .month-controls strong {
    flex: 0 0 auto;
    margin-right: -6px;
    white-space: nowrap;
    color: #94a6be;
    font-size: 12px;
    font-weight: 600;
  }

  .month-controls button {
    flex: 0 0 auto;
    width: 10px;
    height: 20px;
    padding: 0;
    border: 0;
    background: transparent;
    color: #94a6be;
    font-size: 20px;
    line-height: 1;
    cursor: pointer;
  }

  .calendar-grid {
    display: grid;
    grid-template-columns: repeat(7, minmax(0, 1fr));
    text-align: center;
  }

  .weekdays { margin-bottom: 7px; }

  .weekdays span {
    padding: 3px 0;
    color: #94a6be;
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
    cursor: pointer;
  }

  .days button.outside {
    color: #94a6be;
    opacity: .6;
  }

  .days button.today { font-weight: 700; }

  .days button.selected {
    background: #94a6be;
    color: #FFFFFF;
  }

  .selected-date {
    min-height: 16px;
    margin: 8px 0 0;
    color: #94a6be;
    font-size: 9px;
    text-align: left;
  }

  @media (max-width: 700px) { width: 168px; }
`;

export const TaskActions = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 24px;

  button {
    box-sizing: border-box;
    width: 132px;
    height: 30px;
    min-height: 30px;
    padding: 10px 14px;
    border: 0;
    border-radius: 4px;
    background: #565EEF;
    color: #FFFFFF;
    font-family: Roboto, sans-serif;
    font-size: 14px;
    font-weight: 500;
    line-height: 10px;
    letter-spacing: 0;
    text-align: center;
    white-space: nowrap;
    cursor: pointer;
    transition: background .2s ease;

    &:hover { background: #33399b; }
    &:disabled { opacity: .65; cursor: wait; }
  }

  button.secondary {
    border: 1px solid #565EEF;
    background: transparent;
    color: #565EEF;
  }

  @media (max-width: 495px) {
    button { width: 132px; }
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

  @media (max-width: 495px) { padding: 20px 16px; }
`;

/* Модальное окно просмотра задачи */

export const ViewTaskOverlay = styled.main`
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  padding: 24px 20px;
  box-sizing: border-box;
  background: rgba(0, 0, 0, 0.42);
  backdrop-filter: blur(2px);
  -webkit-backdrop-filter: blur(2px);

  @media (max-width: 700px) {
    overflow-y: auto;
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

  body.dark-theme & h1 { color: #f3f5f9; }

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

  .error { color: #e05252; font-size: 13px; }

  @media (max-width: 495px) {
    padding: 28px 20px;
    max-height: calc(100vh - 32px);
    h1 { font-size: 19px; }
  }
`;
