import { createGlobalStyle } from "styled-components";

export const GlobalStyles = createGlobalStyle`
  :root{
    --primary: #666666;

    --bg: #ffffff;
    --bg-dark: #1A1A1A;

    --surface: #f5f5f5;
    --surface-dark: #242424;

    --surface-2: #e5e5e5;
    --surface-2-dark: #333333;

    --border: rgba(0,0,0,0.1);
    --border-dark: #333333;

    --text: #111111;
    --text-dark: #ffffff;

    --text-muted: #6b7280;       /* slate-500 */
    --text-muted-dark: #9ca3af;  /* slate-400 */

    --star-filled: #E5E5E5;
    --star-empty: #4B5563;
  }

  *{
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  body{
    font-family: "Plus Jakarta Sans", sans-serif;
    background: var(--bg-dark);
    color: var(--text-dark);
    min-height: 100vh;
    -webkit-font-smoothing: antialiased;
  }
`;