import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './styles.css';

// use the fake api in dev mode
async function startMocks() {
  if (!import.meta.env.DEV) return;
  const { worker } = await import('./mocks/browser');
  await worker.start({ onUnhandledRequest: 'bypass' });
}

startMocks().then(() => {
  ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
});