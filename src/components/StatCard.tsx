import Box from '@mui/material/Box';
import type { ReactNode } from 'react';
import Avatar from '@mui/material/Avatar';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { TrendDownIcon, TrendUpIcon } from './icons';

export interface StatCardProps {
  label: ReactNode;
  value: ReactNode;
  /** Variazione percentuale (es. 12.5 o -3): positiva verde, negativa rossa */
  change?: number;
  /** Testo dopo la variazione (es. "vs mese scorso") */
  changeLabel?: string;
  icon?: ReactNode;
  color?: 'primary' | 'secondary' | 'info' | 'success' | 'warning' | 'error' | 'neutral';
  /** Contenuto in fondo alla card, es. una SparkLineChart da '@mattiavalerio/ui-kit/charts' */
  chart?: ReactNode;
}

/** Card KPI per dashboard: etichetta, valore, variazione e icona. */
export function StatCard({ label, value, change, changeLabel, icon, color = 'primary', chart }: StatCardProps) {
  const up = (change ?? 0) >= 0;
  return (
    <Card sx={{ height: '100%' }}>
      <CardContent>
        <Stack direction="row" spacing={2} sx={{ justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <Typography variant="body2" color="text.secondary">{label}</Typography>
            <Typography variant="h4" sx={{ mt: 1, fontWeight: 700 }}>{value}</Typography>
          </div>
          {icon && (
            <Avatar variant="rounded" sx={(t) => ({ bgcolor: t.alpha((t.vars ?? t).palette[color].main, 0.1), color: `${color}.main`, width: 44, height: 44 })}>
              {icon}
            </Avatar>
          )}
        </Stack>
        {change != null && (
          <Stack direction="row" spacing={0.5} sx={{ mt: 1.5, alignItems: 'center' }}>
            {up ? <TrendUpIcon sx={{ fontSize: 18 }} color="success" /> : <TrendDownIcon sx={{ fontSize: 18 }} color="error" />}
            <Typography variant="body2" color={up ? 'success.main' : 'error.main'} sx={{ fontWeight: 600 }}>
              {up ? '+' : ''}{change}%
            </Typography>
            {changeLabel && <Typography variant="body2" color="text.secondary">{changeLabel}</Typography>}
          </Stack>
        )}
        {chart && <Box sx={{ mt: 2, mx: -1, height: 56 }}>{chart}</Box>}
      </CardContent>
    </Card>
  );
}
