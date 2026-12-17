import { type Components, type Theme } from '@mui/material/styles';

type PaletteKey = 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info' | 'neutral';
const paletteKeys: PaletteKey[] = ['primary', 'secondary', 'success', 'warning', 'error', 'info', 'neutral'];

/** Override di default dei componenti standard: qui si definisce il "look" della libreria. */
export const components: Components<Theme> = {
  MuiCssBaseline: {
    styleOverrides: {
      body: { WebkitFontSmoothing: 'antialiased', MozOsxFontSmoothing: 'grayscale' },
    },
  },
  MuiButton: {
    defaultProps: { disableElevation: true },
    styleOverrides: {
      root: ({ theme }) => ({
        textTransform: 'none',
        fontWeight: 600,
        borderRadius: theme.shape.borderRadius,
      }),
    },
    // Variante custom "soft" per ogni colore della palette
    variants: paletteKeys.map((color) => ({
      props: { variant: 'soft' as const, color },
      style: ({ theme }: { theme: Theme }) => {
        // theme.vars → CSS variables: il valore corretto viene scelto dal browser per chiaro/scuro
        const c = (theme.vars ?? theme).palette[color];
        return {
          color: c.main,
          backgroundColor: theme.alpha(c.main, 0.12),
          '&:hover': { backgroundColor: theme.alpha(c.main, 0.2) },
          ...theme.applyStyles('dark', {
            color: c.light,
            backgroundColor: theme.alpha(c.main, 0.16),
            '&:hover': { backgroundColor: theme.alpha(c.main, 0.26) },
          }),
        };
      },
    })),
  },
  MuiButtonBase: {
    defaultProps: { disableRipple: false },
  },
  MuiTextField: {
    defaultProps: { variant: 'outlined', size: 'small', fullWidth: true },
  },
  MuiOutlinedInput: {
    styleOverrides: {
      root: ({ theme }) => ({ borderRadius: theme.shape.borderRadius }),
    },
  },
  MuiCard: {
    defaultProps: { elevation: 0 },
    styleOverrides: {
      root: ({ theme }) => ({
        border: `1px solid ${theme.palette.divider}`,
        borderRadius: Number(theme.shape.borderRadius) * 1.5,
      }),
    },
  },
  MuiPaper: {
    styleOverrides: { rounded: ({ theme }) => ({ borderRadius: Number(theme.shape.borderRadius) * 1.5 }) },
  },
  MuiChip: {
    styleOverrides: { root: { fontWeight: 500 } },
  },
  MuiTooltip: {
    defaultProps: { arrow: true },
  },
  MuiDialog: {
    styleOverrides: { paper: ({ theme }) => ({ borderRadius: Number(theme.shape.borderRadius) * 2 }) },
  },
  MuiAppBar: {
    defaultProps: { elevation: 0, color: 'inherit' },
    styleOverrides: {
      root: ({ theme }) => ({ borderBottom: `1px solid ${theme.palette.divider}` }),
    },
  },
};
