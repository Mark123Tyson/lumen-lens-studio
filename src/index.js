// src/index.js (updated for React Router)

import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import reportWebVitals from './reportWebVitals';
import siteConfig, { themes } from './site.config';

// Apply the chosen colour theme and page title from site.config.js
const theme = themes[siteConfig.theme] || themes.gold;
const rootStyle = document.documentElement.style;
rootStyle.setProperty('--accent', theme.accent);
rootStyle.setProperty('--accent-rgb', theme.accentRgb);
rootStyle.setProperty('--bg', theme.bg);
rootStyle.setProperty('--bg-rgb', theme.bgRgb);
rootStyle.setProperty('--surface', theme.surface);
rootStyle.setProperty('--surface-rgb', theme.surfaceRgb);
document.title = `${siteConfig.brand.name} Studio`;

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);

reportWebVitals();