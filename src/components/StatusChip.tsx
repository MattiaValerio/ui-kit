import Chip, { type ChipProps } from '@mui/material/Chip';

type StatusColor = 'default' | 'primary' | 'secondary' | 'info' | 'success' | 'warning' | 'error' | 'neutral';

/** Stati comuni già mappati a un colore; si possono aggiungere/sovrascrivere con la prop `map`. */
export const defaultStatusMap: Record<string, { label: string; color: StatusColor }> = {
  pending: { label: 'In attesa', color: 'warning' },
  processing: { label: 'In lavorazione', color: 'info' },
  shipped: { label: 'Spedito', color: 'secondary' },
  delivered: { label: 'Consegnato', color: 'success' },
  cancelled: { label: 'Annullato', color: 'error' },
  refunded: { label: 'Rimborsato', color: 'neutral' },
  active: { label: 'Attivo', color: 'success' },
  inactive: { label: 'Inattivo', color: 'neutral' },
  draft: { label: 'Bozza', color: 'neutral' },
  paid: { label: 'Pagato', color: 'success' },
  unpaid: { label: 'Non pagato', color: 'error' },
};

export interface StatusChipProps extends Omit<ChipProps, 'color' | 'label'> {
  status: string;
  map?: Record<string, { label: string; color: StatusColor }>;
}

/** Chip di stato: `<StatusChip status="delivered" />` → "Consegnato" in verde. */
export function StatusChip({ status, map, variant = 'outlined', size = 'small', ...props }: StatusChipProps) {
  const entry = { ...defaultStatusMap, ...map }[status] ?? { label: status, color: 'default' as const };
  return <Chip size={size} variant={variant} label={entry.label} color={entry.color} {...props} />;
}
