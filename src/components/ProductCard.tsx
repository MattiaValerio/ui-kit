import type { ReactNode } from 'react';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardActionArea from '@mui/material/CardActionArea';
import Chip from '@mui/material/Chip';
import IconButton from '@mui/material/IconButton';
import Rating from '@mui/material/Rating';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { PriceTag } from './PriceTag';
import { CartIcon, HeartIcon } from './icons';

export interface ProductCardProps {
  title: string;
  price: number;
  originalPrice?: number;
  currency?: string;
  /** URL dell'immagine, oppure un nodo React (es. un placeholder) */
  image?: string | ReactNode;
  rating?: number;
  /** Etichetta in alto a sinistra; se assente e c'è uno sconto, viene calcolata ("-25%") */
  badge?: string;
  onClick?: () => void;
  onAddToCart?: () => void;
  onFavorite?: () => void;
  favorite?: boolean;
}

/** Card prodotto per cataloghi e-commerce. */
export function ProductCard({
  title, price, originalPrice, currency, image, rating, badge, onClick, onAddToCart, onFavorite, favorite,
}: ProductCardProps) {
  const discount = originalPrice && originalPrice > price ? Math.round((1 - price / originalPrice) * 100) : 0;
  const label = badge ?? (discount ? `-${discount}%` : undefined);
  const media = (
    <Box sx={{ position: 'relative', aspectRatio: '1', m: 1, borderRadius: 1.5, overflow: 'hidden', bgcolor: 'action.hover' }}>
      {typeof image === 'string' ? <Box component="img" src={image} alt={title} sx={{ width: 1, height: 1, objectFit: 'cover' }} /> : image}
    </Box>
  );
  return (
    <Card sx={{ height: '100%', position: 'relative', display: 'flex', flexDirection: 'column' }}>
      {onClick ? <CardActionArea onClick={onClick}>{media}</CardActionArea> : media}
      {label && <Chip size="small" label={label} color="error" sx={{ position: 'absolute', top: 18, left: 18, zIndex: 1 }} />}
      {onFavorite && (
        <IconButton aria-label="Preferiti" onClick={onFavorite} size="small"
          sx={{ position: 'absolute', top: 14, right: 14, zIndex: 1, bgcolor: 'background.paper', color: favorite ? 'error.main' : 'text.secondary', '&:hover': { bgcolor: 'background.paper' } }}>
          <HeartIcon fontSize="small" />
        </IconButton>
      )}
      <Stack spacing={0.5} sx={{ px: 2, pb: 2, pt: 1, flex: 1 }}>
        <Typography variant="subtitle2" sx={{ display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{title}</Typography>
        {rating != null && <Rating size="small" value={rating} precision={0.5} readOnly />}
        <Stack direction="row" sx={{ alignItems: 'center', justifyContent: 'space-between', mt: 'auto' }}>
          <PriceTag price={price} originalPrice={originalPrice} currency={currency} />
          {onAddToCart && (
            <IconButton aria-label="Aggiungi al carrello" onClick={onAddToCart} size="small"
              sx={{ border: 1, borderColor: 'divider', borderRadius: 1 }}>
              <CartIcon fontSize="small" />
            </IconButton>
          )}
        </Stack>
      </Stack>
    </Card>
  );
}
