import {
  Box, Button, Card, CardContent, Checkbox, Chip, Divider, FormControlLabel, Grid, MenuItem, PageHeader, Rating, Stack,
  Step, StepLabel, Stepper, TextField, Typography,
} from '@tuo-scope/ui';

const products = [
  { name: 'Smart Watch Black', price: 187, old: 250, off: '25% off', hue: 220 },
  { name: 'Wireless Headphones', price: 120, old: 140, off: '15% off', hue: 340 },
  { name: 'Running Sneakers', price: 89, old: 0, off: '', hue: 150 },
  { name: 'Leather Backpack', price: 210, old: 260, off: '20% off', hue: 30 },
];

function ProductCard({ p }: { p: (typeof products)[number] }) {
  return (
    <Card sx={{ height: '100%' }}>
      <Box sx={{ position: 'relative', aspectRatio: '1', m: 1, borderRadius: 2, bgcolor: `hsl(${p.hue} 40% 92%)` }}>
        {p.off && <Chip size="small" label={p.off} color="error" sx={{ position: 'absolute', top: 10, left: 10 }} />}
      </Box>
      <CardContent sx={{ pt: 1.5 }}>
        <Typography variant="subtitle2">{p.name}</Typography>
        <Rating size="small" value={4} readOnly sx={{ my: 0.5 }} />
        <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
          <Typography variant="subtitle1" color="error" sx={{ fontWeight: 600 }}>€{p.price.toFixed(2)}</Typography>
          {p.old > 0 && <Typography variant="body2" color="text.disabled" sx={{ textDecoration: 'line-through' }}>€{p.old.toFixed(2)}</Typography>}
        </Stack>
      </CardContent>
    </Card>
  );
}

export default function Example() {
  return (
    <>
      <PageHeader
        title="Esempio: negozio"
        subtitle="Una pagina reale composta solo con i componenti della libreria"
        actions={<><Button variant="outlined">Vedi tutti</Button><Button variant="contained">Shop now</Button></>}
      />
      <Grid container spacing={3}>
        {products.map((p) => <Grid key={p.name} size={{ xs: 12, sm: 6, lg: 3 }}><ProductCard p={p} /></Grid>)}
      </Grid>

      <Stepper activeStep={1} sx={{ my: 5 }}>
        {['Carrello', 'Dettagli', 'Pagamento', 'Riepilogo'].map((s) => <Step key={s}><StepLabel>{s}</StepLabel></Step>)}
      </Stepper>

      <Grid container spacing={3}>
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
    </>
  );
}
