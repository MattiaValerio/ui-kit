import type { Components, Theme } from '@mui/material/styles';
import { tokens } from './tokens';

type PaletteKey = 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info' | 'neutral';
const paletteKeys: PaletteKey[] = ['primary', 'secondary', 'success', 'warning', 'error', 'info', 'neutral'];
const { shadows, shape } = tokens;

/** Override di default dei componenti standard: qui si definisce il "look" della libreria. */
export const components: Components<Theme> = {
  MuiCssBaseline: {
    styleOverrides: {
      body: { WebkitFontSmoothing: 'antialiased', MozOsxFontSmoothing: 'grayscale' },
    },
  },

  // ── Bottoni ──────────────────────────────────────────────────
  MuiButton: {
    defaultProps: { disableElevation: false },
    styleOverrides: {
      root: { borderRadius: shape.borderRadius, fontWeight: 500, textTransform: 'capitalize', minWidth: 0 },
      contained: ({ theme }) => ({
        boxShadow: shadows.button,
        '&:hover': { boxShadow: shadows.button },
        ...theme.applyStyles('dark', { boxShadow: 'none', '&:hover': { boxShadow: 'none' } }),
      }),
      sizeLarge: { padding: '9.6px 40px', fontSize: '0.9375rem', borderRadius: shape.cardRadius },
    },
    // Variante custom "soft": sfondo tenue del colore scelto
    variants: paletteKeys.map((color) => ({
      props: { variant: 'soft' as const, color },
      style: ({ theme }: { theme: Theme }) => {
        // theme.vars → CSS variables: il valore corretto viene scelto dal browser per chiaro/scuro
        const c = (theme.vars ?? theme).palette[color];
        return {
          color: c.main,
          backgroundColor: theme.alpha(c.main, 0.08),
          '&:hover': { backgroundColor: theme.alpha(c.main, 0.14) },
          ...theme.applyStyles('dark', {
            color: c.light,
            backgroundColor: theme.alpha(c.main, 0.14),
            '&:hover': { backgroundColor: theme.alpha(c.main, 0.22) },
          }),
        };
      },
    })),
  },
  MuiIconButton: {
    styleOverrides: { root: { borderRadius: shape.borderRadius } },
  },

  // ── Superfici ────────────────────────────────────────────────
  MuiPaper: {
    styleOverrides: {
      rounded: { borderRadius: shape.cardRadius },
    },
  },
  MuiCard: {
    defaultProps: { elevation: 0 },
    styleOverrides: {
      root: ({ theme }) => ({
        borderRadius: shape.cardRadius,
        boxShadow: shadows.card,
        ...theme.applyStyles('dark', { boxShadow: 'none', border: `1px solid ${tokens.dark.divider}` }),
      }),
    },
  },
  MuiCardContent: {
    styleOverrides: { root: { padding: 24, '&:last-child': { paddingBottom: 24 } } },
  },
  MuiPopover: {
    styleOverrides: { paper: { boxShadow: shadows.popover, borderRadius: shape.cardRadius } },
  },
  MuiMenu: {
    styleOverrides: { paper: { boxShadow: shadows.popover, borderRadius: shape.cardRadius } },
  },
  MuiDialog: {
    styleOverrides: { paper: { borderRadius: shape.cardRadius } },
  },
  MuiAppBar: {
    defaultProps: { elevation: 0, color: 'inherit' },
    styleOverrides: {
      root: ({ theme }) => ({
        boxShadow: shadows.header,
        backgroundColor: (theme.vars ?? theme).palette.background.paper,
        ...theme.applyStyles('dark', { boxShadow: `0 1px 0 ${tokens.dark.divider}` }),
      }),
    },
  },

  // ── Form ─────────────────────────────────────────────────────
  MuiTextField: {
    defaultProps: { variant: 'outlined', fullWidth: true },
  },
  MuiOutlinedInput: {
    styleOverrides: {
      root: ({ theme }) => ({
        borderRadius: shape.borderRadius,
        '& .MuiOutlinedInput-notchedOutline': { borderColor: tokens.light.inputBorder },
        '&:hover:not(.Mui-focused):not(.Mui-error) .MuiOutlinedInput-notchedOutline': { borderColor: tokens.light.inputBorderHover },
        ...theme.applyStyles('dark', {
          '& .MuiOutlinedInput-notchedOutline': { borderColor: tokens.dark.inputBorder },
          '&:hover:not(.Mui-focused):not(.Mui-error) .MuiOutlinedInput-notchedOutline': { borderColor: tokens.dark.inputBorderHover },
        }),
      }),
    },
  },
  MuiInputLabel: {
    styleOverrides: { root: ({ theme }) => ({ color: (theme.vars ?? theme).palette.text.secondary }) },
  },
  MuiCheckbox: {
    defaultProps: { size: 'small' },
  },

  // ── Altri ────────────────────────────────────────────────────
  MuiChip: {
    styleOverrides: {
      root: { fontWeight: 500, borderRadius: 16 },
      sizeSmall: { fontSize: '0.75rem', fontWeight: 600 },
    },
  },
  MuiAvatar: {
    styleOverrides: {
      colorDefault: ({ theme }) => ({
        fontWeight: 600,
        fontSize: '0.875rem',
        color: tokens.gray[700],
        backgroundColor: tokens.gray[200],
        ...theme.applyStyles('dark', { color: tokens.gray[100], backgroundColor: tokens.gray[700] }),
      }),
      root: { fontWeight: 600, fontSize: '0.875rem' },
    },
  },
  MuiBadge: {
    styleOverrides: { badge: { fontWeight: 500 } },
  },
  MuiTooltip: {
    defaultProps: { arrow: true },
    styleOverrides: { tooltip: { borderRadius: 6, fontSize: '0.75rem' } },
  },
  MuiDivider: {
    styleOverrides: { root: ({ theme }) => ({ borderColor: (theme.vars ?? theme).palette.divider }) },
  },
  MuiTableCell: {
    styleOverrides: {
      head: ({ theme }) => ({ fontWeight: 600, color: (theme.vars ?? theme).palette.text.secondary }),
      root: ({ theme }) => ({ borderColor: (theme.vars ?? theme).palette.divider }),
    },
  },
};
