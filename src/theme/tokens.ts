/**
 * Design tokens: l'UNICO file da modificare per cambiare l'identità visiva.
 * Colori, font, raggi e spaziature vengono letti da qui da tutto il tema.
 */
export const tokens = {
  colors: {
    primary: { light: '#7C8CFF', main: '#4F5BD5', dark: '#3540A8', contrastText: '#FFFFFF' },
    secondary: { light: '#FF9FB5', main: '#E5537A', dark: '#B33A5C', contrastText: '#FFFFFF' },
    success: { main: '#1E9E6A' },
    warning: { main: '#E8A317' },
    error: { main: '#D93F3F' },
    info: { main: '#2B8FD6' },
    /** Colore extra non presente in MUI: usabile come color="neutral" */
    neutral: { light: '#94A3B8', main: '#64748B', dark: '#334155', contrastText: '#FFFFFF' },
  },
  /** Varianti più luminose usate solo in dark mode (per un contrasto leggibile su sfondo scuro) */
  darkColors: {
    primary: { light: '#B4BCFF', main: '#8E9AFF', dark: '#6470E6', contrastText: '#0E1117' },
    secondary: { light: '#FFB8C8', main: '#FF7D9E', dark: '#E5537A', contrastText: '#0E1117' },
  },
  light: {
    background: { default: '#F7F8FB', paper: '#FFFFFF' },
    text: { primary: '#141824', secondary: '#5B6275' },
    divider: 'rgba(20, 24, 36, 0.10)',
  },
  dark: {
    background: { default: '#0E1117', paper: '#161B24' },
    text: { primary: '#ECEFF5', secondary: '#9AA3B5' },
    divider: 'rgba(236, 239, 245, 0.12)',
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    headingFontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
  },
  shape: {
    borderRadius: 10,
  },
  spacing: 8,
} as const;

export type Tokens = typeof tokens;
