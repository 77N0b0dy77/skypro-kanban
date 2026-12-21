
import { createGlobalStyle } from "styled-components";

const GlobalStyle = createGlobalStyle`
  *, *::before, *::after {
    box-sizing: border-box;
  }

  html, body, #root {
    width: 100%;
    min-height: 100%;
    margin: 0;
  }

  body {
    font-family: "Roboto", Arial, Helvetica, sans-serif;
    color: var(--text, #20202c);
    background: var(--bg, #eaebf0);
    -webkit-font-smoothing: antialiased;
    transition: background .2s ease, color .2s ease;
  }

  button, input, textarea, select {
    font: inherit;
  }

  button, a {
    cursor: pointer;
  }

  a, a:visited {
    text-decoration: none;
  }

  .wrapper {
    width: 100%;
    min-height: 100vh;
    overflow: hidden;
    background: var(--bg, #eaebf0);
    transition: background .2s ease;
  }

  .container {
    width: 100%;
    max-width: 1260px;
    margin: 0 auto;
    padding: 0 30px;
  }

  /* Светлая тема */
  body:not(.dark-theme) {
    --text: #20202c;
    --text-h: #20202c;
    --muted: #94a6be;
    --bg: #eaebf0;
    --surface: #ffffff;
  }

  /* =========================
     ТЁМНАЯ ТЕМА
  ========================= */

  body.dark-theme {
    --text: #e8eaf0;
    --text-h: #f3f5f9;
    --muted: #a6adbb;
    --bg: #15151c;
    --surface: #20202b;

    background: #15151c;
    color: #e8eaf0;
  }

  body.dark-theme .wrapper,
  body.dark-theme main {
    background: #15151c;
    color: #e8eaf0;
  }

  body.dark-theme header {
    background: #20202b;
  }

  /* Карточки задач */
  body.dark-theme article {
    color: #e8eaf0;
  }

  body.dark-theme article h3,
  body.dark-theme article p,
  body.dark-theme article span {
    color: inherit;
  }

  /* =========================
     ОКНО ПРОСМОТРА ЗАДАЧИ
  ========================= */

  body.dark-theme .pop-browse__block,
  body.dark-theme .pop-browse__content {
    background-color: #20202b !important;
    color: #f3f5f9 !important;
    border-color: #383846 !important;
  }

  body.dark-theme .pop-browse__ttl,
  body.dark-theme .pop-browse__content h3,
  body.dark-theme .pop-browse__content p,
  body.dark-theme .pop-browse__content label,
  body.dark-theme .pop-browse__content .subttl {
    color: #f3f5f9 !important;
  }

  /* =========================
     ОКНО СОЗДАНИЯ ЗАДАЧИ
  ========================= */

  body.dark-theme .pop-new-card__block,
  body.dark-theme .pop-new-card__content {
    background-color: #20202b !important;
    color: #f3f5f9 !important;
    border-color: #383846 !important;
  }

  body.dark-theme .pop-new-card__ttl,
  body.dark-theme .pop-new-card__content p,
  body.dark-theme .pop-new-card__content label,
  body.dark-theme .pop-new-card__content .subttl {
    color: #f3f5f9 !important;
  }

  /* =========================
     ПОЛЯ ВВОДА
  ========================= */

  body.dark-theme .pop-new-card input,
  body.dark-theme .pop-new-card textarea,
  body.dark-theme .pop-browse input,
  body.dark-theme .pop-browse textarea,
  body.dark-theme .pop-new-card select,
  body.dark-theme .pop-browse select {
    background-color: #15151c !important;
    color: #f3f5f9 !important;
    border-color: #454d5c !important;
  }

  body.dark-theme .pop-new-card input::placeholder,
  body.dark-theme .pop-new-card textarea::placeholder,
  body.dark-theme .pop-browse input::placeholder,
  body.dark-theme .pop-browse textarea::placeholder {
    color: #929aaa !important;
  }

  /* =========================
     КАЛЕНДАРЬ
  ========================= */

  body.dark-theme .calendar {
    color: #f3f5f9 !important;
  }

  body.dark-theme .calendar__block,
  body.dark-theme .calendar__content {
    background-color: #20202b !important;
    color: #f3f5f9 !important;
    border-color: #383846 !important;
  }

  body.dark-theme .calendar__ttl,
  body.dark-theme .calendar__month,
  body.dark-theme .calendar__day-name,
  body.dark-theme .calendar__p,
  body.dark-theme .calendar__period {
    color: #f3f5f9 !important;
  }

  body.dark-theme .calendar__cell {
    color: #e8eaf0 !important;
  }

  body.dark-theme .calendar__cell._other-month {
    color: #687386 !important;
  }

  body.dark-theme .calendar__cell._weekend {
    color: #a6adbb !important;
  }

  body.dark-theme .calendar__cell._active-day,
  body.dark-theme .calendar__cell._current {
    background-color: #565eef !important;
    color: #ffffff !important;
  }

  body.dark-theme .calendar__nav,
  body.dark-theme .nav__action {
    color: #f3f5f9;
  }

  body.dark-theme .nav__action svg path {
    fill: #f3f5f9;
  }

  /* =========================
     КНОПКИ ОКОН
  ========================= */

  body.dark-theme .pop-new-card button,
  body.dark-theme .pop-browse button {
    color: #f3f5f9;
  }

  /* =========================
     ОБЩИЕ ПОВЕРХНОСТИ
  ========================= */

  body.dark-theme [data-theme-surface="true"] {
    background: #20202b;
    color: #e8eaf0;
    border-color: #383846;
  }

  /* =========================
     АДАПТИВНОСТЬ
  ========================= */

  @media (max-width: 768px) {
    .container {
      padding: 0 16px;
    }
  }

  @media (max-width: 495px) {
    .container {
      padding: 0 12px;
    }
  }
`;

export default GlobalStyle;
