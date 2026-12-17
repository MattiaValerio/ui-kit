/**
 * Design tokens: l'UNICO file da modificare per cambiare l'identità visiva.
 * Stile ispirato al template "Bazaar" (e-commerce): inchiostro quasi nero come colore
 * principale, grigi neutri, ombre morbide, angoli 8/12px, font Geist.
 */

/** Scala di grigi neutra (stessa usata dal design di riferimento) */
const gray = {
  50: '#F9FAFB',
  100: '#F3F4F6',
  200: '#E5E7EB',
  300: '#D1D5DB',
  400: '#9CA3AF',
  500: '#6B7280',
  600: '#4B5563',
  700: '#374151',
  800: '#1F2937',
  900: '#111827',
  A100: '#F5F5F5',
  A200: '#FAFAFA',
  A400: '#9CA3AF',
  A700: '#374151',
} as const;

/** Grigi neutri (senza sfumatura blu) per la modalità scura: nero + grigi */
const darkGray = {
  50: '#FAFAFA',
  100: '#F5F5F5',
  200: '#E5E5E5',
  300: '#D4D4D4',
  400: '#A3A3A3',
  500: '#737373',
  600: '#525252',
  700: '#404040',
  800: '#262626',
  900: '#171717',
  A100: '#F5F5F5',
  A200: '#FAFAFA',
  A400: '#A3A3A3',
  A700: '#404040',
} as const;

export const tokens = {
  gray,
  darkGray,
  colors: {
    /** Inchiostro: bottoni principali, chip, badge */
    primary: { light: '#374151', main: '#111827', dark: '#030712', contrastText: '#FFFFFF' },
    /** Navy */
    secondary: { light: '#2E5A8C', main: '#0F3460', dark: '#0A2342', contrastText: '#FFFFFF' },
    success: { main: '#22A06B' },
    warning: { main: '#F5A524' },
    /** Rosa-rosso dell'accento (prezzi scontati, errori, "Try again") */
    error: { light: '#F07489', main: '#E94560', dark: '#C42F49', contrastText: '#FFFFFF' },
    info: { light: '#6AA6FF', main: '#2B7FFF', dark: '#1D63D1', contrastText: '#FFFFFF' },
    /** Colore extra non presente in MUI: usabile come color="neutral" */
    neutral: { light: gray[400], main: gray[500], dark: gray[700], contrastText: '#FFFFFF' },
  },
  /** In dark mode l'inchiostro si inverte: bottoni chiari su sfondo scuro */
  darkColors: {
    primary: { light: '#FFFFFF', main: '#FAFAFA', dark: darkGray[300], contrastText: '#0A0A0A' },
    secondary: { light: '#8FB4E3', main: '#5B8BC7', dark: '#2E5A8C', contrastText: '#0A0A0A' },
    error: { light: '#F8A1B0', main: '#F07489', dark: '#E94560', contrastText: '#0A0A0A' },
    neutral: { light: darkGray[300], main: darkGray[400], dark: darkGray[500], contrastText: '#0A0A0A' },
  },
  light: {
    background: { default: '#FFFFFF', paper: '#FFFFFF' },
    text: { primary: gray[800], secondary: gray[600], disabled: gray[400] },
    divider: gray[200],
    inputBorder: gray[300],
    inputBorderHover: gray[400],
    subtle: gray.A100,
  },
  dark: {
    /** Nero per lo sfondo, grigio per card e pannelli: contrasto senza blu */
    background: { default: '#0A0A0A', paper: darkGray[900] },
    text: { primary: darkGray[50], secondary: darkGray[400], disabled: darkGray[600] },
    divider: 'rgba(255, 255, 255, 0.10)',
    inputBorder: darkGray[700],
    inputBorderHover: darkGray[500],
    subtle: 'rgba(255, 255, 255, 0.05)',
  },
  typography: {
    fontFamily: '"Geist Variable", "Geist", "Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    fontSize: 14,
  },
  shape: {
    /** Bottoni e input */
    borderRadius: 8,
    /** Card, menu, dialog */
    cardRadius: 12,
  },
  shadows: {
    card: '0px 1px 3px rgba(3, 0, 71, 0.09)',
    cardHover: '0px 8px 24px rgba(3, 0, 71, 0.08)',
    popover: '0px 0px 24px rgba(43, 52, 69, 0.05), 0px 3px 6px rgba(43, 52, 69, 0.05)',
    button: '0px 4px 16px rgba(43, 52, 69, 0.1)',
    header: '0px 1px 3px rgba(125, 135, 156, 0.05), 0px 1px 2px rgba(125, 135, 156, 0.05)',
  },
  spacing: 8,
  /**
   * Colori delle serie nei grafici, in ordine fisso (mai a rotazione).
   * Ordine verificato per daltonismo (deutan/protan/tritan) su sfondo bianco e #171717.
   * In chiaro alcuni hanno contrasto < 3:1: i grafici mostrano sempre legenda e tooltip.
   */
  chart: {
    light: ['#257DE0', '#F47230', '#00B894', '#F2A600', '#EE7FAC', '#008A17', '#6A4CE2', '#EC4647'],
    dark: ['#338CED', '#E76624', '#00A888', '#D28E05', '#E24D8B', '#0AAC23', '#9887EF', '#EB6263'],
  },
} as const;

export type Tokens = typeof tokens;
