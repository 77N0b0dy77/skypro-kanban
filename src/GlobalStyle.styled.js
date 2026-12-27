import { createGlobalStyle } from "styled-components";

const GlobalStyle = createGlobalStyle`
  *, *::before, *::after { box-sizing: border-box; }

  html, body, #root {
    width: 100%;
    min-height: 100%;
    margin: 0;
  }

  body {
    font-family: "Roboto", Arial, Helvetica, sans-serif;
    color: #000;
    -webkit-font-smoothing: antialiased;
    transition: background .2s ease, color .2s ease;
  }

  button, input, textarea { font: inherit; }
  button, a { cursor: pointer; }
  a, a:visited { text-decoration: none; }
  button { outline: none; }

  .wrapper {
    width: 100%;
    min-height: 100vh;
    overflow: hidden;
    background: #EAEEF6;
    transition: background .2s ease;
  }

  .container {
    width: 100%;
    max-width: 1260px;
    margin: 0 auto;
    padding: 0 30px;
  }

  body.dark-theme { background: #20232b; color: #f3f5f9; }
  body.dark-theme .wrapper { background: #20232b; }
  body.dark-theme header { background: #292e39; }
  body.dark-theme main { color: #f3f5f9; }
  body.dark-theme [data-theme-surface="true"] { background: #292e39; }

  @media (max-width: 495px) {
    .container { padding: 0 16px; }
  }
`;

export default GlobalStyle;