import { useState } from 'react';
import {
  Alert, Box, Button, Card, CardContent, Chip, Grid, PageHeader, ProductCard, SearchField, Stack, StatCard, StatusChip,
  Switch, FormControlLabel, TextField, ThemeBuilder, Typography, Tabs, Tab,
} from '@tuo-scope/ui';
import { useBuilder } from '../App';

/** Anteprima compatta con i componenti più usati */
function Preview() {
  const [tab, setTab] = useState(0);
  return (
    <Stack spacing={3}>
      <Grid container spacing={2}>
        <Grid size={{ xs: 12, sm: 6 }}><StatCard label="Vendite" value="€ 12.480" change={8.2} changeLabel="vs mese scorso" /></Grid>
        <Grid size={{ xs: 12, sm: 6 }}><StatCard label="Ordini" value="342" change={-2.1} color="secondary" /></Grid>
      </Grid>
      <Card>
        <CardContent>
          <Tabs value={tab} onChange={(_, v) => setTab(v)} sx={{ mb: 2 }}><Tab label="Profilo" /><Tab label="Sicurezza" /></Tabs>
          <Stack spacing={2}>
            <SearchField fullWidth placeholder="Cerca prodotti…" />
            <Stack direction="row" spacing={2}><TextField label="Nome" defaultValue="Mattia" /><TextField label="Città" /></Stack>
            <FormControlLabel control={<Switch defaultChecked />} label="Ricevi notifiche" />
            <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap' }}>
              <Button variant="contained">Salva</Button>
              <Button variant="outlined">Annulla</Button>
              <Button variant="soft" color="secondary">Soft</Button>
              <Button variant="contained" color="error">Elimina</Button>
            </Stack>
          </Stack>
        </CardContent>
      </Card>
      <Grid container spacing={2}>
        <Grid size={{ xs: 6 }}>
          <ProductCard title="Smart Watch Black" price={187} originalPrice={250} rating={4.5}
            image={<Box sx={{ width: 1, height: 1, bgcolor: 'hsl(220 40% 90%)' }} />} onAddToCart={() => {}} onFavorite={() => {}} />
        </Grid>
        <Grid size={{ xs: 6 }}>
          <Stack spacing={1.5}>
            <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap' }}>
              <StatusChip status="delivered" /><StatusChip status="pending" /><StatusChip status="cancelled" />
              <Chip label="Primary" color="primary" size="small" />
            </Stack>
            <Alert severity="info">Anteprima dal vivo del tema.</Alert>
            <Typography variant="h5">Titolo h5</Typography>
            <Typography color="text.secondary">Testo body1 di esempio con il font scelto.</Typography>
          </Stack>
        </Grid>
      </Grid>
    </Stack>
  );
}

export default function ThemeBuilderPage() {
  const builder = useBuilder();
  return (
    <>
      <PageHeader
        title="Theme builder"
        subtitle="Modifica il tema dal vivo: si applica a tutta la demo e viene salvato nel browser. Esporta il codice per usarlo in un progetto."
      />
      <Grid container spacing={3}>
        <Grid size={{ xs: 12, md: 5, lg: 4 }}>
          <Card sx={{ position: { md: 'sticky' }, top: { md: 88 } }}>
            <CardContent sx={{ maxHeight: { md: 'calc(100vh - 130px)' }, overflowY: 'auto' }}>
              <ThemeBuilder {...builder.builderProps} />
            </CardContent>
          </Card>
        </Grid>
        <Grid size={{ xs: 12, md: 7, lg: 8 }}><Preview /></Grid>
      </Grid>
    </>
  );
}
