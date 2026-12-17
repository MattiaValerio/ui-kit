import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/geist';
import { UIProvider } from '@mattiavalerio/ui-kit';
import { DateProvider } from '@mattiavalerio/ui-kit/date-pickers';
import App from './App';
import { ShopProvider } from './showroom/shop';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <UIProvider>
      <DateProvider>
        <ShopProvider>
          <App />
        </ShopProvider>
      </DateProvider>
    </UIProvider>
  </StrictMode>,
);
