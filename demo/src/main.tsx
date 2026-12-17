import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/geist';
import { UIProvider, useThemeBuilder } from '@tuo-scope/ui';
import App from './App';

function Root() {
  // Il tema della demo è generato dal Theme Builder e salvato nel browser
  const builder = useThemeBuilder({ storageKey: 'ui-kit-demo-theme' });
  return (
    <UIProvider theme={builder.theme}>
      <App builder={builder} />
    </UIProvider>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Root />
  </StrictMode>,
);
