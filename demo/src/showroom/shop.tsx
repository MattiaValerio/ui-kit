import { createContext, useContext, useMemo, useState, type ComponentType, type ReactNode } from 'react';
import { Box } from '@mattiavalerio/ui-kit';
import WatchIcon from '@mui/icons-material/WatchOutlined';
import HeadphonesIcon from '@mui/icons-material/HeadphonesOutlined';
import ShoeIcon from '@mui/icons-material/DirectionsRunOutlined';
import BackpackIcon from '@mui/icons-material/BackpackOutlined';
import CameraIcon from '@mui/icons-material/PhotoCameraOutlined';
import LampIcon from '@mui/icons-material/LightOutlined';
import ChairIcon from '@mui/icons-material/ChairOutlined';
import CoffeeIcon from '@mui/icons-material/CoffeeOutlined';
import ShirtIcon from '@mui/icons-material/CheckroomOutlined';
import SunglassesIcon from '@mui/icons-material/VisibilityOutlined';
import BikeIcon from '@mui/icons-material/PedalBikeOutlined';
import BottleIcon from '@mui/icons-material/LocalDrinkOutlined';

export type Category = 'Elettronica' | 'Moda' | 'Casa' | 'Sport';
export interface Product {
  id: number; name: string; price: number; old?: number; category: Category; rating: number; hue: number;
  icon: ComponentType<{ sx?: object }>; badge?: string; description: string;
}

export const products: Product[] = [
  { id: 1, name: 'Smart Watch Black', price: 187, old: 250, category: 'Elettronica', rating: 4.5, hue: 220, icon: WatchIcon, description: 'Cassa in alluminio, GPS e 7 giorni di autonomia.' },
  { id: 2, name: 'Cuffie wireless', price: 120, old: 140, category: 'Elettronica', rating: 4, hue: 340, icon: HeadphonesIcon, description: 'Cancellazione del rumore e 30 ore di musica.' },
  { id: 3, name: 'Sneakers da corsa', price: 89, category: 'Sport', rating: 5, hue: 150, icon: ShoeIcon, badge: 'Nuovo', description: 'Ammortizzazione reattiva, tomaia traspirante.' },
  { id: 4, name: 'Zaino in pelle', price: 210, old: 260, category: 'Moda', rating: 4.5, hue: 30, icon: BackpackIcon, description: 'Pelle conciata al vegetale, tasca per laptop 15".' },
  { id: 5, name: 'Fotocamera mirrorless', price: 749, old: 899, category: 'Elettronica', rating: 4.5, hue: 260, icon: CameraIcon, description: 'Sensore 24 MP, video 4K, stabilizzazione a 5 assi.' },
  { id: 6, name: 'Lampada da tavolo', price: 59, category: 'Casa', rating: 4, hue: 48, icon: LampIcon, description: 'Luce calda regolabile, base in rovere.' },
  { id: 7, name: 'Poltrona lounge', price: 429, old: 499, category: 'Casa', rating: 5, hue: 15, icon: ChairIcon, description: 'Tessuto bouclé, struttura in frassino.' },
  { id: 8, name: 'Macchina da caffè', price: 139, category: 'Casa', rating: 4, hue: 25, icon: CoffeeIcon, badge: 'Top', description: 'Espresso e cappuccino in un tocco.' },
  { id: 9, name: 'Camicia in lino', price: 49, old: 69, category: 'Moda', rating: 4, hue: 200, icon: ShirtIcon, description: 'Lino 100%, vestibilità regolare.' },
  { id: 10, name: 'Occhiali da sole', price: 95, category: 'Moda', rating: 4.5, hue: 0, icon: SunglassesIcon, description: 'Lenti polarizzate, montatura in acetato.' },
  { id: 11, name: 'Bici da città', price: 549, old: 620, category: 'Sport', rating: 4.5, hue: 175, icon: BikeIcon, description: 'Telaio leggero, 7 velocità, luci integrate.' },
  { id: 12, name: 'Borraccia termica', price: 25, category: 'Sport', rating: 5, hue: 190, icon: BottleIcon, description: 'Acciaio inox, fresca 24 ore.' },
];
export const categories: Category[] = ['Elettronica', 'Moda', 'Casa', 'Sport'];
export const euro = (v: number) => v.toLocaleString('it-IT', { style: 'currency', currency: 'EUR' });

/** Immagine segnaposto del prodotto: sfumatura e icona (nessuna immagine esterna) */
export function ProductImage({ product, size = 64 }: { product: Product; size?: number }) {
  const Icon = product.icon;
  return (
    <Box sx={{
      width: 1, height: 1, display: 'flex', alignItems: 'center', justifyContent: 'center',
      background: `linear-gradient(135deg, hsl(${product.hue} 70% 94%), hsl(${product.hue} 55% 84%))`,
    }}>
      <Icon sx={{ fontSize: size, color: `hsl(${product.hue} 35% 32%)` }} />
    </Box>
  );
}

export interface CartLine { product: Product; qty: number }
interface Shop {
  cart: CartLine[]; favorites: number[];
  add: (p: Product, qty?: number) => void; setQty: (id: number, qty: number) => void; remove: (id: number) => void; clear: () => void;
  toggleFavorite: (id: number) => void; count: number; subtotal: number;
}
const ShopContext = createContext<Shop | null>(null);

/** Stato del negozio condiviso tra e-commerce, carrello e checkout */
export function ShopProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartLine[]>([{ product: products[0], qty: 1 }, { product: products[2], qty: 2 }, { product: products[5], qty: 1 }]);
  const [favorites, setFavorites] = useState<number[]>([2]);
  const value = useMemo<Shop>(() => ({
    cart, favorites,
    add: (p, qty = 1) => setCart((c) => (c.some((l) => l.product.id === p.id) ? c.map((l) => (l.product.id === p.id ? { ...l, qty: l.qty + qty } : l)) : [...c, { product: p, qty }])),
    setQty: (id, qty) => setCart((c) => c.map((l) => (l.product.id === id ? { ...l, qty } : l))),
    remove: (id) => setCart((c) => c.filter((l) => l.product.id !== id)),
    clear: () => setCart([]),
    toggleFavorite: (id) => setFavorites((f) => (f.includes(id) ? f.filter((x) => x !== id) : [...f, id])),
    count: cart.reduce((a, l) => a + l.qty, 0),
    subtotal: cart.reduce((a, l) => a + l.qty * l.product.price, 0),
  }), [cart, favorites]);
  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}
export const useShop = () => {
  const s = useContext(ShopContext);
  if (!s) throw new Error('useShop fuori da ShopProvider');
  return s;
};
export const SHIPPING_FREE_FROM = 99;
export const shippingCost = (subtotal: number) => (subtotal >= SHIPPING_FREE_FROM || subtotal === 0 ? 0 : 6.9);
export const go = (id: string) => { window.location.hash = id; };
