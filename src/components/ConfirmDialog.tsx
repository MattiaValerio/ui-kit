import { useState, type ReactNode } from 'react';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';

export interface ConfirmDialogProps {
  open: boolean;
  title: ReactNode;
  message?: ReactNode;
  confirmLabel?: string;
  cancelLabel?: string;
  /** Bottone di conferma rosso (eliminazioni) */
  destructive?: boolean;
  /** Può restituire una Promise: il bottone mostra il caricamento finché non è risolta */
  onConfirm: () => void | Promise<void>;
  onCancel: () => void;
}

/** Dialog di conferma pronto all'uso. */
export function ConfirmDialog({
  open, title, message, confirmLabel = 'Conferma', cancelLabel = 'Annulla', destructive, onConfirm, onCancel,
}: ConfirmDialogProps) {
  const [loading, setLoading] = useState(false);
  const confirm = async () => {
    setLoading(true);
    try { await onConfirm(); } finally { setLoading(false); }
  };
  return (
    <Dialog open={open} onClose={loading ? undefined : onCancel} maxWidth="xs" fullWidth>
      <DialogTitle>{title}</DialogTitle>
      {message && <DialogContent><DialogContentText>{message}</DialogContentText></DialogContent>}
      <DialogActions sx={{ px: 3, pb: 2.5 }}>
        <Button onClick={onCancel} disabled={loading} color="neutral">{cancelLabel}</Button>
        <Button variant="contained" color={destructive ? 'error' : 'primary'} onClick={confirm} loading={loading}>{confirmLabel}</Button>
      </DialogActions>
    </Dialog>
  );
}
