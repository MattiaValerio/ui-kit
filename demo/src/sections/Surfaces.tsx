import {
  Accordion, AccordionDetails, AccordionSummary, AppBar, Box, Button, Card, CardActions, CardContent, CardHeader,
  Avatar, IconButton, Paper, Stack, Toolbar, Typography,
} from '@mattiavalerio/ui-kit';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import MenuIcon from '@mui/icons-material/Menu';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import { Demo, Section } from '../Demo';

export default function Surfaces() {
  return (
    <Section title="Superfici" description="Card, Paper, Accordion e AppBar">
      <Demo title="Card">
        <Card sx={{ maxWidth: 360 }}>
          <CardHeader avatar={<Avatar>S</Avatar>} title="Scarlett Beauty" subheader="Negozio verificato" action={<IconButton aria-label="Altro"><MoreVertIcon /></IconButton>} />
          <Box sx={{ mx: 2, height: 140, borderRadius: 2, bgcolor: 'grey.100' }} />
          <CardContent><Typography variant="body2" color="text.secondary">Cosmetici e prodotti per la cura della persona, spediti in 24 ore.</Typography></CardContent>
          <CardActions sx={{ px: 2, pb: 2 }}><Button variant="contained" size="small">Visita</Button><Button size="small">Segui</Button></CardActions>
        </Card>
      </Demo>
      <Demo title="Paper – elevation e outlined">
        <Stack direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap' }}>
          {[0, 1, 3, 8].map((e) => (
            <Paper key={e} elevation={e} sx={{ width: 100, height: 80, display: 'grid', placeItems: 'center' }}>
              <Typography variant="body2">elev. {e}</Typography>
            </Paper>
          ))}
          <Paper variant="outlined" sx={{ width: 100, height: 80, display: 'grid', placeItems: 'center' }}>
            <Typography variant="body2">outlined</Typography>
          </Paper>
        </Stack>
      </Demo>
      <Demo title="Accordion">
        {['Spedizione', 'Resi e rimborsi', 'Pagamenti'].map((t, i) => (
          <Accordion key={t} defaultExpanded={i === 0} disableGutters>
            <AccordionSummary expandIcon={<ExpandMoreIcon />}><Typography variant="subtitle2">{t}</Typography></AccordionSummary>
            <AccordionDetails><Typography variant="body2" color="text.secondary">Testo di esempio per la sezione “{t}”.</Typography></AccordionDetails>
          </Accordion>
        ))}
      </Demo>
      <Demo title="AppBar">
        <Stack spacing={2}>
          <AppBar position="static">
            <Toolbar>
              <IconButton edge="start" aria-label="Menu" sx={{ mr: 1 }}><MenuIcon /></IconButton>
              <Typography variant="h6" sx={{ flexGrow: 1 }}>shop.</Typography>
              <Button>Accedi</Button>
            </Toolbar>
          </AppBar>
          <AppBar position="static" color="primary">
            <Toolbar variant="dense"><Typography variant="subtitle2">AppBar color="primary"</Typography></Toolbar>
          </AppBar>
        </Stack>
      </Demo>
    </Section>
  );
}
