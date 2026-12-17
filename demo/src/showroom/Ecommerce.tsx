import { useMemo, useState } from 'react';
import {
  Alert, Box, Button, Card, Checkbox, Chip, Container, Divider, FormControlLabel, FormGroup, Grid, MenuItem, Paper,
  ProductCard, Rating, Slider, Snackbar, Stack, TextField, Typography, EmptyState,
} from '@mattiavalerio/ui-kit';
import ShippingIcon from '@mui/icons-material/LocalShippingOutlined';
import ReturnIcon from '@mui/icons-material/AssignmentReturnOutlined';
import LockIcon from '@mui/icons-material/LockOutlined';
import SupportIcon from '@mui/icons-material/SupportAgentOutlined';
import SearchOffIcon from '@mui/icons-material/SearchOffOutlined';
import { ShopHeader } from './ShopHeader';
import { categories, go, products, ProductImage, SHIPPING_FREE_FROM, useShop, type Category } from './shop';

const perks = [
  { icon: ShippingIcon, title: 'Spedizione gratuita', text: `Sopra i ${SHIPPING_FREE_FROM} €` },
  { icon: ReturnIcon, title: 'Reso in 30 giorni', text: 'Semplice e gratuito' },
  { icon: LockIcon, title: 'Pagamenti sicuri', text: 'Carta, PayPal, bonifico' },
  { icon: SupportIcon, title: 'Assistenza', text: 'Lun–Sab, 9–19' },
];

