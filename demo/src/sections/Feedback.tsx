import { useState } from 'react';
import {
  Alert, AlertTitle, Backdrop, Button, CircularProgress, Dialog, DialogActions, DialogContent, DialogContentText,
  DialogTitle, LinearProgress, Skeleton, Snackbar, Stack, Box,
} from '@mattiavalerio/ui-kit';
import { Demo, Section } from '../Demo';

export default function Feedback() {
  const [dialog, setDialog] = useState(false);
  const [snack, setSnack] = useState(false);
  const [backdrop, setBackdrop] = useState(false);
  return (
    <Section title="Feedback" description="Messaggi, dialog, notifiche e indicatori di caricamento">
      <Demo title="Alert" full>
        <Stack spacing={1.5}>
          <Alert severity="success"><AlertTitle>Ordine confermato</AlertTitle>Riceverai una email con i dettagli.</Alert>
          <Alert severity="info">La spedizione è gratuita sopra i 50€.</Alert>
          <Alert severity="warning" variant="outlined">Solo 2 pezzi rimasti in magazzino.</Alert>
          <Alert severity="error" variant="filled" onClose={() => {}}>Pagamento rifiutato.</Alert>
        </Stack>
      </Demo>
      <Demo title="Dialog, Snackbar, Backdrop">
        <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap' }}>
          <Button variant="contained" onClick={() => setDialog(true)}>Apri dialog</Button>
          <Button variant="outlined" onClick={() => setSnack(true)}>Mostra snackbar</Button>
          <Button variant="soft" onClick={() => { setBackdrop(true); setTimeout(() => setBackdrop(false), 1500); }}>Backdrop</Button>
        </Stack>
        <Dialog open={dialog} onClose={() => setDialog(false)}>
          <DialogTitle>Eliminare il prodotto?</DialogTitle>
          <DialogContent><DialogContentText>L'operazione non può essere annullata.</DialogContentText></DialogContent>
          <DialogActions sx={{ px: 3, pb: 2 }}>
            <Button onClick={() => setDialog(false)}>Annulla</Button>
            <Button variant="contained" color="error" onClick={() => setDialog(false)}>Elimina</Button>
          </DialogActions>
        </Dialog>
        <Snackbar open={snack} autoHideDuration={3000} onClose={() => setSnack(false)} anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}>
          <Alert severity="success" variant="filled" onClose={() => setSnack(false)}>Aggiunto al carrello</Alert>
        </Snackbar>
        <Backdrop open={backdrop} sx={{ color: '#fff', zIndex: (t) => t.zIndex.modal + 1 }}><CircularProgress color="inherit" /></Backdrop>
      </Demo>
      <Demo title="Progress">
        <Stack spacing={2.5}>
          <Stack direction="row" spacing={3}>
            <CircularProgress />
            <CircularProgress color="secondary" />
            <CircularProgress variant="determinate" value={70} color="success" />
          </Stack>
          <LinearProgress />
          <LinearProgress variant="determinate" value={60} color="info" />
        </Stack>
      </Demo>
      <Demo title="Skeleton">
        <Stack direction="row" spacing={2}>
          <Skeleton variant="rounded" width={120} height={120} />
          <Box sx={{ flex: 1 }}>
            <Skeleton variant="text" sx={{ fontSize: '1.25rem' }} width="60%" />
            <Skeleton variant="text" />
            <Skeleton variant="text" width="80%" />
            <Skeleton variant="rounded" width={100} height={36} sx={{ mt: 1 }} />
          </Box>
        </Stack>
      </Demo>
    </Section>
  );
}
