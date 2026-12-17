import { useState } from 'react';
import {
  BottomNavigation, BottomNavigationAction, Breadcrumbs, Button, Drawer, Link, List, ListItemButton, ListItemText,
  Menu, MenuItem, Pagination, Paper, SpeedDial, SpeedDialAction, SpeedDialIcon, Stack, Step, StepLabel, Stepper,
  Tab, Tabs, Typography, Box,
} from '@mattiavalerio/ui-kit';
import HomeIcon from '@mui/icons-material/HomeOutlined';
import FavoriteIcon from '@mui/icons-material/FavoriteBorder';
import PersonIcon from '@mui/icons-material/PersonOutlined';
import ShareIcon from '@mui/icons-material/Share';
import EditIcon from '@mui/icons-material/Edit';
import { Demo, Section } from '../Demo';

export default function Navigation() {
  const [tab, setTab] = useState(0);
  const [bottom, setBottom] = useState(0);
  const [anchor, setAnchor] = useState<null | HTMLElement>(null);
  const [drawer, setDrawer] = useState(false);
  return (
    <Section title="Navigazione" description="Tabs, breadcrumbs, stepper, menu, paginazione e drawer">
      <Demo title="Tabs">
        <Tabs value={tab} onChange={(_, v) => setTab(v)}>
          <Tab label="Descrizione" /><Tab label="Recensioni (12)" /><Tab label="Spedizione" />
        </Tabs>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>Contenuto della scheda {tab + 1}.</Typography>
      </Demo>
      <Demo title="Breadcrumbs e Link">
        <Breadcrumbs>
          <Link href="#" underline="hover" color="inherit">Home</Link>
          <Link href="#" underline="hover" color="inherit">Moda</Link>
          <Typography color="text.primary">Sneakers</Typography>
        </Breadcrumbs>
        <Stack direction="row" spacing={2} sx={{ mt: 2 }}>
          <Link href="#">Link primary</Link>
          <Link href="#" color="secondary">Link secondary</Link>
          <Link href="#" underline="none" color="error">Senza sottolineatura</Link>
        </Stack>
      </Demo>
      <Demo title="Stepper" full>
        <Stepper activeStep={1} alternativeLabel>
          {['Carrello', 'Dettagli', 'Pagamento', 'Riepilogo'].map((s) => <Step key={s}><StepLabel>{s}</StepLabel></Step>)}
        </Stepper>
      </Demo>
      <Demo title="Menu e Drawer">
        <Stack direction="row" spacing={1}>
          <Button variant="outlined" onClick={(e) => setAnchor(e.currentTarget)}>Apri menu</Button>
          <Button variant="soft" onClick={() => setDrawer(true)}>Apri drawer</Button>
        </Stack>
        <Menu anchorEl={anchor} open={!!anchor} onClose={() => setAnchor(null)}>
          {['Profilo', 'Ordini', 'Esci'].map((m) => <MenuItem key={m} onClick={() => setAnchor(null)}>{m}</MenuItem>)}
        </Menu>
        <Drawer open={drawer} onClose={() => setDrawer(false)}>
          <Box sx={{ width: 260, p: 2 }}>
            <Typography variant="h6" sx={{ mb: 1 }}>Categorie</Typography>
            <List>{['Elettronica', 'Moda', 'Casa', 'Sport'].map((c) => <ListItemButton key={c} onClick={() => setDrawer(false)}><ListItemText primary={c} /></ListItemButton>)}</List>
          </Box>
        </Drawer>
      </Demo>
      <Demo title="Pagination">
        <Stack spacing={2}>
          <Pagination count={10} defaultPage={3} />
          <Pagination count={10} variant="outlined" shape="rounded" color="primary" />
        </Stack>
      </Demo>
      <Demo title="BottomNavigation">
        <Paper variant="outlined">
          <BottomNavigation showLabels value={bottom} onChange={(_, v) => setBottom(v)}>
            <BottomNavigationAction label="Home" icon={<HomeIcon />} />
            <BottomNavigationAction label="Preferiti" icon={<FavoriteIcon />} />
            <BottomNavigationAction label="Profilo" icon={<PersonIcon />} />
          </BottomNavigation>
        </Paper>
      </Demo>
      <Demo title="SpeedDial">
        <Box sx={{ position: 'relative', height: 200 }}>
          <SpeedDial ariaLabel="Azioni" icon={<SpeedDialIcon />} sx={{ position: 'absolute', bottom: 0, right: 0 }}>
            <SpeedDialAction icon={<ShareIcon />} slotProps={{ tooltip: { title: 'Condividi' } }} />
            <SpeedDialAction icon={<EditIcon />} slotProps={{ tooltip: { title: 'Modifica' } }} />
          </SpeedDial>
        </Box>
      </Demo>
    </Section>
  );
}
