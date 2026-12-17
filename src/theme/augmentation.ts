/**
 * Module augmentation: insegna a TypeScript le estensioni custom del tema,
 * così nei progetti funzionano autocomplete e type-check.
 */
import '@mui/material/styles';
import '@mui/material/Button';
import '@mui/material/Chip';
import '@mui/material/Avatar';

declare module '@mui/material/styles' {
  /** Il tema usa le variabili CSS (theme.vars e prop del ThemeProvider dedicate) */
  interface CssThemeVariables {
    enabled: true;
  }
  interface Palette {
    neutral: Palette['primary'];
  }
  interface PaletteOptions {
    neutral?: PaletteOptions['primary'];
  }
}

declare module '@mui/material/Button' {
  interface ButtonPropsColorOverrides {
    neutral: true;
  }
  interface ButtonPropsVariantOverrides {
    /** Bottone con sfondo tenue del colore scelto */
    soft: true;
  }
}

declare module '@mui/material/Chip' {
  interface ChipPropsColorOverrides {
    neutral: true;
  }
}

declare module '@mui/material/Avatar' {
  interface AvatarOwnProps {
    /**
     * Colore della palette: sfondo `main` e testo `contrastText`,
     * così le iniziali restano leggibili su qualsiasi colore (chiaro o saturo).
     */
    color?: 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info' | 'neutral';
  }
}

export {};
