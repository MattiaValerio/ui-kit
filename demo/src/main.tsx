import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/geist';
import { UIProvider } from '@mattiavalerio/ui-kit';
import { DateProvider } from '@mattiavalerio/ui-kit/date-pickers';
import App from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <UIProvider>
      <DateProvider>
        <App />
      </DateProvider>
    </UIProvider>
  </StrictMode>,
);
