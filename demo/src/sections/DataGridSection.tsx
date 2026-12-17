import { Avatar, Box, Stack, StatusChip, Typography } from '@mattiavalerio/ui-kit';
import { DataTable, type GridColDef } from '@mattiavalerio/ui-kit/data-grid';
import { Demo, Section } from '../Demo';

type Order = { id: number; customer: string; email: string; date: string; items: number; total: number; status: string };

const names = ['Giulia Bianchi', 'Marco Rossi', 'Luca Verdi', 'Sara Neri', 'Paolo Gallo', 'Elena Costa', 'Davide Greco', 'Chiara Fontana', 'Andrea Conti', 'Marta Ricci', 'Fabio Moretti', 'Laura Bruno'];
const statuses = ['delivered', 'shipped', 'processing', 'pending', 'cancelled', 'refunded'];
const rows: Order[] = Array.from({ length: 36 }, (_, i) => {
  const name = names[i % names.length];
  return {
    id: 1040 + i,
    customer: name,
    email: `${name.split(' ')[0].toLowerCase()}@esempio.it`,
    date: new Date(2026, 11, 17 - i).toISOString(),
    items: (i * 7) % 5 + 1,
    total: Math.round((((i * 37) % 290) + 19.9) * 100) / 100,
    status: statuses[(i * 5) % statuses.length],
  };
});

const euro = new Intl.NumberFormat('it-IT', { style: 'currency', currency: 'EUR' });
const columns: GridColDef<Order>[] = [
  { field: 'id', headerName: 'Ordine', width: 100, valueFormatter: (v) => `#${v}` },
  {
    field: 'customer', headerName: 'Cliente', flex: 1, minWidth: 220,
    renderCell: ({ row }) => (
      <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center', height: 1 }}>
        <Avatar sx={{ width: 32, height: 32, fontSize: 12 }}>{row.customer.split(' ').map((p) => p[0]).join('')}</Avatar>
        <Box sx={{ lineHeight: 1.3 }}>
          <Typography variant="body2" sx={{ fontWeight: 500 }}>{row.customer}</Typography>
          <Typography variant="caption" color="text.secondary">{row.email}</Typography>
        </Box>
      </Stack>
    ),
  },
  { field: 'date', headerName: 'Data', width: 130, type: 'dateTime', valueGetter: (v) => new Date(v), valueFormatter: (v: Date) => v.toLocaleDateString('it-IT') },
  { field: 'items', headerName: 'Articoli', type: 'number', width: 100 },
  { field: 'total', headerName: 'Totale', type: 'number', width: 130, valueFormatter: (v: number) => euro.format(v) },
  { field: 'status', headerName: 'Stato', width: 150, renderCell: ({ value }) => <StatusChip status={value} /> },
];

export default function DataGridSection() {
  return (
    <Section title="Tabelle dati" description="DataGrid di MUI X: ordinamento, filtri, paginazione e selezione, con lo stile della libreria">
      <Demo title="DataTable (DataGrid con default in italiano)" full>
        <Box sx={{ height: 640 }}>
          <DataTable rows={rows} columns={columns} checkboxSelection showToolbar rowHeight={60} />
        </Box>
      </Demo>
      <Demo title="Compatta" full>
        <DataTable rows={rows.slice(0, 6)} columns={columns.filter((c) => c.field !== 'customer')} density="compact" hideFooter autoHeight />
      </Demo>
    </Section>
  );
}
