/**
 * @mattiavalerio/ui-kit/charts: grafici (linee, barre, torta, dispersione, gauge, sparkline)
 * con i colori e lo stile della libreria. Richiede: npm install @mui/x-charts
 */
import type { ReactNode } from 'react';
import Box from '@mui/material/Box';
import Card, { type CardProps } from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { tokens } from '../theme/tokens';

export * from '@mui/x-charts';

/** Colori delle serie (in ordine fisso). Nei grafici sono già applicati dal tema. */
export const chartColors = tokens.chart;

export interface ChartCardProps extends Omit<CardProps, 'title'> {
  title: ReactNode;
  subtitle?: ReactNode;
  /** Valore principale mostrato sopra il grafico (es. "€ 48.290") */
  value?: ReactNode;
  /** Elemento accanto al valore (es. un Chip con la variazione) */
  valueAdornment?: ReactNode;
  /** Azioni in alto a destra (es. ToggleButtonGroup del periodo) */
  action?: ReactNode;
  /** Altezza dell'area del grafico in px. Default 300 */
  height?: number;
  children: ReactNode;
}

/** Card per un grafico: titolo, valore principale, azioni e area del grafico. */
export function ChartCard({ title, subtitle, value, valueAdornment, action, height = 300, children, ...props }: ChartCardProps) {
  return (
    <Card {...props}>
      <CardContent>
        <Stack direction="row" spacing={2} sx={{ alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', rowGap: 1 }}>
          <Box>
            <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>{title}</Typography>
            {subtitle && <Typography variant="body2" color="text.secondary">{subtitle}</Typography>}
          </Box>
          {action}
        </Stack>
        {value != null && (
          <Stack direction="row" spacing={1} sx={{ alignItems: 'center', mt: 1.5 }}>
            <Typography variant="h4" sx={{ fontWeight: 700 }}>{value}</Typography>
            {valueAdornment}
          </Stack>
        )}
        <Box sx={{ height, mt: 2, mx: -1 }}>{children}</Box>
      </CardContent>
    </Card>
  );
}
