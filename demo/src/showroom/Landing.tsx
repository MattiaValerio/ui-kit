import { useState } from 'react';
import {
  Accordion, AccordionDetails, AccordionSummary, AppBar, Avatar, AvatarGroup, Box, Button, Card, CardContent, Chip, Container,
  Divider, Grid, Rating, Stack, Switch, TextField, Toolbar, Typography,
} from '@mattiavalerio/ui-kit';
import ExpandIcon from '@mui/icons-material/ExpandMore';
import BoltIcon from '@mui/icons-material/BoltOutlined';
import PaletteIcon from '@mui/icons-material/PaletteOutlined';
import DevicesIcon from '@mui/icons-material/DevicesOutlined';
import ShieldIcon from '@mui/icons-material/ShieldOutlined';
import InsightsIcon from '@mui/icons-material/InsightsOutlined';
import GroupsIcon from '@mui/icons-material/GroupsOutlined';
import CheckIcon from '@mui/icons-material/Check';
import ArrowIcon from '@mui/icons-material/ArrowForward';
import PlayIcon from '@mui/icons-material/PlayCircleOutlined';
import { go } from './shop';

const features = [
  { icon: BoltIcon, title: 'Veloce da integrare', text: 'Un provider, un tema e tutti i componenti pronti in pochi minuti.' },
  { icon: PaletteIcon, title: 'Temi su misura', text: 'Colori, angoli, ombre e font si cambiano dal Theme Builder.' },
  { icon: DevicesIcon, title: 'Responsive', text: 'Ogni pagina funziona su telefono, tablet e desktop.' },
  { icon: ShieldIcon, title: 'Accessibile', text: 'Contrasti verificati, focus visibile e navigazione da tastiera.' },
  { icon: InsightsIcon, title: 'Dati e grafici', text: 'Tabelle, filtri, calendari e grafici con lo stesso stile.' },
  { icon: GroupsIcon, title: 'Per tutto il team', text: 'Un solo pacchetto condiviso da tutti i progetti.' },
];
const plans = [
  { name: 'Starter', price: 0, text: 'Per progetti personali', items: ['1 progetto', 'Componenti base', 'Tema chiaro e scuro'] },
  { name: 'Pro', price: 19, text: 'Per freelance e studi', items: ['Progetti illimitati', 'Tutti i componenti', 'Theme Builder', 'Supporto email'], featured: true },
  { name: 'Team', price: 49, text: 'Per aziende', items: ['Tutto di Pro', 'Temi condivisi', 'Ruoli e permessi', 'Supporto prioritario'] },
];
const faqs = [
  ['Posso usarlo in progetti commerciali?', 'Sì, la licenza permette l\'uso in qualsiasi progetto, anche commerciale.'],
  ['Funziona con Next.js?', 'Sì: è una libreria React, funziona con Vite, Next.js e qualsiasi bundler moderno.'],
  ['Posso cambiare i colori?', 'Certo: dal Theme Builder scegli colori, angoli e font ed esporti il file del tema.'],
  ['C\'è la modalità scura?', 'Sì, ogni componente ha la sua versione scura, nera con grigi neutri.'],
];
const testimonials = [
  { name: 'Sara Neri', role: 'Product designer', text: 'Abbiamo rifatto il gestionale in due settimane: tutto coerente, dal login ai grafici.' },
  { name: 'Luca Verdi', role: 'CTO, startup', text: 'Il Theme Builder ci ha fatto risparmiare giorni di discussioni sui colori.' },
  { name: 'Elena Costa', role: 'Sviluppatrice', text: 'Componenti puliti e tipizzati, si leggono e si estendono facilmente.' },
];

