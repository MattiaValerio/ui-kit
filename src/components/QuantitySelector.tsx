import IconButton from '@mui/material/IconButton';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { AddIcon, RemoveIcon } from './icons';

export interface QuantitySelectorProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  size?: 'small' | 'medium';
  disabled?: boolean;
}

/** Selettore di quantità − n + (carrello, scheda prodotto). */
export function QuantitySelector({ value, onChange, min = 1, max = 99, size = 'medium', disabled }: QuantitySelectorProps) {
  const btn = { border: 1, borderColor: 'divider', borderRadius: 1 } as const;
  return (
    <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
      <IconButton size={size} sx={btn} aria-label="Diminuisci" disabled={disabled || value <= min} onClick={() => onChange(Math.max(min, value - 1))}>
        <RemoveIcon fontSize="small" />
      </IconButton>
      <Typography sx={{ minWidth: 28, textAlign: 'center', fontWeight: 600 }} aria-live="polite">{value}</Typography>
      <IconButton size={size} sx={btn} aria-label="Aumenta" disabled={disabled || value >= max} onClick={() => onChange(Math.min(max, value + 1))}>
        <AddIcon fontSize="small" />
      </IconButton>
    </Stack>
  );
}
