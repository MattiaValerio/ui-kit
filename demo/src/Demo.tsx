import { createContext, useContext, type ReactNode } from 'react';
import { Box, Card, CardContent, Grid, Typography, PageHeader } from '@mattiavalerio/ui-kit';

/** Intestazione di una pagina della demo */
export function Section({ title, description, children }: { title: string; description?: string; children: ReactNode }) {
  return (
    <>
      <PageHeader title={title} subtitle={description} />
      <Grid container spacing={3}>{children}</Grid>
    </>
  );
}

/** Riquadro che mostra un componente con il suo nome */
export function Demo({ title, children, full = false }: { title: string; children: ReactNode; full?: boolean }) {
  return (
    <Grid size={{ xs: 12, lg: full ? 12 : 6 }}>
      <Card sx={{ height: '100%' }}>
        <CardContent>
          <Typography variant="overline" color="text.secondary" sx={{ fontWeight: 600, letterSpacing: '0.08em' }}>
            {title}
          </Typography>
          <Box sx={{ mt: 2 }}>{children}</Box>
        </CardContent>
      </Card>
    </Grid>
  );
}

/** true dentro l'anteprima del Theme Builder: lì si mostrano solo i componenti, senza codice */
export const PreviewContext = createContext(false);
export const useIsPreview = () => useContext(PreviewContext);
