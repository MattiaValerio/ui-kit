import { useState } from 'react';
import {
  Avatar, Badge, Box, Button, Divider, Grid, IconButton, LinearProgress, List, ListItemButton, ListItemIcon, ListItemText,
  Stack, StatCard, StatusChip, Typography, SearchField, Card, CardContent,
} from '@mattiavalerio/ui-kit';
import { ChartCard, LineChart, PieChart, SparkLineChart, BarChart } from '@mattiavalerio/ui-kit/charts';
import { DataTable, type GridColDef } from '@mattiavalerio/ui-kit/data-grid';
import { DateRangePicker, type DateRange } from '@mattiavalerio/ui-kit/date-pickers';
import dayjs from 'dayjs';
import DashboardIcon from '@mui/icons-material/SpaceDashboardOutlined';
import OrdersIcon from '@mui/icons-material/ReceiptLongOutlined';
import ProductsIcon from '@mui/icons-material/Inventory2Outlined';
import CustomersIcon from '@mui/icons-material/PeopleOutlined';
import ReportIcon from '@mui/icons-material/InsertChartOutlined';
import SettingsIcon from '@mui/icons-material/SettingsOutlined';
import BellIcon from '@mui/icons-material/NotificationsNoneOutlined';
import PaymentsIcon from '@mui/icons-material/PaymentsOutlined';
import ShoppingBagIcon from '@mui/icons-material/ShoppingBagOutlined';
import DownloadIcon from '@mui/icons-material/FileDownloadOutlined';
import { euro, products, ProductImage } from './shop';

const nav = [
  { icon: DashboardIcon, label: 'Panoramica' }, { icon: OrdersIcon, label: 'Ordini', badge: 12 }, { icon: ProductsIcon, label: 'Prodotti' },
  { icon: CustomersIcon, label: 'Clienti' }, { icon: ReportIcon, label: 'Report' }, { icon: SettingsIcon, label: 'Impostazioni' },
];
const days = Array.from({ length: 14 }, (_, i) => dayjs().subtract(13 - i, 'day'));
const sales = [4.2, 5.1, 4.8, 6.3, 5.9, 7.2, 6.8, 6.1, 7.9, 8.4, 7.6, 9.1, 8.8, 9.6];
const visits = [12, 14, 13, 16, 15, 19, 18, 17, 21, 22, 20, 24, 23, 26];
const k = (v: number | null) => (v == null ? '' : `€ ${v.toLocaleString('it-IT')}k`);

type Order = { id: string; customer: string; date: string; total: number; status: string; product: number };
const names = ['Giulia Bianchi', 'Marco Rossi', 'Luca Verdi', 'Sara Neri', 'Paolo Gallo', 'Elena Costa', 'Davide Greco', 'Chiara Fontana'];
const st = ['delivered', 'shipped', 'processing', 'pending', 'delivered', 'cancelled', 'shipped', 'paid'];
const orders: Order[] = names.map((n, i) => ({ id: `#${10482 - i}`, customer: n, date: dayjs().subtract(i * 5, 'hour').format('DD/MM HH:mm'), total: products[i].price * ((i % 2) + 1), status: st[i], product: i }));
const columns: GridColDef<Order>[] = [
  { field: 'id', headerName: 'Ordine', width: 90 },
  { field: 'customer', headerName: 'Cliente', flex: 1, minWidth: 170, renderCell: ({ row }) => (
    <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center', height: 1 }}>
      <Avatar sx={{ width: 30, height: 30, fontSize: 12 }}>{row.customer.split(' ').map((p) => p[0]).join('')}</Avatar>
      <span>{row.customer}</span>
    </Stack>
  ) },
  { field: 'product', headerName: 'Prodotto', flex: 1, minWidth: 140, valueGetter: (v: number) => products[v].name },
  { field: 'date', headerName: 'Data', width: 110 },
  { field: 'total', headerName: 'Totale', width: 110, type: 'number', valueFormatter: (v: number) => euro(v) },
  { field: 'status', headerName: 'Stato', width: 140, renderCell: ({ value }) => <StatusChip status={value} /> },
];

