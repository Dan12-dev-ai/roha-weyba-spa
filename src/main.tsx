import React from 'react';
import ReactDOM from 'react-dom/client';

// Self-hosted fonts — Ethiopic subsets for Amharic, Latin fallbacks for the
// brand mark and numbers. No third-party requests, no layout shift.
import '@fontsource/noto-serif-ethiopic/300.css';
import '@fontsource/noto-serif-ethiopic/400.css';
import '@fontsource/noto-serif-ethiopic/500.css';
import '@fontsource/noto-serif-ethiopic/600.css';
import '@fontsource/noto-serif-ethiopic/700.css';
import '@fontsource/noto-sans-ethiopic/300.css';
import '@fontsource/noto-sans-ethiopic/400.css';
import '@fontsource/noto-sans-ethiopic/500.css';
import '@fontsource/noto-sans-ethiopic/600.css';
import '@fontsource/noto-sans-ethiopic/700.css';
import '@fontsource/cormorant-garamond/300.css';
import '@fontsource/cormorant-garamond/400.css';
import '@fontsource/cormorant-garamond/500.css';
import '@fontsource/cormorant-garamond/600.css';
import '@fontsource/cormorant-garamond/300-italic.css';
import '@fontsource/cormorant-garamond/400-italic.css';
import '@fontsource/manrope/300.css';
import '@fontsource/manrope/400.css';
import '@fontsource/manrope/500.css';
import '@fontsource/manrope/600.css';

import './styles/tokens.css';
import './styles/index.css';
import App from './App';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
