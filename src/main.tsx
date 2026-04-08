// @ts-expect-error - CESIUM_BASE_URL is defined in vite.config.ts
window.CESIUM_BASE_URL = CESIUM_BASE_URL;

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
