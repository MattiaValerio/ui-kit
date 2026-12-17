import { AppBar, Badge, Box, Button, Container, IconButton, SearchField, Stack, Toolbar, Typography } from '@mattiavalerio/ui-kit';
import CartIcon from '@mui/icons-material/ShoppingCartOutlined';
import HeartIcon from '@mui/icons-material/FavoriteBorder';
import PersonIcon from '@mui/icons-material/PersonOutlined';
import { go, useShop } from './shop';

/** Header del negozio, condiviso da e-commerce, carrello e checkout */
export function ShopHeader({ onSearch }: { onSearch?: (q: string) => void }) {
  const { count, favorites } = useShop();
  return (
    <AppBar position="static" color="inherit" sx={{ bgcolor: 'background.paper' }}>
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ gap: 2, minHeight: 72 }}>
          <Typography variant="h5" sx={{ fontWeight: 800, cursor: 'pointer', letterSpacing: '-0.02em' }} onClick={() => go('showroom-ecommerce')}>
            bottega<Box component="span" sx={{ color: 'primary.main' }}>.</Box>
          </Typography>
          <Stack direction="row" spacing={0.5} sx={{ display: { xs: 'none', md: 'flex' }, ml: 2 }}>
            {['Novità', 'Elettronica', 'Moda', 'Casa', 'Offerte'].map((l) => <Button key={l} color="inherit" size="small" onClick={() => go('showroom-ecommerce')}>{l}</Button>)}
          </Stack>
          <Box sx={{ flex: 1, maxWidth: 360, ml: 'auto', display: { xs: 'none', sm: 'block' } }}>
            <SearchField size="small" placeholder="Cerca prodotti…" onSearch={onSearch} debounce={200} />
          </Box>
          <Stack direction="row" spacing={0.5} sx={{ ml: { xs: 'auto', sm: 0 } }}>
            <IconButton aria-label="Preferiti"><Badge badgeContent={favorites.length} color="error"><HeartIcon /></Badge></IconButton>
            <IconButton aria-label="Profilo" onClick={() => go('showroom-profilo')}><PersonIcon /></IconButton>
            <IconButton aria-label="Carrello" onClick={() => go('showroom-carrello')}><Badge badgeContent={count} color="primary"><CartIcon /></Badge></IconButton>
          </Stack>
        </Toolbar>
      </Container>
    </AppBar>
  );
}
