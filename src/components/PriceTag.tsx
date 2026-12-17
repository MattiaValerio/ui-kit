import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

export interface PriceTagProps {
  price: number;
  /** Prezzo originale: se maggiore di price viene mostrato barrato */
  originalPrice?: number;
  currency?: string;
  locale?: string;
  size?: 'small' | 'medium' | 'large';
  /** Colore del prezzo quando è scontato (default "error", come nel design di riferimento) */
  saleColor?: 'error' | 'primary' | 'secondary' | 'success';
}

const sizes = { small: ['0.875rem', '0.75rem'], medium: ['1rem', '0.8125rem'], large: ['1.5rem', '1rem'] } as const;

/** Prezzo formattato con eventuale prezzo originale barrato. */
export function PriceTag({ price, originalPrice, currency = 'EUR', locale = 'it-IT', size = 'medium', saleColor = 'error' }: PriceTagProps) {
  const fmt = new Intl.NumberFormat(locale, { style: 'currency', currency });
  const onSale = originalPrice != null && originalPrice > price;
  const [main, old] = sizes[size];
  return (
    <Stack direction="row" spacing={1} sx={{ alignItems: 'baseline' }}>
      <Typography component="span" color={onSale ? saleColor : 'text.primary'} sx={{ fontWeight: 600, fontSize: main }}>
        {fmt.format(price)}
      </Typography>
      {onSale && (
        <Typography component="del" color="text.disabled" sx={{ fontSize: old }}>
          {fmt.format(originalPrice)}
        </Typography>
      )}
    </Stack>
  );
}