export default function Landing() {
  const [yearly, setYearly] = useState(true);
  return (
    <Box sx={{ bgcolor: 'background.paper' }}>
      <AppBar position="static" color="inherit" sx={{ bgcolor: 'background.paper', boxShadow: 'none', borderBottom: 1, borderColor: 'divider' }}>
        <Container maxWidth="lg">
          <Toolbar disableGutters sx={{ gap: 3, minHeight: 72 }}>
            <Typography variant="h5" sx={{ fontWeight: 800 }}>nova<Box component="span" sx={{ color: 'primary.main' }}>ui</Box></Typography>
            <Stack direction="row" spacing={0.5} sx={{ display: { xs: 'none', md: 'flex' } }}>
              {['Prodotto', 'Prezzi', 'Clienti', 'Risorse'].map((l) => <Button key={l} color="inherit" size="small">{l}</Button>)}
            </Stack>
            <Box sx={{ flex: 1 }} />
            <Button color="inherit" onClick={() => go('showroom-accesso')}>Accedi</Button>
            <Button variant="contained" onClick={() => go('showroom-accesso')}>Inizia gratis</Button>
          </Toolbar>
        </Container>
      </AppBar>

      {/* Hero */}
      <Box sx={(t) => ({ py: { xs: 8, md: 12 }, textAlign: 'center', backgroundImage: `radial-gradient(ellipse at 50% 0%, ${t.alpha((t.vars ?? t).palette.primary.main, 0.12)}, transparent 60%)` })}>
        <Container maxWidth="md">
          <Chip label="Novità · Grafici e calendario" color="primary" variant="outlined" sx={{ mb: 3 }} onClick={() => go('showroom-dashboard')} />
          <Typography variant="h1" sx={{ fontSize: { xs: '2.5rem', md: '3.75rem' }, mb: 2.5 }}>
            Interfacce belle,{' '}<Box component="span" sx={{ color: 'primary.main' }}>senza ricominciare</Box> ogni volta
          </Typography>
          <Typography variant="h6" color="text.secondary" sx={{ fontWeight: 400, mb: 4, maxWidth: 600, mx: 'auto' }}>
            Un'unica libreria di componenti e temi per tutti i tuoi progetti: dashboard, negozi, landing e app.
          </Typography>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} sx={{ justifyContent: 'center' }}>
            <Button variant="contained" size="large" endIcon={<ArrowIcon />} onClick={() => go('showroom-accesso')}>Crea un account</Button>
            <Button variant="outlined" size="large" startIcon={<PlayIcon />}>Guarda la demo</Button>
          </Stack>
          <Stack direction="row" spacing={1.5} sx={{ justifyContent: 'center', alignItems: 'center', mt: 4 }}>
            <AvatarGroup max={5}>{['GB', 'MR', 'LV', 'SN', 'PG', 'EC'].map((i) => <Avatar key={i}>{i}</Avatar>)}</AvatarGroup>
            <Box sx={{ textAlign: 'left' }}>
              <Rating value={5} readOnly size="small" />
              <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>Scelto da oltre 2.000 sviluppatori</Typography>
            </Box>
          </Stack>
        </Container>
      </Box>

      {/* Numeri */}
      <Container maxWidth="lg">
        <Grid container spacing={2} sx={{ py: 4, borderTop: 1, borderBottom: 1, borderColor: 'divider' }}>
          {[['60+', 'componenti'], ['5', 'temi pronti'], ['100%', 'TypeScript'], ['2', 'modalità']].map(([n, l]) => (
            <Grid key={l} size={{ xs: 6, md: 3 }} sx={{ textAlign: 'center' }}>
              <Typography variant="h3" sx={{ fontWeight: 800 }}>{n}</Typography>
              <Typography color="text.secondary">{l}</Typography>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Funzionalità */}
      <Container maxWidth="lg" sx={{ py: { xs: 8, md: 10 } }}>
        <Typography variant="overline" color="primary" sx={{ display: 'block', textAlign: 'center', fontWeight: 700 }}>Funzionalità</Typography>
        <Typography variant="h3" sx={{ textAlign: 'center', mb: 6 }}>Tutto quello che serve, già pronto</Typography>
        <Grid container spacing={3}>
          {features.map(({ icon: Icon, title, text }) => (
            <Grid key={title} size={{ xs: 12, sm: 6, md: 4 }}>
              <Card sx={{ height: 1 }}>
                <CardContent>
                  <Avatar variant="rounded" color="primary" sx={{ mb: 2, width: 44, height: 44 }}><Icon /></Avatar>
                  <Typography variant="h6" sx={{ mb: 1 }}>{title}</Typography>
                  <Typography color="text.secondary">{text}</Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Prezzi */}
      <Box sx={{ bgcolor: 'background.default', py: { xs: 8, md: 10 } }}>
        <Container maxWidth="lg">
          <Typography variant="h3" sx={{ textAlign: 'center', mb: 2 }}>Prezzi semplici</Typography>
          <Stack direction="row" spacing={1} sx={{ justifyContent: 'center', alignItems: 'center', mb: 5 }}>
            <Typography color={yearly ? 'text.secondary' : 'text.primary'}>Mensile</Typography>
            <Switch checked={yearly} onChange={(e) => setYearly(e.target.checked)} />
            <Typography color={yearly ? 'text.primary' : 'text.secondary'}>Annuale</Typography>
            <Chip size="small" color="success" label="−20%" />
          </Stack>
          <Grid container spacing={3} sx={{ alignItems: 'stretch' }}>
            {plans.map((p) => (
              <Grid key={p.name} size={{ xs: 12, md: 4 }}>
                <Card sx={{ height: 1, position: 'relative', ...(p.featured && { outline: 2, outlineColor: 'primary.main' }) }}>
                  <CardContent sx={{ p: 4, display: 'flex', flexDirection: 'column', height: 1 }}>
                    {p.featured && <Chip label="Più scelto" color="primary" size="small" sx={{ position: 'absolute', top: 16, right: 16 }} />}
                    <Typography variant="h6">{p.name}</Typography>
                    <Typography variant="body2" color="text.secondary">{p.text}</Typography>
                    <Stack direction="row" sx={{ alignItems: 'baseline', my: 3 }}>
                      <Typography variant="h2" sx={{ fontWeight: 800 }}>{Math.round(p.price * (yearly ? 0.8 : 1))} €</Typography>
                      <Typography color="text.secondary" sx={{ ml: 1 }}>/ mese</Typography>
                    </Stack>
                    <Stack spacing={1.25} sx={{ mb: 4, flex: 1 }}>
                      {p.items.map((i) => (
                        <Stack key={i} direction="row" spacing={1} sx={{ alignItems: 'center' }}>
                          <CheckIcon fontSize="small" color="success" /><Typography variant="body2">{i}</Typography>
                        </Stack>
                      ))}
                    </Stack>
                    <Button variant={p.featured ? 'contained' : 'outlined'} size="large" fullWidth onClick={() => go('showroom-accesso')}>
                      {p.price === 0 ? 'Inizia gratis' : 'Prova 14 giorni'}
                    </Button>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Testimonianze */}
      <Container maxWidth="lg" sx={{ py: { xs: 8, md: 10 } }}>
        <Typography variant="h3" sx={{ textAlign: 'center', mb: 6 }}>Cosa dicono</Typography>
        <Grid container spacing={3}>
          {testimonials.map((t) => (
            <Grid key={t.name} size={{ xs: 12, md: 4 }}>
              <Card sx={{ height: 1 }}>
                <CardContent>
                  <Rating value={5} readOnly size="small" />
                  <Typography sx={{ my: 2 }}>“{t.text}”</Typography>
                  <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center' }}>
                    <Avatar>{t.name.split(' ').map((p) => p[0]).join('')}</Avatar>
                    <Box><Typography variant="subtitle2">{t.name}</Typography><Typography variant="caption" color="text.secondary">{t.role}</Typography></Box>
                  </Stack>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* FAQ */}
      <Container maxWidth="md" sx={{ pb: { xs: 8, md: 10 } }}>
        <Typography variant="h3" sx={{ textAlign: 'center', mb: 4 }}>Domande frequenti</Typography>
        {faqs.map(([q, a], i) => (
          <Accordion key={q} defaultExpanded={i === 0} disableGutters>
            <AccordionSummary expandIcon={<ExpandIcon />}><Typography sx={{ fontWeight: 600 }}>{q}</Typography></AccordionSummary>
            <AccordionDetails><Typography color="text.secondary">{a}</Typography></AccordionDetails>
          </Accordion>
        ))}
      </Container>

      {/* CTA */}
      <Container maxWidth="lg" sx={{ pb: 8 }}>
        <Box sx={{ bgcolor: 'primary.main', color: 'primary.contrastText', borderRadius: 4, p: { xs: 4, md: 6 }, textAlign: 'center' }}>
          <Typography variant="h3" sx={{ color: 'inherit', mb: 1.5 }}>Resta aggiornato</Typography>
          <Typography sx={{ opacity: 0.8, mb: 3 }}>Nuovi componenti e temi, una volta al mese. Niente spam.</Typography>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} sx={{ maxWidth: 480, mx: 'auto' }}>
            <TextField size="small" placeholder="La tua email" sx={{ bgcolor: 'background.paper', borderRadius: 1 }} />
            <Button variant="contained" sx={{ bgcolor: 'background.paper', color: 'text.primary', flexShrink: 0, '&:hover': { bgcolor: 'background.default' } }}>Iscriviti</Button>
          </Stack>
        </Box>
      </Container>

      <Divider />
      <Container maxWidth="lg">
        <Stack direction={{ xs: 'column', sm: 'row' }} sx={{ py: 3, justifyContent: 'space-between', alignItems: 'center', gap: 1 }}>
          <Typography variant="body2" color="text.secondary">© 2026 novaui · Fatto con @mattiavalerio/ui-kit</Typography>
          <Stack direction="row" spacing={2}>{['Privacy', 'Termini', 'Contatti'].map((l) => <Typography key={l} variant="body2" color="text.secondary">{l}</Typography>)}</Stack>
        </Stack>
      </Container>
    </Box>
  );
}
