import type { Theme } from '@mui/material/styles';
import { shadowPresets, type ThemeConfig } from './config';
import { tokens } from './tokens';

type Styles = Record<string, unknown>;
type Fn = (args: { theme: Theme }) => Styles;
const v = (theme: Theme) => theme.vars ?? theme;

/**
 * Stili dei componenti MUI X (DataGrid, Date & Time Pickers, Scheduler).
 * Sono nel tema base: se un progetto non installa MUI X restano semplicemente inutilizzati.
 */
export function buildXComponents(cfg: ThemeConfig): Record<string, { styleOverrides?: Record<string, Styles | Fn>; defaultProps?: Styles }> {
  const shadows = shadowPresets[cfg.shadowStyle];
  const inputRadius = cfg.borderRadius >= 999 ? 999 : cfg.borderRadius;

  return {
    // ── DataGrid ────────────────────────────────────────────────
    MuiDataGrid: {
      styleOverrides: {
        root: ({ theme }) => ({
          borderRadius: cfg.cardRadius,
          borderColor: v(theme).palette.divider,
          backgroundColor: v(theme).palette.background.paper,
          '--DataGrid-rowBorderColor': v(theme).palette.divider,
          '& .MuiDataGrid-columnHeader:focus, & .MuiDataGrid-columnHeader:focus-within, & .MuiDataGrid-cell:focus, & .MuiDataGrid-cell:focus-within': {
            outline: 'none',
          },
        }),
        columnHeaderTitle: { fontWeight: 600 },
        columnHeaders: ({ theme }) => ({ color: v(theme).palette.text.secondary }),
        footerContainer: ({ theme }) => ({ borderColor: v(theme).palette.divider }),
        toolbar: ({ theme }) => ({ borderColor: v(theme).palette.divider }),
      },
    },

    // ── Date & Time Pickers ─────────────────────────────────────
    MuiPickersOutlinedInput: {
      styleOverrides: {
        // Stessi bordi e raggio dei TextField standard
        root: ({ theme }) => ({
          borderRadius: inputRadius,
          '&:hover:not(.Mui-focused):not(.Mui-disabled):not(.Mui-error) .MuiPickersOutlinedInput-notchedOutline': {
            borderColor: tokens.light.inputBorderHover,
            ...theme.applyStyles('dark', { borderColor: tokens.dark.inputBorderHover }),
          },
        }),
        notchedOutline: ({ theme }) => ({
          borderColor: tokens.light.inputBorder,
          ...theme.applyStyles('dark', { borderColor: tokens.dark.inputBorder }),
        }),
      },
    },
    MuiPickersPopper: {
      styleOverrides: {
        paper: ({ theme }) => ({
          borderRadius: cfg.cardRadius,
          boxShadow: shadows.popover,
          ...theme.applyStyles('dark', { border: `1px solid ${v(theme).palette.divider}`, boxShadow: 'none' }),
        }),
      },
    },
    MuiPickersLayout: {
      styleOverrides: { root: { borderRadius: cfg.cardRadius } },
    },
    MuiPickersDay: {
      styleOverrides: { root: { fontWeight: 500 } },
    },
    MuiPickersCalendarHeader: {
      styleOverrides: { label: { fontWeight: 600, textTransform: 'capitalize' } },
    },
    // ── Grafici ─────────────────────────────────────────────────
    // Colori delle serie: impostati in createAppTheme (variabili CSS della palette "chart")
    MuiBarChart: { defaultProps: { borderRadius: 4 } },
    MuiChartsSvgLayer: {
      styleOverrides: {
        root: ({ theme }) => ({
          // Aree trasparenti: le linee restano leggibili sopra
          '& .MuiLineChart-area': { fillOpacity: 0.16 },
          // 2px di stacco tra segmenti impilati e barre vicine (colore dello sfondo)
          '& .MuiBarChart-element': { stroke: v(theme).palette.background.paper, strokeWidth: 1 },
        }),
      },
    },
    MuiChartsGrid: {
      styleOverrides: {
        line: ({ theme }) => ({ stroke: v(theme).palette.divider, strokeDasharray: '4 4' }),
      },
    },
    MuiChartsXAxis: {
      defaultProps: { disableTicks: true },
      styleOverrides: {
        root: ({ theme }) => ({
          '& .MuiChartsAxis-line': { stroke: v(theme).palette.divider },
          '& .MuiChartsAxis-tickLabel': { fill: v(theme).palette.text.secondary },
        }),
      },
    },
    MuiChartsYAxis: {
      defaultProps: { disableLine: true, disableTicks: true },
      styleOverrides: {
        root: ({ theme }) => ({ '& .MuiChartsAxis-tickLabel': { fill: v(theme).palette.text.secondary } }),
      },
    },
    MuiChartsTooltip: {
      styleOverrides: {
        paper: ({ theme }) => ({
          borderRadius: Math.min(cfg.cardRadius, 12),
          boxShadow: shadows.popover,
          border: `1px solid ${v(theme).palette.divider}`,
          ...theme.applyStyles('dark', { boxShadow: 'none' }),
        }),
      },
    },
    MuiChartsLegend: {
      styleOverrides: { root: ({ theme }) => ({ color: v(theme).palette.text.secondary, ...theme.typography.body2 }) },
    },

    // ── Scheduler (Event Calendar) ──────────────────────────────
    MuiEventCalendar: {
      styleOverrides: {
        root: ({ theme }) => ({
          fontFamily: theme.typography.fontFamily,
          '--EventCalendar-radius': `${cfg.cardRadius}px`,
        }),
      },
    },
  };
}
