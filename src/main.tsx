import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Toaster } from 'sonner';
import App from './App';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
    <Toaster
      position="top-center"
      offset={72}
      toastOptions={{
        style: {
          background: 'var(--glass-bg)',
          backdropFilter: 'blur(20px)',
          color: 'var(--ink-primary)',
          border: '1px solid var(--border-hairline)',
          borderRadius: '999px',
          fontFamily: 'var(--font-sans)',
          fontSize: '14px',
          padding: '10px 18px',
        },
      }}
    />
  </StrictMode>,
);
