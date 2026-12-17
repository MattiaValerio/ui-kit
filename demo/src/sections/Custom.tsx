import { useState } from 'react';
import {
  Box, Button, Chip, ColorModeToggle, ConfirmDialog, EmptyState, Grid, PageHeader, Paper, PriceTag, ProductCard,
  QuantitySelector, SearchField, SectionCard, Stack, StatCard, StatusChip, TextField, Typography,
} from '@tuo-scope/ui';
import PaymentsIcon from '@mui/icons-material/PaymentsOutlined';
import ShoppingBagIcon from '@mui/icons-material/ShoppingBagOutlined';
import PeopleIcon from '@mui/icons-material/PeopleOutlined';
import { Demo, Section } from '../Demo';

const Code = ({ children }: { children: string }) => (
  <Box component="pre" sx={{ m: 0, mt: 2, p: 2, borderRadius: 2, bgcolor: 'action.hover', fontSize: 12.5, overflowX: 'auto', fontFamily: 'ui-monospace, Menlo, monospace' }}>
    {children}
  </Box>
);
const Img = ({ hue }: { hue: number }) => <Box sx={{ width: 1, height: 1, bgcolor: `hsl(${hue} 40% 90%)` }} />;

export default function Custom() {
  const [qty, setQty] = useState(2);
  const [confirm, setConfirm] = useState(false);
  const [search, setSearch] = useState('');
  const [fav, setFav] = useState(false);
  return (
    <Section title="Componenti della libreria" description="Aggiunte proprie rispetto a Material UI standard">
      <Demo title="StatCard" full>
        <Grid container spacing={2}>
          <Grid size={{ xs: 12, md: 4 }}><StatCard label="Vendite totali" value="€ 48.290" change={12.4} changeLabel="vs mese scorso" icon={<PaymentsIcon />} /></Grid>
          <Grid size={{ xs: 12, md: 4 }}><StatCard label="Ordini" value="1.284" change={-3.2} changeLabel="vs mese scorso" icon={<ShoppingBagIcon />} color="secondary" /></Grid>
          <Grid size={{ xs: 12, md: 4 }}><StatCard label="Nuovi clienti" value="312" change={5} icon={<PeopleIcon />} color="info" /></Grid>
        </Grid>
        <Code>{`<StatCard label="Vendite" value="€ 48.290" change={12.4} changeLabel="vs mese scorso" icon={<PaymentsIcon />} />`}</Code>
      </Demo>

      <Demo title="ProductCard" full>
        <Grid container spacing={2}>
          <Grid size={{ xs: 6, md: 3 }}><ProductCard title="Smart Watch Black" price={187} originalPrice={250} rating={4.5} image={<Img hue={220} />} onAddToCart={() => {}} onFavorite={() => setFav(!fav)} favorite={fav} /></Grid>
          <Grid size={{ xs: 6, md: 3 }}><ProductCard title="Wireless Headphones" price={120} originalPrice={140} rating={4} image={<Img hue={340} />} onAddToCart={() => {}} /></Grid>
          <Grid size={{ xs: 6, md: 3 }}><ProductCard title="Running Sneakers" price={89} rating={5} badge="NUOVO" image={<Img hue={150} />} onAddToCart={() => {}} /></Grid>
          <Grid size={{ xs: 6, md: 3 }}><ProductCard title="Leather Backpack, edizione limitata in pelle italiana" price={210} image={<Img hue={30} />} /></Grid>
        </Grid>
        <Code>{`<ProductCard title="Smart Watch" price={187} originalPrice={250} rating={4.5}
  image="/img/watch.jpg" onAddToCart={add} onFavorite={toggleFav} favorite={isFav} />`}</Code>
      </Demo>

      <Demo title="PriceTag e QuantitySelector">
        <Stack spacing={2}>
          <PriceTag price={187} originalPrice={250} size="large" />
          <PriceTag price={49.9} />
          <PriceTag price={1299} currency="USD" locale="en-US" size="small" />
          <QuantitySelector value={qty} onChange={setQty} max={10} />
        </Stack>
        <Code>{`<PriceTag price={187} originalPrice={250} size="large" />
<QuantitySelector value={qty} onChange={setQty} max={10} />`}</Code>
      </Demo>

      <Demo title="SearchField e StatusChip">
        <SearchField fullWidth value={search} onChange={setSearch} placeholder="Cerca ordini…" />
        <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap', mt: 2 }}>
          {['pending', 'processing', 'shipped', 'delivered', 'cancelled', 'refunded', 'draft'].map((s) => <StatusChip key={s} status={s} />)}
        </Stack>
        <Code>{`<SearchField value={q} onChange={setQ} onSearch={fetchResults} debounce={300} />
<StatusChip status="delivered" />   // "Consegnato" in verde`}</Code>
      </Demo>

      <Demo title="SectionCard">
        <SectionCard title="Dati aziendali" subtitle="Compaiono nelle fatture" divider
          action={<Button size="small" variant="soft">Modifica</Button>}
          footer={<><Button color="neutral">Annulla</Button><Button variant="contained">Salva</Button></>}>
          <Stack spacing={2}><TextField label="Ragione sociale" /><TextField label="Partita IVA" /></Stack>
        </SectionCard>
      </Demo>

      <Demo title="EmptyState e ConfirmDialog">
        <Paper variant="outlined">
          <EmptyState title="Nessun ordine" description="Quando i clienti acquistano, gli ordini compaiono qui."
            action={<Button variant="contained" color="error" onClick={() => setConfirm(true)}>Prova ConfirmDialog</Button>} />
        </Paper>
        <ConfirmDialog open={confirm} destructive title="Eliminare il prodotto?" message="L'operazione non può essere annullata."
          confirmLabel="Elimina" onCancel={() => setConfirm(false)}
          onConfirm={() => new Promise((r) => setTimeout(() => { setConfirm(false); r(); }, 800))} />
      </Demo>

      <Demo title='Variante variant="soft" e colore "neutral"'>
        <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap' }}>
          {(['primary', 'secondary', 'info', 'success', 'warning', 'error', 'neutral'] as const).map((c) => (
            <Button key={c} variant="soft" color={c}>{c}</Button>
          ))}
          <Chip label="neutral" color="neutral" />
        </Stack>
        <Code>{`<Button variant="soft" color="error">Elimina</Button>`}</Code>
      </Demo>

      <Demo title="PageHeader e ColorModeToggle">
        <Paper variant="outlined" sx={{ p: 3 }}>
          <PageHeader title="Prodotti" subtitle="Gestisci il catalogo" actions={<><ColorModeToggle /><Button variant="contained">Nuovo</Button></>} />
        </Paper>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>Il Theme Builder ha una pagina dedicata nel menu.</Typography>
      </Demo>
    </Section>
  );
}
