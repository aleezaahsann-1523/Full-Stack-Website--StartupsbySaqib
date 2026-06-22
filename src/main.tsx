import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// Intercept relative API and Admin requests to route to external backend (e.g. Render) when VITE_API_URL is configured
const originalFetch = window.fetch;
window.fetch = function (input, init) {
  if (typeof input === "string" && (input.startsWith("/api/") || input.startsWith("/admin/"))) {
    let apiUrl = (import.meta as any).env?.VITE_API_URL;
    
    // Fallback logic of Render backend if the Vercel env variable is not yet baked at build-time.
    // Inside local dev or Cloud Run environment of AI Studio, we keep routing to the absolute local server.
    const hostname = window.location.hostname;
    const isLocalOrDev = hostname === "localhost" || hostname === "127.0.0.1" || hostname.includes("run.app");
    
    if (!apiUrl && !isLocalOrDev) {
      apiUrl = "https://startupsbysaqib-web-1.onrender.com";
    }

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
