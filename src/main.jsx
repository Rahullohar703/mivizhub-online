import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App, { preloadRouteComponent } from './App';
import './index.css';

async function startApp() {
  const rootElement = document.getElementById('root');
  if (!rootElement) return;

  const hasSSRContent = Array.from(rootElement.childNodes).some(
    (node) => node.nodeType === 1 || (node.nodeType === 3 && node.textContent.trim().length > 0)
  );

  const appTree = (
    <React.StrictMode>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </React.StrictMode>
  );

  if (hasSSRContent) {
    try {
      await preloadRouteComponent(window.location.pathname);
    } catch (err) {
      if (import.meta.env.DEV) {
        console.warn('Route preload fallback:', err);
      }
    }

    ReactDOM.hydrateRoot(rootElement, appTree, {
      onRecoverableError(error) {
        if (import.meta.env.DEV) {
          console.warn('Hydration recovery:', error);
        }
      },
    });
  } else {
    ReactDOM.createRoot(rootElement).render(appTree);
  }
}

startApp();
