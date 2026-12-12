import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import '@fontsource-variable/dm-sans/index.css';
import '@fontsource/instrument-serif/latin-400-italic.css';
import './styles/global.css';
import './styles/landing.css';
import './styles/showcase.css';
import './styles/theme.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
