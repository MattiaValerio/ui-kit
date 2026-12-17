import type { ReactNode } from 'react';
import CssBaseline from '@mui/material/CssBaseline';
import { ThemeProvider, type Theme } from '@mui/material/styles';
import { theme as defaultTheme } from '../theme/createAppTheme';

export interface UIProviderProps {
  children: ReactNode;
  /** Tema alternativo, es. creato con createAppTheme({ ... }) */
  theme?: Theme;
  /** Modalità colore iniziale. Default: segue il sistema operativo. */
  defaultMode?: 'light' | 'dark' | 'system';
  /** Applica il reset CSS di MUI (default true) */
  cssBaseline?: boolean;
}

/** Da mettere una volta sola nella root di ogni progetto. */
export function UIProvider({ children, theme = defaultTheme, defaultMode = 'system', cssBaseline = true }: UIProviderProps) {
  return (
    <ThemeProvider theme={theme} defaultMode={defaultMode}>
      {cssBaseline && <CssBaseline enableColorScheme />}
      {children}
    </ThemeProvider>
  );
}
