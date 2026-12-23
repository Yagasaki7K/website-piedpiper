import { createGlobalStyle } from 'styled-components';

export const GlobalStyle = createGlobalStyle`
  :root {
    --green: #059669;
    --green-dark: #047857;
    --green-deep: #065f46;
    --mint: #ecfdf5;
    --mint-soft: #f0fdf7;
    --ink: #0f1f18;
    --muted: #52655c;
    --line: #d7e8de;
    --white: #ffffff;
    --shadow: 0 24px 60px rgba(6, 95, 70, 0.12);
  }

  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  html {
    scroll-behavior: smooth;
  }

  body {
    font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
    color: var(--ink);
    background: var(--white);
    -webkit-font-smoothing: antialiased;
  }

  a {
    color: inherit;
    text-decoration: none;
  }

  button,
  input {
    font: inherit;
  }
`;
