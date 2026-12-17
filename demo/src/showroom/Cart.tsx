import { useState } from 'react';
import {
  Alert, Box, Button, Card, CardContent, Container, Divider, EmptyState, Grid, IconButton, LinearProgress, PriceTag,
  ProductCard, QuantitySelector, Stack, TextField, Tooltip, Typography,
} from '@mattiavalerio/ui-kit';
import DeleteIcon from '@mui/icons-material/DeleteOutlined';
import CartIcon from '@mui/icons-material/ShoppingCartOutlined';
import ArrowIcon from '@mui/icons-material/ArrowForward';
import { ShopHeader } from './ShopHeader';
import { euro, go, products, ProductImage, SHIPPING_FREE_FROM, shippingCost, useShop } from './shop';

export function OrderSummary({ discount = 0, cta }: { discount?: number; cta?: React.ReactNode }) {
  const { subtotal, count } = useShop();
  const ship = shippingCost(subtotal);
  const total = subtotal - discount + ship;
  return (
    <Card>
      <CardContent>
        <Typography variant="h6" sx={{ mb: 2 }}>Riepilogo</Typography>
        <Stack spacing={1.25}>
          <Row label={`Subtotale (${count} articoli)`} value={euro(subtotal)} />
          {discount > 0 && <Row label="Sconto" value={`− ${euro(discount)}`} color="success.main" />}
          <Row label="Spedizione" value={ship === 0 ? 'Gratis' : euro(ship)} />
          <Row label="IVA inclusa" value={euro(total - total / 1.22)} muted />
        </Stack>
        <Divider sx={{ my: 2 }} />
        <Row label={<Typography variant="subtitle1" sx={{ fontWeight: 700 }}>Totale</Typography>} value={<Typography variant="h5" sx={{ fontWeight: 800 }}>{euro(total)}</Typography>} />
        {cta && <Box sx={{ mt: 2.5 }}>{cta}</Box>}
      </CardContent>
    </Card>
  );
}

function Row({ label, value, color, muted }: { label: React.ReactNode; value: React.ReactNode; color?: string; muted?: boolean }) {
  return (
    <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'center' }}>
      {typeof label === 'string' ? <Typography variant="body2" color={muted ? 'text.disabled' : 'text.secondary'}>{label}</Typography> : label}
      {typeof value === 'string' ? <Typography variant="body2" sx={{ fontWeight: 600, color }}>{value}</Typography> : value}
    </Stack>
  );
}

export default function Cart() {
  const shop = useShop();
  const [coupon, setCoupon] = useState('');
  const [applied, setApplied] = useState(false);
  const [couponError, setCouponError] = useState('');
  const discount = applied ? Math.round(shop.subtotal * 0.1 * 100) / 100 : 0;
  const missing = Math.max(0, SHIPPING_FREE_FROM - shop.subtotal);

  const apply = () => {
    if (coupon.trim().toUpperCase() === 'BENVENUTO10') { setApplied(true); setCouponError(''); }
    else setCouponError('Codice non valido (prova BENVENUTO10)');
  };

  return (
    <Box sx={{ bgcolor: 'background.default', pb: 8 }}>
      <ShopHeader />
      <Container maxWidth="lg" sx={{ pt: 4 }}>
        <Typography variant="h3" sx={{ mb: 3 }}>Carrello</Typography>
        {shop.cart.length === 0 ? (
          <Card>
            <EmptyState icon={<CartIcon />} title="Il carrello è vuoto" description="Aggiungi qualche prodotto dal negozio."
              action={<Button variant="contained" onClick={() => go('showroom-ecommerce')}>Vai al negozio</Button>} />
          </Card>
        ) : (
          <Grid container spacing={3}>
            <Grid size={{ xs: 12, md: 8 }}>
              <Card sx={{ mb: 2.5 }}>
                <CardContent>
                  {missing > 0 ? (
                    <>
                      <Typography variant="body2" sx={{ mb: 1 }}>Ti mancano <b>{euro(missing)}</b> per la spedizione gratuita</Typography>
                      <LinearProgress variant="determinate" value={(shop.subtotal / SHIPPING_FREE_FROM) * 100} />
                    </>
                  ) : <Alert severity="success" sx={{ m: -1 }}>La spedizione è gratuita!</Alert>}
                </CardContent>
              </Card>
              <Card>
                {shop.cart.map(({ product: p, qty }, i) => (
                  <Box key={p.id}>
                    {i > 0 && <Divider />}
                    <Stack direction="row" spacing={2.5} sx={{ p: 2.5, alignItems: 'center' }}>
                      <Box sx={{ width: 88, height: 88, borderRadius: 2, overflow: 'hidden', flexShrink: 0 }}><ProductImage product={p} size={40} /></Box>
                      <Box sx={{ flex: 1, minWidth: 0 }}>
                        <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>{p.name}</Typography>
                        <Typography variant="body2" color="text.secondary" noWrap>{p.description}</Typography>
                        <Box sx={{ mt: 1 }}><PriceTag price={p.price} originalPrice={p.old} size="small" /></Box>
                      </Box>
                      <QuantitySelector value={qty} onChange={(v) => shop.setQty(p.id, v)} min={1} max={10} size="small" />
                      <Typography sx={{ fontWeight: 700, width: 90, textAlign: 'right', display: { xs: 'none', sm: 'block' } }}>{euro(p.price * qty)}</Typography>
                      <Tooltip title="Rimuovi"><IconButton aria-label={`Rimuovi ${p.name}`} onClick={() => shop.remove(p.id)}><DeleteIcon /></IconButton></Tooltip>
                    </Stack>
                  </Box>
                ))}
              </Card>
              <Stack direction="row" sx={{ justifyContent: 'space-between', mt: 2 }}>
                <Button onClick={() => go('showroom-ecommerce')}>Continua lo shopping</Button>
                <Button color="error" onClick={shop.clear}>Svuota carrello</Button>
              </Stack>
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
              <Stack spacing={2.5}>
                <OrderSummary discount={discount} cta={
                  <Button variant="contained" size="large" fullWidth endIcon={<ArrowIcon />} onClick={() => go('showroom-checkout')}>Vai al checkout</Button>
                } />
                <Card>
                  <CardContent>
                    <Typography variant="subtitle2" sx={{ mb: 1.5 }}>Codice sconto</Typography>
                    <Stack direction="row" spacing={1} sx={{ alignItems: 'flex-start' }}>
                      <TextField size="small" placeholder="BENVENUTO10" value={coupon} onChange={(e) => setCoupon(e.target.value)} error={!!couponError} helperText={couponError || (applied ? 'Sconto del 10% applicato' : ' ')} disabled={applied} />
                      <Button variant="outlined" onClick={apply} disabled={applied || !coupon}>Applica</Button>
                    </Stack>
                  </CardContent>
                </Card>
              </Stack>
            </Grid>
          </Grid>
        )}

        <Typography variant="h5" sx={{ mt: 6, mb: 2.5 }}>Potrebbe piacerti</Typography>
        <Grid container spacing={2.5}>
          {products.filter((p) => !shop.cart.some((l) => l.product.id === p.id)).slice(0, 4).map((p) => (
            <Grid key={p.id} size={{ xs: 12, sm: 6, md: 3 }}>
              <ProductCard title={p.name} price={p.price} originalPrice={p.old} rating={p.rating} image={<ProductImage product={p} />} onAddToCart={() => shop.add(p)} />
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
