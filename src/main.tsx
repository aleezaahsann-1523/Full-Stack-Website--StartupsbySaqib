import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// Intercept relative API and Admin requests to route to external backend (e.g. Render) when VITE_API_URL is configured
const originalFetch = window.fetch;
window.fetch = function (input, init) {
  if (typeof input === "string" && (input.startsWith("/api/") || input.startsWith("/admin/"))) {
    const apiUrl = (import.meta as any).env?.VITE_API_URL;
    if (apiUrl) {
      const cleanApiUrl = apiUrl.endsWith("/") ? apiUrl.slice(0, -1) : apiUrl;
      const cleanInput = input.startsWith("/") ? input : `/${input}`;
      const destination = `${cleanApiUrl}${cleanInput}`;
      return originalFetch(destination, init);
    }
  }
  return originalFetch(input, init);
};

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

