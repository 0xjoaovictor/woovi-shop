import { createGlobalStyle } from 'styled-components';

const GlobalStyles = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  :root {
    --woovi-primary: ${(props) => props.theme.colors.primary};
    --woovi-secondary: ${(props) => props.theme.colors.secondary};
    --woovi-background: ${(props) => props.theme.colors.background.white};
  }

  body {
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
      'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue',
      sans-serif;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    background-color: ${(props) => props.theme.colors.background.light};
    color: ${(props) => props.theme.colors.text.primary};
    font-size: ${(props) => props.theme.fontSize.md};
    line-height: 1.6;
  }

  code {
    font-family: source-code-pro, Menlo, Monaco, Consolas, 'Courier New',
      monospace;
  }

  h1, h2, h3, h4, h5, h6 {
    color: ${(props) => props.theme.colors.secondary};
    font-weight: ${(props) => props.theme.fontWeight.bold};
    line-height: 1.2;
    margin-bottom: ${(props) => props.theme.spacing.md};
  }

  h1 {
    font-size: ${(props) => props.theme.fontSize.xxxl};
  }

  h2 {
    font-size: ${(props) => props.theme.fontSize.xxl};
  }

  h3 {
    font-size: ${(props) => props.theme.fontSize.xl};
  }

  a {
    color: ${(props) => props.theme.colors.primary};
    text-decoration: none;
    transition: color ${(props) => props.theme.transitions.fast};

    &:hover {
      color: ${(props) => props.theme.colors.hover.primary};
    }
  }

  button {
    cursor: pointer;
    border: none;
    outline: none;
    font-family: inherit;
    transition: all ${(props) => props.theme.transitions.normal};
  }

  input, textarea, select {
    font-family: inherit;
    font-size: inherit;
    outline: none;
  }

  img {
    max-width: 100%;
    height: auto;
  }

  /* Scrollbar styling */
  ::-webkit-scrollbar {
    width: 8px;
  }

  ::-webkit-scrollbar-track {
    background: ${(props) => props.theme.colors.background.gray};
  }

  ::-webkit-scrollbar-thumb {
    background: ${(props) => props.theme.colors.primary};
    border-radius: ${(props) => props.theme.borderRadius.md};
  }

  ::-webkit-scrollbar-thumb:hover {
    background: ${(props) => props.theme.colors.hover.primary};
  }
`;

export default GlobalStyles;
