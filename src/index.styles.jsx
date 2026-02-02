import styled, { createGlobalStyle } from "styled-components";

export const GlobalStyles = createGlobalStyle`
  :root{
    --primary: #7f13ec;
    --bg: #f7f6f8;
    --bg-dark: #0a0a0a;
    --surface: #f1f5f9;
    --surface-dark: #191022;
    --surface-2: #e2e8f0;
    --surface-2-dark: #302839;
    --border: rgba(226,232,240,1);
    --border-dark: #302839;
    --text: #0f172a;
    --text-dark: #ffffff;
    --text-muted: #64748b;
    --text-muted-dark: #ab9db9;
  }

  body{
    font-family: "Plus Jakarta Sans", sans-serif;
    background: var(--bg);
    color: var(--text);
    min-height: 100vh;
  }

  /* material icons fill toggle */
  .material-symbols-outlined{
    font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
  }
  .filled-icon{
    font-variation-settings: 'FILL' 1;
  }
`;