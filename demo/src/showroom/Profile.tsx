import { useState } from 'react';
import {
  Alert, Avatar, Box, Button, Card, CardContent, Chip, ConfirmDialog, Container, Divider, Grid, LinearProgress, List, ListItem,
  ListItemAvatar, ListItemText, MenuItem, SectionCard, Snackbar, Stack, StatusChip, Switch, Tab, Tabs, TextField, Typography,
} from '@mattiavalerio/ui-kit';
import EditIcon from '@mui/icons-material/EditOutlined';
import PlaceIcon from '@mui/icons-material/PlaceOutlined';
import MailIcon from '@mui/icons-material/MailOutlined';
import CalendarIcon from '@mui/icons-material/CalendarMonthOutlined';
import StarIcon from '@mui/icons-material/StarBorder';
import CartIcon from '@mui/icons-material/ShoppingCartOutlined';
import ReviewIcon from '@mui/icons-material/RateReviewOutlined';
import HeartIcon from '@mui/icons-material/FavoriteBorder';
import { euro, products, ProductImage } from './shop';

const orders = [
  { id: '#10482', date: '12 dic 2026', items: [0, 2], total: 365, status: 'delivered' },
  { id: '#10391', date: '28 nov 2026', items: [5], total: 59, status: 'shipped' },
  { id: '#10277', date: '03 nov 2026', items: [7, 8], total: 188, status: 'delivered' },
  { id: '#10102', date: '15 ott 2026', items: [3], total: 210, status: 'refunded' },
];
const activity = [
  { icon: CartIcon, text: 'Ha ordinato Smart Watch Black e Sneakers da corsa', time: '5 giorni fa' },
  { icon: ReviewIcon, text: 'Ha recensito Lampada da tavolo ★★★★☆', time: '2 settimane fa' },
  { icon: HeartIcon, text: 'Ha aggiunto Cuffie wireless ai preferiti', time: '3 settimane fa' },
  { icon: StarIcon, text: 'È diventata cliente Gold', time: '1 mese fa' },
];

