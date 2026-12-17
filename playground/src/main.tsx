import { createRoot } from 'react-dom/client';
// In un progetto reale: from '@tuo-scope/ui'
import {
  UIProvider, PageHeader, ColorModeToggle,
  AppBar, Toolbar, Typography, Container, Grid, Card, CardContent, CardActions,
  Button, TextField, Chip, Stack, Alert, Switch, FormControlLabel,
} from '../../src';

function App() {
  return (
    <>
      <AppBar position="sticky">
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>UI Kit</Typography>
          <ColorModeToggle />
        </Toolbar>
      </AppBar>
      <Container sx={{ py: 4 }}>
        <PageHeader
          title="Playground"
          subtitle="Componenti standard Material UI con il tema personalizzato"
          actions={<><Button variant="soft">Annulla</Button><Button variant="contained">Salva</Button></>}
        />
        <Grid container spacing={3}>
          <Grid size={{ xs: 12, md: 6 }}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>Bottoni</Typography>
                <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap', mb: 2 }}>
                  <Button variant="contained">Contained</Button>
                  <Button variant="outlined">Outlined</Button>
                  <Button variant="text">Text</Button>
                  <Button variant="soft">Soft</Button>
                </Stack>
                <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap' }}>
                  <Button variant="soft" color="secondary">Secondary</Button>
                  <Button variant="soft" color="success">Success</Button>
                  <Button variant="soft" color="error">Error</Button>
                  <Button variant="contained" color="neutral">Neutral</Button>
                </Stack>
              </CardContent>
            </Card>
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>Form</Typography>
                <Stack spacing={2}>
                  <TextField label="Nome" />
                  <TextField label="Email" type="email" />
                  <FormControlLabel control={<Switch defaultChecked />} label="Notifiche" />
                </Stack>
              </CardContent>
              <CardActions sx={{ px: 2, pb: 2 }}>
                <Button variant="contained">Invia</Button>
              </CardActions>
            </Card>
          </Grid>
          <Grid size={12}>
            <Stack spacing={2}>
              <Stack direction="row" spacing={1}>
                <Chip label="Primary" color="primary" />
                <Chip label="Secondary" color="secondary" />
                <Chip label="Neutral" color="neutral" />
                <Chip label="Outlined" variant="outlined" />
              </Stack>
              <Alert severity="success">Operazione completata.</Alert>
              <Alert severity="info">Il tema segue la modalità del sistema operativo.</Alert>
            </Stack>
          </Grid>
        </Grid>
      </Container>
    </>
  );
}

createRoot(document.getElementById('root')!).render(
  <UIProvider>
    <App />
  </UIProvider>,
);
