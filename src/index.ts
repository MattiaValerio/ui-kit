// Estensioni di tipo del tema (variante "soft", colore "neutral", ...)
import './theme/augmentation';

// ── Tema & provider ────────────────────────────────────────────
export { tokens, type Tokens } from './theme/tokens';
export { theme, createAppTheme, baseThemeOptions, type AppThemeOptions, type AppColors } from './theme/createAppTheme';
export { UIProvider, type UIProviderProps } from './provider/UIProvider';

// ── Componenti custom della libreria ───────────────────────────
export { ColorModeToggle } from './components/ColorModeToggle';
export { PageHeader, type PageHeaderProps } from './components/PageHeader';

// ── Tutti i componenti standard di Material UI ─────────────────
// Nei progetti si importa tutto da qui: import { Button, Card } from '@tuo-scope/ui'
export * from '@mui/material';
export { useColorScheme, alpha, styled, useTheme } from '@mui/material/styles';
