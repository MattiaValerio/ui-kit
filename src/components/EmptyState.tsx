import type { ReactNode } from 'react';
import Avatar from '@mui/material/Avatar';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { InboxIcon } from './icons';

export interface EmptyStateProps {
  title: ReactNode;
  description?: ReactNode;
  icon?: ReactNode;
  /** Azione principale (es. un bottone "Aggiungi prodotto") */
  action?: ReactNode;
}

/** Stato vuoto per liste, tabelle e ricerche senza risultati. */
export function EmptyState({ title, description, icon, action }: EmptyStateProps) {
  return (
    <Stack spacing={1.5} sx={{ alignItems: 'center', textAlign: 'center', py: 6, px: 2 }}>
      <Avatar sx={{ width: 64, height: 64, bgcolor: 'action.hover', color: 'text.secondary', mb: 1 }}>
        {icon ?? <InboxIcon fontSize="large" />}
      </Avatar>
      <Typography variant="h6">{title}</Typography>
      {description && <Typography color="text.secondary" sx={{ maxWidth: 380 }}>{description}</Typography>}
      {action && <div style={{ marginTop: 16 }}>{action}</div>}
    </Stack>
  );
}
