import { createTheme, type PaletteColorOptions, type ThemeOptions } from '@mui/material/styles';
import './augmentation';
import { tokens } from './tokens';
import { components } from './components';

type ColorKey = keyof typeof tokens.colors;
/** Colori sovrascrivibili per progetto: basta una stringa ('#00AA77') o un oggetto { main, light, dark, contrastText }. */
export type AppColors = Partial<Record<ColorKey, string | PaletteColorOptions>>;

export interface AppThemeOptions extends ThemeOptions {
  /** Cambia uno o più colori in entrambe le modalità (chiaro/scuro). */
  colors?: AppColors;
}

const headings = { fontWeight: 700, lineHeight: 1.3 };

function buildThemeOptions(colors: AppColors = {}): ThemeOptions {
  const resolved: Record<string, PaletteColorOptions> = { ...tokens.colors };
  const resolvedDark: Record<string, PaletteColorOptions> = { ...tokens.colors, ...tokens.darkColors };
  for (const [key, value] of Object.entries(colors)) {
    // Sostituisce l'intero colore (in entrambe le modalità) così MUI ricalcola light/dark/contrastText
    if (value) resolved[key] = resolvedDark[key] = typeof value === 'string' ? { main: value } : value;
  }
  return {
    cssVariables: { colorSchemeSelector: 'class' },
    colorSchemes: {
      light: { palette: { ...resolved, grey: tokens.gray, background: tokens.light.background, text: tokens.light.text, divider: tokens.light.divider } },
      dark: { palette: { ...resolvedDark, grey: tokens.gray, background: tokens.dark.background, text: tokens.dark.text, divider: tokens.dark.divider } },
    },
    shape: { borderRadius: tokens.shape.borderRadius },
    spacing: tokens.spacing,
    typography: {
      fontFamily: tokens.typography.fontFamily,
      fontSize: tokens.typography.fontSize,
      h1: { ...headings, fontSize: '3rem', fontWeight: 800, letterSpacing: '-0.02em' },
      h2: { ...headings, fontSize: '2.25rem', letterSpacing: '-0.01em' },
      h3: { ...headings, fontSize: '1.75rem' },
      h4: { ...headings, fontSize: '1.5rem', fontWeight: 600 },
      h5: { ...headings, fontSize: '1.25rem', fontWeight: 600 },
      h6: { ...headings, fontSize: '1.0625rem', fontWeight: 600 },
      subtitle1: { fontWeight: 500 },
      subtitle2: { fontWeight: 600 },
      body1: { fontSize: '0.875rem' },
      body2: { fontSize: '0.8125rem' },
      button: { fontWeight: 500, textTransform: 'capitalize' },
    },
    components,
  };
}

export const baseThemeOptions: ThemeOptions = buildThemeOptions();

/**
 * Crea il tema della libreria. Ogni progetto può personalizzarlo senza perdere il resto:
 *   createAppTheme({ colors: { primary: '#00AA77' } })
 *   createAppTheme({ shape: { borderRadius: 4 }, typography: { fontFamily: 'Poppins' } })
 */
export function createAppTheme({ colors, ...overrides }: AppThemeOptions = {}) {
  return createTheme(buildThemeOptions(colors), overrides);
}

/** Tema pronto all'uso */
export const theme = createAppTheme();
