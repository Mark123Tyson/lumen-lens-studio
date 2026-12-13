import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import siteConfig from './site.config';

document.title = `${siteConfig.brand.name} · ${siteConfig.brand.tagline}`;

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
