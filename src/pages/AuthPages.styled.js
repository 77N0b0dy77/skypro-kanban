import styled from "styled-components";

export const AuthScreen = styled.main`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  background: #eaedf5;
`;

export const AuthCard = styled.form`
  width: 100%;
  max-width: 368px;
  padding: 50px 40px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  background: #fff;
  border: 1px solid #d4dbe5;
  border-radius: 10px;
  box-shadow: 0 4px 67px -12px rgba(0,0,0,.13);

  h1 { margin: 0 0 12px; font-size: 20px; text-align: center; }
  input, textarea, select {
    width: 100%;
    padding: 12px 14px;
    border: 1px solid rgba(148,166,190,.5);
    border-radius: 8px;
    font: inherit;
    font-size: 14px;
  }
  button {
    min-height: 40px;
    border: 0;
    border-radius: 4px;
    color: #fff;
    background: #565eef;
    cursor: pointer;
  }
  button:disabled { opacity: .65; cursor: wait; }
  a { color: #565eef; text-align: center; font-size: 14px; }
  .error { color: #c62828; font-size: 13px; }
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
    border-radius: 4px;
    color: #fff;
    background: #565eef;
    cursor: pointer;
  }
  button.secondary {
    color: #565eef;
    background: #fff;
    border: 1px solid #565eef;
  }
`;

export const ExitOverlay = styled.main`
  position: fixed;
  inset: 0;
  z-index: 20;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  background: rgba(0, 0, 0, .35);
`;

export const ExitDialog = styled.section`
  width: 100%;
  max-width: 390px;
  padding: 40px 32px;
  border-radius: 10px;
  background: #fff;
  box-shadow: 0 10px 40px rgba(26, 56, 101, .2);
  text-align: center;
  h1 { margin: 0 0 28px; font-size: 20px; }
`;

export const ExitActions = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  button {
    min-height: 40px;
    border: 0;
    border-radius: 4px;
    background: #565eef;
    color: #fff;
    cursor: pointer;
  }
  button.secondary { color: #565eef; background: #fff; border: 1px solid #565eef; }
`;

export const TaskOverlay = styled.main`
  position: fixed;
  inset: 70px 0 0;
  z-index: 2;
  min-height: calc(100vh - 70px);
  display: flex;
  align-items: center;
  justify-content: center;
  overflow-y: auto;
  padding: 32px 20px;
  background: rgba(0, 0, 0, .42);

  @media (max-width: 700px) {
    align-items: flex-start;
    padding: 16px 10px;
  }
`;

export const TaskCard = styled.form`
  position: relative;
  width: 100%;
  max-width: 850px;
  padding: 34px 38px 30px;
  border: 1px solid #e1e5ed;
  border-radius: 12px;
  background: #fff;
  box-shadow: 0 12px 42px rgba(26, 56, 101, .2);

  h1 {
    margin: 0 42px 26px 0;
    color: #161616;
    font-size: 20px;
    line-height: 1.3;
    font-weight: 600;
  }

  .task-close {
    position: absolute;
    top: 17px;
    right: 22px;
    padding: 0;
    border: 0;
    background: transparent;
    color: #94a6be;
    font-size: 30px;
    line-height: 1;
    cursor: pointer;
  }

  .task-id { margin: -12px 0 18px; color: #94a6be; font-size: 12px; }
  .task-main {
    display: grid;
    grid-template-columns: minmax(0, 1fr) 300px;
    gap: 34px;
    align-items: start;
  }
  .task-fields { min-width: 0; display: flex; flex-direction: column; gap: 18px; }
  label { display: flex; flex-direction: column; gap: 8px; color: #333; font-size: 14px; font-weight: 600; }
  input, textarea {
    width: 100%;
    min-height: 42px;
    padding: 12px 14px;
    border: 1px solid #dce1e9;
    border-radius: 8px;
    outline: none;
    background: #fff;
    color: #333;
    font: inherit;
    font-size: 14px;
    font-weight: 400;
  }
  textarea { min-height: 168px; resize: vertical; }
  input:focus, textarea:focus { border-color: #565eef; }
  .error { margin-top: 14px; color: #c62828; font-size: 13px; }

  .topic-picker {
    margin: 25px 0 0;
    padding: 0;
    border: 0;
  }
  .topic-picker legend {
    margin-bottom: 11px;
    color: #333;
    font-size: 14px;
    font-weight: 600;
  }
  .topic-options { display: flex; flex-wrap: wrap; gap: 8px; }
  .topic-chip {
    padding: 8px 14px;
    border: 1px solid transparent;
    border-radius: 20px;
    color: #333;
    font: inherit;
    font-size: 12px;
    cursor: pointer;
    opacity: .78;
    transition: opacity .15s, box-shadow .15s, transform .15s;
  }
  .topic-chip:hover { opacity: 1; }
  .topic-chip.active { opacity: 1; box-shadow: 0 0 0 2px #565eef; font-weight: 600; }
  .topic-0 { background: #e4e6fd; color: #565eef; }
  .topic-1 { background: #e2f5e9; color: #2b9a59; }
  .topic-2 { background: #ffe4c7; color: #d58a32; }

  @media (max-width: 700px) {
    max-width: 540px;
    padding: 28px 20px 24px;
    .task-main { grid-template-columns: 1fr; gap: 24px; }
  }
`;

export const TaskCalendar = styled.section`
  min-width: 0;
  padding: 15px 14px 12px;
  border: 1px solid #e5e8ef;
  border-radius: 10px;
  background: #fff;

  .calendar-heading { display: flex; flex-direction: column; gap: 12px; margin-bottom: 15px; }
  .calendar-heading > span { color: #333; font-size: 14px; font-weight: 600; }
  .month-controls { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
  .month-controls strong { color: #333; font-size: 13px; font-weight: 600; text-align: center; }
  .month-controls button {
    width: 28px;
    height: 28px;
    border: 0;
    border-radius: 6px;
    background: #f1f2f8;
    color: #565eef;
    font-size: 22px;
    line-height: 1;
    cursor: pointer;
  }
  .calendar-grid { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); text-align: center; }
  .weekdays { margin-bottom: 7px; }
  .weekdays span { padding: 5px 0; color: #94a6be; font-size: 11px; }
  .days { row-gap: 4px; }
  .days button {
    justify-self: center;
    width: 30px;
    height: 30px;
    padding: 0;
    border: 0;
    border-radius: 50%;
    background: transparent;
    color: #333;
    font-size: 12px;
    cursor: pointer;
  }
  .days button.outside { color: #c5cbd5; }
  .days button.today { font-weight: 700; }
  .days button.selected { background: #565eef; color: #fff; font-weight: 600; }
  .selected-date {
    min-height: 16px;
    margin: 12px 0 0;
    color: #94a6be;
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
    min-height: 38px;
    padding: 0 18px;
    border: 0;
    border-radius: 5px;
    background: #565eef;
    color: #fff;
    font-size: 14px;
    font-weight: 500;
    cursor: pointer;
  }
  button:disabled { opacity: .65; cursor: wait; }
  button.secondary { border: 1px solid #565eef; background: #fff; color: #565eef; }

  @media (max-width: 495px) {
    flex-direction: column-reverse;
    button { width: 100%; min-height: 40px; }
  }
`;

export const TaskScreen = styled.main`
  width: 100%;
  min-height: calc(100vh - 70px);
  padding: 40px 30px;
  background: #EAEEF6;

  @media (max-width: 495px) {
    padding: 20px 16px;
  }
`;