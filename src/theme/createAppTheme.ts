import { createTheme, type PaletteColorOptions, type ThemeOptions } from '@mui/material/styles';
import './augmentation';
import { tokens } from './tokens';
import { buildComponents } from './components';
import { buildXComponents } from './xComponents';
import { darkPaletteColor, lightPaletteColor, resolveThemeConfig, type ColorKey, type ThemeConfig, type ThemeConfigInput } from './config';

/** Colori sovrascrivibili per progetto: basta una stringa ('#00AA77') o un oggetto { main, light, dark, contrastText }. */
export type AppColors = Partial<Record<ColorKey, string | PaletteColorOptions>>;

export interface AppThemeOptions extends ThemeOptions {
  /** Configurazione del tema (la stessa che produce il Theme Builder) */
  config?: ThemeConfigInput;
  /** Cambia uno o più colori in entrambe le modalità (chiaro/scuro). */
  colors?: AppColors;
}

const chartPalette = (list: readonly string[]) =>
  Object.fromEntries(list.map((c, i) => [`s${i + 1}`, c])) as Record<'s1' | 's2' | 's3' | 's4' | 's5' | 's6' | 's7' | 's8', string>;

function buildThemeOptions(cfg: ThemeConfig, colorOverrides: AppColors = {}, cssVariables: ThemeOptions['cssVariables'] = { colorSchemeSelector: 'class' }): ThemeOptions {
  const light: Record<string, PaletteColorOptions> = {};
  const dark: Record<string, PaletteColorOptions> = {};
  for (const key of Object.keys(cfg.colors) as ColorKey[]) {
    light[key] = lightPaletteColor(key, cfg.colors[key]);
    dark[key] = darkPaletteColor(key, cfg.colors[key]);
  }
  for (const [key, value] of Object.entries(colorOverrides)) {
    // Sostituisce l'intero colore (in entrambe le modalità) così MUI ricalcola light/dark/contrastText
    if (value) light[key] = dark[key] = typeof value === 'string' ? { main: value } : value;
  }
  const headings = { fontWeight: 700, lineHeight: 1.3 };
  const rem = (px: number) => `${px / 16}rem`;
  return {
    cssVariables,
    colorSchemes: {
      light: {
        palette: {
          ...light, chart: chartPalette(tokens.chart.light), grey: tokens.gray, background: tokens.light.background, text: tokens.light.text, divider: tokens.light.divider,
          // Colori usati dal DataGrid di MUI X (intestazione leggermente grigia come nel riferimento)
          DataGrid: { bg: tokens.light.background.paper, headerBg: tokens.gray[50], pinnedBg: tokens.light.background.paper },
        } as ThemeOptions['palette'],
      },
      dark: {
        palette: {
          ...dark, chart: chartPalette(tokens.chart.dark), grey: tokens.darkGray, background: tokens.dark.background, text: tokens.dark.text, divider: tokens.dark.divider,
          DataGrid: { bg: tokens.dark.background.paper, headerBg: '#1F1F1F', pinnedBg: tokens.dark.background.paper },
        } as ThemeOptions['palette'],
      },
    },
    // Il valore base resta contenuto: sx={{ borderRadius: 2 }} lo moltiplica. La "pillola" (999) vale solo per bottoni/input.
    shape: { borderRadius: Math.min(cfg.borderRadius, 16) },
    spacing: cfg.spacing,
    typography: {
      fontFamily: cfg.fontFamily,
      fontSize: cfg.fontSize,
      h1: { ...headings, fontSize: '3rem', fontWeight: 800, letterSpacing: '-0.02em' },
      h2: { ...headings, fontSize: '2.25rem', letterSpacing: '-0.01em' },
      h3: { ...headings, fontSize: '1.75rem' },
      h4: { ...headings, fontSize: '1.5rem', fontWeight: 600 },
      h5: { ...headings, fontSize: '1.25rem', fontWeight: 600 },
      h6: { ...headings, fontSize: '1.0625rem', fontWeight: 600 },
      subtitle1: { fontWeight: 500 },
      subtitle2: { fontWeight: 600 },
      body1: { fontSize: rem(cfg.fontSize) },
      body2: { fontSize: rem(cfg.fontSize - 1) },
      button: { fontWeight: 500, textTransform: cfg.buttonTextTransform },
    },
    // Componenti standard + MUI X (DataGrid, Pickers, Scheduler: usati solo se installati)
    components: { ...(buildXComponents(cfg) as ThemeOptions['components']), ...buildComponents(cfg) },
  };
}

/**
 * Crea il tema della libreria. Ogni progetto può personalizzarlo senza perdere il resto:
 *   createAppTheme({ colors: { primary: '#00AA77' } })
 *   createAppTheme({ config: { borderRadius: 4, shadowStyle: 'flat' } })   // come il Theme Builder
 *   createAppTheme({ typography: { h1: { fontSize: '4rem' } } })            // qualsiasi opzione MUI
 */
export function createAppTheme({ config, colors, cssVariables, ...overrides }: AppThemeOptions = {}) {
  const theme = createTheme(buildThemeOptions(resolveThemeConfig(config), colors, cssVariables), overrides);
  // Grafici: i colori delle serie sono variabili CSS, così cambiano da soli tra chiaro e scuro
  // (e nell'anteprima del Theme Builder usano il prefisso dell'anteprima).
  const series = Object.values(theme.vars.palette.chart);
  const components = theme.components as Record<string, { defaultProps?: object; styleOverrides?: object }>;
  components.MuiChartsDataProvider = {
    ...components.MuiChartsDataProvider,
    defaultProps: { colors: series, ...components.MuiChartsDataProvider?.defaultProps },
  };
  return theme;
}

export const baseThemeOptions: ThemeOptions = buildThemeOptions(resolveThemeConfig());

/** Tema pronto all'uso */
export const theme = createAppTheme();