export default function Profile() {
  const [tab, setTab] = useState(0);
  const [confirm, setConfirm] = useState(false);
  const [saved, setSaved] = useState(false);
  const [prefs, setPrefs] = useState({ news: true, orders: true, sms: false, twofa: true });

  return (
    <Box sx={{ bgcolor: 'background.default', pb: 8 }}>
      {/* Copertina */}
      <Box sx={(t) => ({ height: 180, background: `linear-gradient(120deg, ${(t.vars ?? t).palette.primary.main}, ${(t.vars ?? t).palette.secondary.main})` })} />
      <Container maxWidth="lg">
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={3} sx={{ alignItems: { sm: 'flex-end' }, mt: -6, mb: 3 }}>
          <Avatar color="secondary" sx={{ width: 120, height: 120, fontSize: 40, border: 4, borderColor: 'background.default' }}>GB</Avatar>
          <Box sx={{ flex: 1, pb: 1 }}>
            <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
              <Typography variant="h4">Giulia Bianchi</Typography>
              <Chip size="small" color="warning" label="Gold" />
            </Stack>
            <Stack direction="row" spacing={2.5} sx={{ color: 'text.secondary', mt: 0.5, flexWrap: 'wrap' }}>
              {[[PlaceIcon, 'Milano'], [MailIcon, 'giulia@esempio.it'], [CalendarIcon, 'Cliente dal 2023']].map(([Icon, t]) => {
                const I = Icon as typeof PlaceIcon;
                return <Stack key={t as string} direction="row" spacing={0.5} sx={{ alignItems: 'center' }}><I fontSize="small" /><Typography variant="body2">{t as string}</Typography></Stack>;
              })}
            </Stack>
          </Box>
          <Button variant="outlined" startIcon={<EditIcon />} onClick={() => setTab(2)}>Modifica profilo</Button>
        </Stack>

        <Tabs value={tab} onChange={(_, v) => setTab(v)} sx={{ mb: 3, borderBottom: 1, borderColor: 'divider' }}>
          <Tab label="Panoramica" /><Tab label="Ordini" /><Tab label="Impostazioni" />
        </Tabs>

        {tab === 0 && (
          <Grid container spacing={3}>
            <Grid size={{ xs: 12, md: 4 }}>
              <Stack spacing={3}>
                <Card>
                  <CardContent>
                    <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2 }}>Statistiche</Typography>
                    <Grid container spacing={2}>
                      {[['24', 'Ordini'], [euro(2480), 'Spesi'], ['12', 'Recensioni'], ['8', 'Preferiti']].map(([v, l]) => (
                        <Grid key={l} size={6}><Typography variant="h5" sx={{ fontWeight: 700 }}>{v}</Typography><Typography variant="body2" color="text.secondary">{l}</Typography></Grid>
                      ))}
                    </Grid>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent>
                    <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>Livello Platinum</Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 1.5 }}>Ancora {euro(520)} di acquisti</Typography>
                    <LinearProgress variant="determinate" value={82} />
                  </CardContent>
                </Card>
              </Stack>
            </Grid>
            <Grid size={{ xs: 12, md: 8 }}>
              <SectionCard title="Attività recente" divider>
                <List disablePadding>
                  {activity.map(({ icon: Icon, text, time }) => (
                    <ListItem key={text} disableGutters>
                      <ListItemAvatar><Avatar color="primary" sx={{ width: 36, height: 36 }}><Icon fontSize="small" /></Avatar></ListItemAvatar>
                      <ListItemText primary={text} secondary={time} />
                    </ListItem>
                  ))}
                </List>
              </SectionCard>
            </Grid>
          </Grid>
        )}

        {tab === 1 && (
          <Stack spacing={2}>
            {orders.map((o) => (
              <Card key={o.id}>
                <CardContent>
                  <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ alignItems: { sm: 'center' } }}>
                    <Stack direction="row" spacing={1}>
                      {o.items.map((i) => <Box key={i} sx={{ width: 56, height: 56, borderRadius: 1.5, overflow: 'hidden' }}><ProductImage product={products[i]} size={26} /></Box>)}
                    </Stack>
                    <Box sx={{ flex: 1 }}>
                      <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>Ordine {o.id}</Typography>
                      <Typography variant="body2" color="text.secondary">{o.date} · {o.items.map((i) => products[i].name).join(', ')}</Typography>
                    </Box>
                    <StatusChip status={o.status} />
                    <Typography sx={{ fontWeight: 700, minWidth: 90, textAlign: 'right' }}>{euro(o.total)}</Typography>
                    <Button variant="outlined" size="small">Dettagli</Button>
                  </Stack>
                </CardContent>
              </Card>
            ))}
          </Stack>
        )}

        {tab === 2 && (
          <Grid container spacing={3}>
            <Grid size={{ xs: 12, md: 7 }}>
              <SectionCard title="Dati personali" subtitle="Visibili solo a te" divider
                footer={<Stack direction="row" spacing={1.5} sx={{ justifyContent: 'flex-end' }}><Button>Annulla</Button><Button variant="contained" onClick={() => setSaved(true)}>Salva modifiche</Button></Stack>}>
                <Grid container spacing={2}>
                  <Grid size={{ xs: 12, sm: 6 }}><TextField label="Nome" defaultValue="Giulia" /></Grid>
                  <Grid size={{ xs: 12, sm: 6 }}><TextField label="Cognome" defaultValue="Bianchi" /></Grid>
                  <Grid size={12}><TextField label="Email" defaultValue="giulia@esempio.it" /></Grid>
                  <Grid size={{ xs: 12, sm: 6 }}><TextField label="Telefono" defaultValue="+39 333 123 4567" /></Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <TextField select label="Lingua" defaultValue="it"><MenuItem value="it">Italiano</MenuItem><MenuItem value="en">English</MenuItem></TextField>
                  </Grid>
                  <Grid size={12}><TextField label="Bio" multiline minRows={3} defaultValue="Appassionata di design e corsa." /></Grid>
                </Grid>
              </SectionCard>
            </Grid>
            <Grid size={{ xs: 12, md: 5 }}>
              <Stack spacing={3}>
                <SectionCard title="Notifiche e sicurezza" divider>
                  {([['news', 'Newsletter e offerte'], ['orders', 'Aggiornamenti ordini'], ['sms', 'Notifiche via SMS'], ['twofa', 'Verifica in due passaggi']] as const).map(([k, l], i) => (
                    <Box key={k}>
                      {i > 0 && <Divider />}
                      <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'center', py: 1 }}>
                        <Typography variant="body2">{l}</Typography>
                        <Switch checked={prefs[k]} onChange={(e) => setPrefs({ ...prefs, [k]: e.target.checked })} />
                      </Stack>
                    </Box>
                  ))}
                </SectionCard>
                <Card sx={(t) => ({ borderColor: t.alpha((t.vars ?? t).palette.error.main, 0.4) })} variant="outlined">
                  <CardContent>
                    <Typography variant="subtitle1" color="error" sx={{ fontWeight: 600 }}>Elimina account</Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>Ordini e dati verranno cancellati. Non si può annullare.</Typography>
                    <Button variant="soft" color="error" onClick={() => setConfirm(true)}>Elimina account</Button>
                  </CardContent>
                </Card>
              </Stack>
            </Grid>
          </Grid>
        )}
      </Container>
      <ConfirmDialog open={confirm} destructive title="Eliminare l'account?" message="Tutti i dati di Giulia Bianchi verranno cancellati definitivamente."
        confirmLabel="Elimina" onCancel={() => setConfirm(false)} onConfirm={() => new Promise<void>((r) => setTimeout(() => { setConfirm(false); r(); }, 800))} />
      <Snackbar open={saved} autoHideDuration={2500} onClose={() => setSaved(false)}><Alert severity="success" variant="filled">Modifiche salvate</Alert></Snackbar>
    </Box>
  );
}
