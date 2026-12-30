import { getContrastRatio, getLuminance, lighten } from '@mui/material/styles';
import { tokens } from './tokens';

export type ColorKey = keyof typeof tokens.colors;
export type ShadowStyle = 'soft' | 'flat' | 'elevated';
export type ButtonTextTransform = 'capitalize' | 'none' | 'uppercase';
export type ScrollbarTone = 'neutral' | 'primary';

/**
 * Configurazione del tema serializzabile (JSON): è ciò che il Theme Builder modifica,
 * salva ed esporta. Da questa si genera il tema MUI completo con createAppTheme({ config }).
 */
export interface ThemeConfig {
  /** Colore principale ("main") di ogni ruolo, in formato esadecimale */
  colors: Record<ColorKey, string>;
  /** Raggio di bottoni e input (px) */
  borderRadius: number;
  /** Raggio di card, menu e dialog (px) */
  cardRadius: number;
  /** font-family CSS (il font va caricato dall'applicazione) */
  fontFamily: string;
  /** Dimensione base del testo (px) */
  fontSize: number;
  /** Unità di spaziatura (px): theme.spacing(1) */
  spacing: number;
  /** soft = ombre morbide · flat = solo bordi · elevated = ombre marcate */
  shadowStyle: ShadowStyle;
  buttonTextTransform: ButtonTextTransform;
  /** Spessore delle scrollbar (px): 0 = nascoste, lo scroll resta attivo */
  scrollbarSize: number;
  /** Colore del cursore delle scrollbar */
  scrollbarTone: ScrollbarTone;
}

/** Configurazione parziale accettata in input: ogni campo (e ogni colore) è facoltativo */
export type ThemeConfigInput = Partial<Omit<ThemeConfig, 'colors'>> & { colors?: Partial<ThemeConfig['colors']> };

export const defaultThemeConfig: ThemeConfig = {
  colors: Object.fromEntries(Object.entries(tokens.colors).map(([k, v]) => [k, v.main])) as Record<ColorKey, string>,
  borderRadius: tokens.shape.borderRadius,
  cardRadius: tokens.shape.cardRadius,
  fontFamily: tokens.typography.fontFamily,
  fontSize: tokens.typography.fontSize,
  spacing: tokens.spacing,
  shadowStyle: 'soft',
  buttonTextTransform: 'capitalize',
  scrollbarSize: 8,
  scrollbarTone: 'neutral',
};

/** Unisce una configurazione parziale con quella di default */
export function resolveThemeConfig(partial: ThemeConfigInput = {}): ThemeConfig {
  return { ...defaultThemeConfig, ...partial, colors: { ...defaultThemeConfig.colors, ...partial.colors } };
}

/** Palette completa (main/light/dark/contrastText) per la modalità chiara */
export function lightPaletteColor(key: ColorKey, main: string) {
  const base = tokens.colors[key];
  // Colore di default: usa le sfumature curate dei token; altrimenti MUI le calcola da "main"
  return main.toLowerCase() === base.main.toLowerCase() ? { ...base } : { main };
}

/** Minimo WCAG AA per il testo normale */
const MIN_CONTRAST = 4.5;

/** In dark mode i colori molto scuri si invertono (es. inchiostro → quasi bianco) e gli altri si schiariscono un po' */
export function darkPaletteColor(key: ColorKey, main: string) {
  const curated = (tokens.darkColors as Partial<Record<ColorKey, { main: string }>>)[key];
  if (curated && main.toLowerCase() === tokens.colors[key].main.toLowerCase()) return { ...curated };
  if (main.toLowerCase() === tokens.colors[key].main.toLowerCase()) return { ...tokens.colors[key] };
  const lum = getLuminance(main);
  if (lum < 0.03) return { main: '#FAFAFA', contrastText: '#0A0A0A' };
  let shade = lum < 0.12 ? lighten(main, 0.35) : main;
  // Il colore è usato anche come testo sulle superfici scure: si schiarisce finché si legge
  for (let i = 0; i < 20 && getContrastRatio(shade, tokens.dark.background.paper) < MIN_CONTRAST; i++) shade = lighten(shade, 0.05);
  // MUI si accontenta di 3:1 e sceglierebbe il bianco anche dove non si legge
  return { main: shade, contrastText: getContrastRatio('#FFFFFF', shade) >= MIN_CONTRAST ? '#FFFFFF' : '#0A0A0A' };
}

export const shadowPresets: Record<ShadowStyle, { card: string; popover: string; button: string; header: string }> = {
  soft: {
    card: tokens.shadows.card,
    popover: tokens.shadows.popover,
    button: tokens.shadows.button,
    header: tokens.shadows.header,
  },
  flat: { card: 'none', popover: '0 0 0 1px rgba(17, 24, 39, 0.08), 0 4px 12px rgba(17, 24, 39, 0.06)', button: 'none', header: 'none' },
  elevated: {
    card: '0px 4px 20px rgba(3, 0, 71, 0.10)',
    popover: '0px 12px 32px rgba(17, 24, 39, 0.16)',
    button: '0px 8px 20px rgba(43, 52, 69, 0.22)',
    header: '0px 2px 10px rgba(17, 24, 39, 0.08)',
  },
};

/** Nome del pacchetto usato negli import del codice generato */
export const PACKAGE_NAME = '@mattiavalerio/ui-kit';

/** Solo i valori diversi dal default, come oggetto letterale TypeScript */
function configDiffLiteral(config: ThemeConfig, indent: string): string {
  const diff: Record<string, unknown> = {};
  const colors = Object.fromEntries(
    Object.entries(config.colors).filter(([k, v]) => v.toLowerCase() !== defaultThemeConfig.colors[k as ColorKey].toLowerCase()),
  );
  if (Object.keys(colors).length) diff.colors = colors;
  for (const k of Object.keys(config) as (keyof ThemeConfig)[]) {
    if (k !== 'colors' && config[k] !== defaultThemeConfig[k]) diff[k] = config[k];
  }
  return JSON.stringify(diff, null, 2)
    .replace(/"([a-zA-Z]+)":/g, '$1:')
    .replace(/"/g, "'")
    .split('\n')
    .join('\n' + indent);
}

/** Snippet breve da incollare in un'applicazione */
export function themeConfigToCode(config: ThemeConfig): string {
  return `import { createAppTheme, UIProvider } from '${PACKAGE_NAME}';

const theme = createAppTheme({
  config: ${configDiffLiteral(config, '  ')},
});

<UIProvider theme={theme}>…</UIProvider>`;
}

/** File completo AppThemeProvider.tsx, pronto da aggiungere a un progetto */
export function themeConfigToProviderFile(config: ThemeConfig): string {
  return `// AppThemeProvider.tsx — generato con il Theme Builder di ${PACKAGE_NAME}
import type { ReactNode } from 'react';
import { createAppTheme, UIProvider } from '${PACKAGE_NAME}';

/** Tema dell'applicazione (solo le differenze rispetto al tema di default) */
export const theme = createAppTheme({
  config: ${configDiffLiteral(config, '  ')},
});

export interface AppThemeProviderProps {
  children: ReactNode;
  /** Modalità iniziale: 'light' | 'dark' | 'system' */
  defaultMode?: 'light' | 'dark' | 'system';
}

/** Da mettere una volta nella root: <AppThemeProvider><App /></AppThemeProvider> */
export function AppThemeProvider({ children, defaultMode = 'system' }: AppThemeProviderProps) {
  return (
    <UIProvider theme={theme} defaultMode={defaultMode}>
      {children}
    </UIProvider>
  );
}
`;
}
