import type { ReactNode } from 'react';
import Box from '@mui/material/Box';
import Card, { type CardProps } from '@mui/material/Card';
import Divider from '@mui/material/Divider';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

export interface SectionCardProps extends Omit<CardProps, 'title'> {
  title: ReactNode;
  subtitle?: ReactNode;
  /** Azioni nell'intestazione (bottoni, menu) */
  action?: ReactNode;
  /** Riga inferiore separata (es. bottoni Salva/Annulla) */
  footer?: ReactNode;
  /** Separatore sotto l'intestazione */
  divider?: boolean;
  children?: ReactNode;
}

/** Card con intestazione, contenuto e footer: il blocco base di form e pagine admin. */
export function SectionCard({ title, subtitle, action, footer, divider = false, children, ...props }: SectionCardProps) {
  return (
    <Card {...props}>
      <Stack direction="row" spacing={2} sx={{ px: 3, pt: 2.5, pb: divider ? 2.5 : 0, alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <Typography variant="h6">{title}</Typography>
          {subtitle && <Typography variant="body2" color="text.secondary" sx={{ mt: 0.25 }}>{subtitle}</Typography>}
        </div>
        {action}
      </Stack>
      {divider && <Divider />}
      {children && <Box sx={{ p: 3 }}>{children}</Box>}
      {footer && (
        <>
          <Divider />
          <Stack direction="row" spacing={1} sx={{ px: 3, py: 2, justifyContent: 'flex-end' }}>{footer}</Stack>
        </>
      )}
    </Card>
  );
}
