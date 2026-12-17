import { createRoot } from 'react-dom/client';
import '@fontsource-variable/geist';
// In un progetto reale: from '@tuo-scope/ui'
import {
  UIProvider, PageHeader, ColorModeToggle,
  AppBar, Toolbar, Typography, Container, Grid, Card, CardContent, Box,
  Button, TextField, Chip, Stack, Alert, Badge, IconButton, InputBase, Divider,
  Checkbox, FormControlLabel, MenuItem, Rating, Paper,
} from '../../src';

const products = [
  { name: 'Smart Watch Black', price: 187, old: 250, off: '25% off', hue: 220 },
  { name: 'Wireless Headphones', price: 120, old: 140, off: '15% off', hue: 340 },
  { name: 'Running Sneakers', price: 89, old: 0, off: '', hue: 150 },
  { name: 'Leather Backpack', price: 210, old: 260, off: '20% off', hue: 30 },
];

const CartIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
    <path d="M6 6h15l-1.5 9h-12z M6 6 5 3H2 M9 20a1 1 0 1 0 0-.01 M18 20a1 1 0 1 0 0-.01" />
  </svg>
);

function ProductCard({ p }: { p: (typeof products)[number] }) {
  return (
    <Card sx={{ height: '100%' }}>
      <Box sx={{ position: 'relative', aspectRatio: '1', m: 1, borderRadius: 2, bgcolor: `hsl(${p.hue} 40% 94%)` }}>
        {p.off && <Chip size="small" label={p.off} color="error" sx={{ position: 'absolute', top: 10, left: 10 }} />}
      </Box>
      <CardContent sx={{ pt: 1.5 }}>
        <Typography variant="subtitle2">{p.name}</Typography>
        <Rating size="small" value={4} readOnly sx={{ my: 0.5 }} />
        <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
          <Typography variant="subtitle1" color="error" sx={{ fontWeight: 600 }}>${p.price.toFixed(2)}</Typography>
          {p.old > 0 && <Typography variant="body2" color="text.disabled" sx={{ textDecoration: 'line-through' }}>${p.old.toFixed(2)}</Typography>}
        </Stack>
      </CardContent>
    </Card>
  );
}

function App() {
  return (
    <>
      <Box sx={{ bgcolor: 'grey.800', color: '#fff', py: 1 }}>
        <Container sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
          <Chip size="small" label="HOT" sx={{ bgcolor: 'grey.900', color: '#fff' }} />
          <Typography variant="body2">Spedizione gratuita sopra i 50€</Typography>
        </Container>
      </Box>
      <AppBar position="sticky">
        <Container>
          <Toolbar disableGutters sx={{ gap: 3, minHeight: 72 }}>
            <Typography variant="h5" sx={{ fontWeight: 800 }}>shop.</Typography>
            <Paper elevation={0} sx={{ flex: 1, display: 'flex', alignItems: 'center', px: 2, height: 42, bgcolor: 'grey.A200', borderRadius: 1, '[data-mui-color-scheme=dark] &, .dark &': { bgcolor: 'action.hover' } }}>
              <InputBase placeholder="Cerca prodotti…" sx={{ flex: 1 }} />
            </Paper>
            <ColorModeToggle />
            <IconButton aria-label="Carrello"><Badge badgeContent={3} color="primary"><CartIcon /></Badge></IconButton>
          </Toolbar>
        </Container>
      </AppBar>

      <Container sx={{ py: 5 }}>
        <PageHeader
          title="Flash Deals"
          subtitle="Componenti standard Material UI con il tema della libreria"
          actions={<><Button variant="outlined">Vedi tutti</Button><Button variant="contained">Shop now</Button></>}
        />
        <Grid container spacing={3}>
          {products.map((p) => <Grid key={p.name} size={{ xs: 12, sm: 6, md: 3 }}><ProductCard p={p} /></Grid>)}
        </Grid>

        <Grid container spacing={3} sx={{ mt: 2 }}>
          <Grid size={{ xs: 12, md: 8 }}>
            <Card>
              <CardContent>
                <Typography variant="h6" sx={{ mb: 2.5 }}>Indirizzo di spedizione</Typography>
                <Grid container spacing={2}>
                  <Grid size={{ xs: 12, sm: 6 }}><TextField label="Nome completo" /></Grid>
                  <Grid size={{ xs: 12, sm: 6 }}><TextField label="Telefono" /></Grid>
                  <Grid size={{ xs: 12, sm: 6 }}><TextField label="Email" type="email" /></Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <TextField select label="Paese" defaultValue="it">
                      <MenuItem value="it">Italia</MenuItem><MenuItem value="ch">Svizzera</MenuItem>
                    </TextField>
                  </Grid>
                </Grid>
                <FormControlLabel sx={{ mt: 1.5 }} control={<Checkbox />} label="Uguale all'indirizzo di fatturazione" />
              </CardContent>
            </Card>
          </Grid>
          <Grid size={{ xs: 12, md: 4 }}>
            <Card>
              <CardContent>
                <Stack spacing={1}>
                  {[['Subtotale', '€460,00'], ['Spedizione', '-'], ['Sconto', '-']].map(([k, v]) => (
                    <Stack key={k} direction="row" sx={{ justifyContent: 'space-between' }}>
                      <Typography color="text.secondary">{k}</Typography><Typography sx={{ fontWeight: 600 }}>{v}</Typography>
                    </Stack>
                  ))}
                </Stack>
                <Divider sx={{ my: 2 }} />
                <Typography variant="h4" sx={{ mb: 2 }}>€460,00</Typography>
                <Stack direction="row" spacing={1}>
                  <TextField label="Codice sconto" size="small" />
                  <Button variant="outlined">Applica</Button>
                </Stack>
                <Button variant="contained" size="large" fullWidth sx={{ mt: 2 }}>Procedi al pagamento</Button>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap', mt: 4 }}>
          <Button variant="contained">Primary</Button>
          <Button variant="contained" color="secondary">Secondary</Button>
          <Button variant="contained" color="info">Info</Button>
          <Button variant="soft">Soft</Button>
          <Button variant="soft" color="error">Soft error</Button>
          <Button variant="outlined" color="neutral">Neutral</Button>
          <Chip label="Primary" color="primary" />
          <Chip label="Outlined" variant="outlined" />
        </Stack>
        <Alert severity="success" sx={{ mt: 2 }}>Ordine confermato.</Alert>
      </Container>
    </>
  );
}

createRoot(document.getElementById('root')!).render(
  <UIProvider defaultMode="light">
    <App />
  </UIProvider>,
);