export default function Ecommerce() {
  const shop = useShop();
  const [query, setQuery] = useState('');
  const [cats, setCats] = useState<Category[]>([]);
  const [price, setPrice] = useState<number[]>([0, 900]);
  const [minRating, setMinRating] = useState(0);
  const [sale, setSale] = useState(false);
  const [sort, setSort] = useState('popular');
  const [toast, setToast] = useState<string | null>(null);

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    const r = products.filter((p) =>
      (!q || p.name.toLowerCase().includes(q)) && (!cats.length || cats.includes(p.category)) &&
      p.price >= price[0] && p.price <= price[1] && p.rating >= minRating && (!sale || !!p.old));
    if (sort === 'asc') r.sort((a, b) => a.price - b.price);
    if (sort === 'desc') r.sort((a, b) => b.price - a.price);
    if (sort === 'rating') r.sort((a, b) => b.rating - a.rating);
    return r;
  }, [query, cats, price, minRating, sale, sort]);

  const reset = () => { setCats([]); setPrice([0, 900]); setMinRating(0); setSale(false); setQuery(''); };

  return (
    <Box sx={{ bgcolor: 'background.default', pb: 8 }}>
      <ShopHeader onSearch={setQuery} />
      <Container maxWidth="lg" sx={{ pt: 4 }}>
        {/* Banner */}
        <Paper sx={(t) => ({
          p: { xs: 3, md: 6 }, borderRadius: 4, overflow: 'hidden', position: 'relative',
          bgcolor: 'primary.main', color: 'primary.contrastText',
          backgroundImage: `radial-gradient(circle at 85% 30%, ${t.alpha('#fff', 0.18)}, transparent 45%)`,
        })}>
          <Grid container spacing={3} sx={{ alignItems: 'center' }}>
            <Grid size={{ xs: 12, md: 7 }}>
              <Chip label="Saldi d'inverno" size="small" sx={{ bgcolor: 'rgba(255,255,255,0.18)', color: 'inherit', mb: 2 }} />
              <Typography variant="h2" sx={{ fontWeight: 800, mb: 1.5 }}>Fino al 30% su tech e casa</Typography>
              <Typography sx={{ opacity: 0.8, mb: 3, maxWidth: 460 }}>Prodotti scelti con cura, spedizione in 24/48 ore e reso gratuito per 30 giorni.</Typography>
              <Stack direction="row" spacing={1.5}>
                <Button variant="contained" size="large" sx={{ bgcolor: 'background.paper', color: 'text.primary', '&:hover': { bgcolor: 'background.default' } }} onClick={() => setSale(true)}>Vedi le offerte</Button>
                <Button size="large" sx={{ color: 'inherit' }} onClick={() => go('showroom-landing')}>Scopri di più</Button>
              </Stack>
            </Grid>
            <Grid size={{ xs: 12, md: 5 }} sx={{ display: { xs: 'none', md: 'block' } }}>
              <Box sx={{ height: 240, borderRadius: 4, overflow: 'hidden', transform: 'rotate(-3deg)', boxShadow: 6 }}>
                <ProductImage product={products[4]} size={120} />
              </Box>
            </Grid>
          </Grid>
        </Paper>

        {/* Vantaggi */}
        <Grid container spacing={2} sx={{ mt: 3 }}>
          {perks.map(({ icon: Icon, title, text }) => (
            <Grid key={title} size={{ xs: 6, md: 3 }}>
              <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center' }}>
                <Icon color="primary" />
                <Box><Typography variant="subtitle2">{title}</Typography><Typography variant="caption" color="text.secondary">{text}</Typography></Box>
              </Stack>
            </Grid>
          ))}
        </Grid>

        <Grid container spacing={4} sx={{ mt: 4 }}>
          {/* Filtri */}
          <Grid size={{ xs: 12, md: 3 }}>
            <Card sx={{ p: 2.5, position: { md: 'sticky' }, top: 16 }}>
              <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>Filtri</Typography>
                <Button size="small" color="neutral" onClick={reset}>Azzera</Button>
              </Stack>
              <Typography variant="subtitle2" sx={{ mt: 2 }}>Categoria</Typography>
              <FormGroup>
                {categories.map((c) => (
                  <FormControlLabel key={c} label={`${c} (${products.filter((p) => p.category === c).length})`}
                    control={<Checkbox checked={cats.includes(c)} onChange={(e) => setCats((s) => (e.target.checked ? [...s, c] : s.filter((x) => x !== c)))} />} />
                ))}
              </FormGroup>
              <Divider sx={{ my: 2 }} />
              <Typography variant="subtitle2">Prezzo</Typography>
              <Slider value={price} onChange={(_, v) => setPrice(v as number[])} min={0} max={900} step={10} valueLabelDisplay="auto" valueLabelFormat={(v) => `${v} €`} sx={{ mt: 1 }} />
              <Stack direction="row" sx={{ justifyContent: 'space-between' }}>
                <Typography variant="caption" color="text.secondary">{price[0]} €</Typography>
                <Typography variant="caption" color="text.secondary">{price[1]} €</Typography>
              </Stack>
              <Divider sx={{ my: 2 }} />
              <Typography variant="subtitle2" sx={{ mb: 1 }}>Valutazione minima</Typography>
              <Rating value={minRating} onChange={(_, v) => setMinRating(v ?? 0)} precision={0.5} />
              <Divider sx={{ my: 2 }} />
              <FormControlLabel control={<Checkbox checked={sale} onChange={(e) => setSale(e.target.checked)} />} label="Solo in offerta" />
            </Card>
          </Grid>

          {/* Prodotti */}
          <Grid size={{ xs: 12, md: 9 }}>
            <Stack direction="row" sx={{ alignItems: 'center', justifyContent: 'space-between', mb: 2.5, flexWrap: 'wrap', gap: 1 }}>
              <Typography color="text.secondary"><b>{list.length}</b> prodotti{query && <> per “{query}”</>}</Typography>
              <TextField select size="small" label="Ordina per" value={sort} onChange={(e) => setSort(e.target.value)} fullWidth={false} sx={{ minWidth: 200 }}>
                <MenuItem value="popular">Più popolari</MenuItem>
                <MenuItem value="rating">Valutazione</MenuItem>
                <MenuItem value="asc">Prezzo crescente</MenuItem>
                <MenuItem value="desc">Prezzo decrescente</MenuItem>
              </TextField>
            </Stack>
            {list.length === 0 ? (
              <Card><EmptyState icon={<SearchOffIcon />} title="Nessun prodotto trovato" description="Prova a togliere qualche filtro." action={<Button variant="contained" onClick={reset}>Azzera filtri</Button>} /></Card>
            ) : (
              <Grid container spacing={2.5}>
                {list.map((p) => (
                  <Grid key={p.id} size={{ xs: 12, sm: 6, lg: 4 }}>
                    <ProductCard
                      title={p.name} price={p.price} originalPrice={p.old} rating={p.rating} badge={p.badge}
                      image={<ProductImage product={p} />}
                      favorite={shop.favorites.includes(p.id)} onFavorite={() => shop.toggleFavorite(p.id)}
                      onAddToCart={() => { shop.add(p); setToast(p.name); }}
                    />
                  </Grid>
                ))}
              </Grid>
            )}
          </Grid>
        </Grid>
      </Container>
      <Snackbar open={!!toast} autoHideDuration={3000} onClose={() => setToast(null)} anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}>
        <Alert severity="success" variant="filled" onClose={() => setToast(null)} action={<Button color="inherit" size="small" onClick={() => go('showroom-carrello')}>Vai al carrello</Button>}>
          {toast} aggiunto al carrello
        </Alert>
      </Snackbar>
    </Box>
  );
}
