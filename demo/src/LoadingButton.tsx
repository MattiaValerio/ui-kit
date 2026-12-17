import { useState } from 'react';
import { Button, CircularProgress } from '@mattiavalerio/ui-kit';

/** Bottone con stato di caricamento (usa la prop `loading` di MUI) */
export function LoadingButton() {
  const [loading, setLoading] = useState(false);
  return (
    <Button
      variant="outlined"
      loading={loading}
      loadingIndicator={<CircularProgress size={16} color="inherit" />}
      onClick={() => { setLoading(true); setTimeout(() => setLoading(false), 1500); }}
    >
      Clicca: loading
    </Button>
  );
}
