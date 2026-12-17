import {
  Avatar, AvatarGroup, Badge, Chip, Divider, List, ListItem, ListItemAvatar, ListItemButton, ListItemIcon, ListItemText,
  Paper, Stack, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Tooltip, Typography, Button, IconButton,
} from '@mattiavalerio/ui-kit';
import MailIcon from '@mui/icons-material/MailOutlined';
import InboxIcon from '@mui/icons-material/Inbox';
import StarIcon from '@mui/icons-material/StarBorder';
import NotificationsIcon from '@mui/icons-material/NotificationsNone';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCartOutlined';
import { Demo, Section } from '../Demo';

const orders = [
  { id: '#1042', cliente: 'Giulia Bianchi', stato: 'Consegnato', color: 'success', totale: '€ 129,90' },
  { id: '#1041', cliente: 'Marco Verdi', stato: 'In consegna', color: 'info', totale: '€ 58,00' },
  { id: '#1040', cliente: 'Sara Neri', stato: 'In attesa', color: 'warning', totale: '€ 240,50' },
  { id: '#1039', cliente: 'Luca Gialli', stato: 'Annullato', color: 'error', totale: '€ 19,99' },
] as const;

export default function DataDisplay() {
  return (
    <Section title="Visualizzazione dati" description="Avatar, badge, chip, liste, tabelle, tooltip e tipografia">
      <Demo title="Avatar">
        <Stack direction="row" spacing={2} sx={{ alignItems: 'center' }}>
          <Avatar>MR</Avatar>
          <Avatar sx={{ bgcolor: 'secondary.main' }}>GB</Avatar>
          <Avatar variant="rounded" sx={{ bgcolor: 'error.main' }}>LV</Avatar>
          <AvatarGroup max={4}>
            {['A', 'B', 'C', 'D', 'E', 'F'].map((l) => <Avatar key={l}>{l}</Avatar>)}
          </AvatarGroup>
        </Stack>
      </Demo>
      <Demo title="Badge">
        <Stack direction="row" spacing={3}>
          <IconButton aria-label="Carrello"><Badge badgeContent={3} color="primary"><ShoppingCartIcon /></Badge></IconButton>
          <IconButton aria-label="Posta"><Badge badgeContent={12} color="error"><MailIcon /></Badge></IconButton>
          <IconButton aria-label="Notifiche"><Badge variant="dot" color="info"><NotificationsIcon /></Badge></IconButton>
        </Stack>
      </Demo>
      <Demo title="Chip" full>
        <Stack spacing={1.5}>
          <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap' }}>
            {(['primary', 'secondary', 'info', 'success', 'warning', 'error', 'neutral'] as const).map((c) => <Chip key={c} label={c} color={c} />)}
          </Stack>
          <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap' }}>
            {(['primary', 'secondary', 'info', 'success', 'warning', 'error', 'neutral'] as const).map((c) => <Chip key={c} label={c} color={c} variant="outlined" />)}
          </Stack>
          <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap' }}>
            <Chip size="small" label="HOT" color="primary" />
            <Chip size="small" label="25% off" color="error" />
            <Chip label="Cliccabile" onClick={() => {}} />
            <Chip label="Eliminabile" onDelete={() => {}} />
            <Chip avatar={<Avatar>M</Avatar>} label="Con avatar" variant="outlined" />
          </Stack>
        </Stack>
      </Demo>
      <Demo title="List">
        <Paper variant="outlined">
          <List disablePadding>
            <ListItemButton selected><ListItemIcon><InboxIcon /></ListItemIcon><ListItemText primary="Posta in arrivo" secondary="3 nuovi messaggi" /></ListItemButton>
            <ListItemButton><ListItemIcon><StarIcon /></ListItemIcon><ListItemText primary="Preferiti" /></ListItemButton>
            <Divider />
            <ListItem><ListItemAvatar><Avatar>GB</Avatar></ListItemAvatar><ListItemText primary="Giulia Bianchi" secondary="Ha lasciato una recensione" /></ListItem>
          </List>
        </Paper>
      </Demo>
      <Demo title="Tooltip e Divider">
        <Stack direction="row" spacing={2} sx={{ mb: 3 }}>
          <Tooltip title="Tooltip in alto"><Button variant="outlined">Hover</Button></Tooltip>
          <Tooltip title="A destra" placement="right"><Button variant="soft">Hover</Button></Tooltip>
        </Stack>
        <Typography variant="body2">Sopra</Typography>
        <Divider sx={{ my: 1.5 }} />
        <Divider textAlign="center" sx={{ my: 1.5 }}>OPPURE</Divider>
        <Typography variant="body2">Sotto</Typography>
      </Demo>
      <Demo title="Table" full>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow><TableCell>Ordine</TableCell><TableCell>Cliente</TableCell><TableCell>Stato</TableCell><TableCell align="right">Totale</TableCell></TableRow>
            </TableHead>
            <TableBody>
              {orders.map((o) => (
                <TableRow key={o.id} hover>
                  <TableCell sx={{ fontWeight: 600 }}>{o.id}</TableCell>
                  <TableCell>{o.cliente}</TableCell>
                  <TableCell><Chip size="small" label={o.stato} color={o.color} variant="outlined" /></TableCell>
                  <TableCell align="right">{o.totale}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Demo>
    </Section>
  );
}