export default function Dashboard() {
  const [active, setActive] = useState('Panoramica');
  const [range, setRange] = useState<DateRange>([days[0], days[13]]);
  return (
    <Box sx={{ display: 'flex', bgcolor: 'background.default', minHeight: '80vh' }}>
      {/* Barra laterale */}
      <Box sx={{ width: 240, flexShrink: 0, borderRight: 1, borderColor: 'divider', bgcolor: 'background.paper', display: { xs: 'none', lg: 'flex' }, flexDirection: 'column', p: 2 }}>
        <Stack direction="row" spacing={1.25} sx={{ alignItems: 'center', px: 1, mb: 3 }}>
          <Avatar variant="rounded" sx={{ bgcolor: 'primary.main', color: 'primary.contrastText', width: 34, height: 34, fontWeight: 800 }}>b</Avatar>
          <Typography variant="h6" sx={{ fontWeight: 800 }}>bottega admin</Typography>
        </Stack>
        <List dense disablePadding>
          {nav.map(({ icon: Icon, label, badge }) => (
            <ListItemButton key={label} selected={active === label} onClick={() => setActive(label)} sx={{ borderRadius: 2, mb: 0.5 }}>
              <ListItemIcon sx={{ minWidth: 36 }}><Icon fontSize="small" /></ListItemIcon>
              <ListItemText primary={label} />
              {badge && <Badge badgeContent={badge} color="primary" sx={{ mr: 1 }} />}
            </ListItemButton>
          ))}
        </List>
        <Card variant="outlined" sx={{ mt: 'auto', boxShadow: 'none' }}>
          <CardContent>
            <Typography variant="subtitle2">Spazio usato</Typography>
            <Typography variant="caption" color="text.secondary">7,2 GB di 10 GB</Typography>
            <LinearProgress variant="determinate" value={72} sx={{ mt: 1.5 }} />
            <Button size="small" variant="soft" fullWidth sx={{ mt: 2 }}>Passa a Pro</Button>
          </CardContent>
        </Card>
      </Box>

      <Box sx={{ flex: 1, minWidth: 0 }}>
        {/* Barra superiore */}
        <Stack direction="row" spacing={2} sx={{ alignItems: 'center', px: { xs: 2, md: 4 }, py: 2, borderBottom: 1, borderColor: 'divider', bgcolor: 'background.paper' }}>
          <Box sx={{ flex: 1, maxWidth: 360 }}><SearchField size="small" placeholder="Cerca ordini, clienti…" /></Box>
          <Box sx={{ flex: 1 }} />
          <IconButton aria-label="Notifiche"><Badge variant="dot" color="error"><BellIcon /></Badge></IconButton>
          <Divider orientation="vertical" flexItem />
          <Stack direction="row" spacing={1.25} sx={{ alignItems: 'center' }}>
            <Avatar color="secondary" sx={{ width: 36, height: 36 }}>MV</Avatar>
            <Box sx={{ display: { xs: 'none', sm: 'block' } }}><Typography variant="subtitle2" sx={{ lineHeight: 1.2 }}>Mattia V.</Typography><Typography variant="caption" color="text.secondary">Amministratore</Typography></Box>
          </Stack>
        </Stack>

        <Box sx={{ p: { xs: 2, md: 4 } }}>
          <Stack direction={{ xs: 'column', md: 'row' }} spacing={2} sx={{ justifyContent: 'space-between', alignItems: { md: 'center' }, mb: 3 }}>
            <Box>
              <Typography variant="h4">Buongiorno, Mattia</Typography>
              <Typography color="text.secondary">Ecco come sta andando il negozio.</Typography>
            </Box>
            <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center' }}>
              <Box sx={{ width: 280 }}><DateRangePicker value={range} onChange={setRange} textFieldProps={{ size: 'small' }} /></Box>
              <Button variant="contained" startIcon={<DownloadIcon />}>Esporta</Button>
            </Stack>
          </Stack>

          <Grid container spacing={3}>
            <Grid size={{ xs: 12, sm: 6, xl: 3 }}><StatCard label="Ricavi" value="€ 96.420" change={14.2} changeLabel="vs periodo prec." icon={<PaymentsIcon />} chart={<SparkLineChart data={sales} area curve="natural" />} /></Grid>
            <Grid size={{ xs: 12, sm: 6, xl: 3 }}><StatCard label="Ordini" value="2.384" change={8.1} icon={<ShoppingBagIcon />} color="secondary" chart={<SparkLineChart plotType="bar" data={visits} />} /></Grid>
            <Grid size={{ xs: 12, sm: 6, xl: 3 }}><StatCard label="Clienti" value="1.120" change={-2.4} icon={<CustomersIcon />} color="info" chart={<SparkLineChart data={[...visits].reverse()} curve="natural" />} /></Grid>
            <Grid size={{ xs: 12, sm: 6, xl: 3 }}><StatCard label="Scontrino medio" value="€ 40,40" change={3.6} icon={<ReportIcon />} color="success" chart={<SparkLineChart data={sales.map((s, i) => s + (i % 3))} curve="natural" />} /></Grid>

            <Grid size={{ xs: 12, xl: 8 }}>
              <ChartCard title="Andamento vendite" subtitle="Ultimi 14 giorni" value="€ 96,4k" height={300}>
                <LineChart
                  xAxis={[{ scaleType: 'point', data: days.map((d) => d.format('DD/MM')) }]}
                  yAxis={[{ valueFormatter: k, width: 56 }]}
                  series={[{ label: 'Vendite', data: sales, area: true, showMark: false, curve: 'monotoneX', valueFormatter: k }]}
                  grid={{ horizontal: true }} hideLegend
                />
              </ChartCard>
            </Grid>
            <Grid size={{ xs: 12, md: 6, xl: 4 }}>
              <ChartCard title="Vendite per categoria" height={300}>
                <PieChart series={[{ data: [
                  { id: 0, value: 42, label: 'Elettronica' }, { id: 1, value: 26, label: 'Casa' }, { id: 2, value: 19, label: 'Moda' }, { id: 3, value: 13, label: 'Sport' },
                ], innerRadius: '60%', paddingAngle: 1.5, cornerRadius: 4, valueFormatter: (v) => `${v.value}%` }]} />
              </ChartCard>
            </Grid>

            <Grid size={{ xs: 12, md: 6, xl: 4 }}>
              <Card sx={{ height: 1 }}>
                <CardContent>
                  <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2 }}>Prodotti più venduti</Typography>
                  <Stack spacing={2}>
                    {products.slice(0, 5).map((p, i) => (
                      <Stack key={p.id} direction="row" spacing={1.5} sx={{ alignItems: 'center' }}>
                        <Box sx={{ width: 44, height: 44, borderRadius: 1.5, overflow: 'hidden', flexShrink: 0 }}><ProductImage product={p} size={22} /></Box>
                        <Box sx={{ flex: 1, minWidth: 0 }}>
                          <Typography variant="body2" sx={{ fontWeight: 600 }} noWrap>{p.name}</Typography>
                          <Typography variant="caption" color="text.secondary">{[412, 356, 298, 221, 174][i]} venduti</Typography>
                        </Box>
                        <Typography variant="body2" sx={{ fontWeight: 600 }}>{euro(p.price)}</Typography>
                      </Stack>
                    ))}
                  </Stack>
                </CardContent>
              </Card>
            </Grid>
            <Grid size={{ xs: 12, xl: 8 }}>
              <ChartCard title="Visite e conversioni" subtitle="Per giorno della settimana" height={300}>
                <BarChart
                  xAxis={[{ scaleType: 'band', data: ['Lun', 'Mar', 'Mer', 'Gio', 'Ven', 'Sab', 'Dom'], categoryGapRatio: 0.4 }]}
                  yAxis={[{ width: 44 }]}
                  series={[{ label: 'Visite (centinaia)', data: [32, 28, 35, 31, 42, 51, 38] }, { label: 'Ordini (decine)', data: [12, 10, 14, 11, 17, 22, 15] }]}
                  grid={{ horizontal: true }}
                />
              </ChartCard>
            </Grid>

            <Grid size={12}>
              <Card>
                <CardContent>
                  <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                    <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>Ordini recenti</Typography>
                    <Button size="small">Vedi tutti</Button>
                  </Stack>
                  <DataTable rows={orders} columns={columns} autoHeight hideFooter rowHeight={56} />
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </Box>
      </Box>
    </Box>
  );
}
