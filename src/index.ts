// Estensioni di tipo del tema (variante "soft", colore "neutral", ...)
import './theme/augmentation';

// ── Tema & provider ────────────────────────────────────────────
export { tokens, type Tokens } from './theme/tokens';
export { theme, createAppTheme, baseThemeOptions, type AppThemeOptions, type AppColors } from './theme/createAppTheme';
export {
  defaultThemeConfig, resolveThemeConfig, themeConfigToCode, themeConfigToProviderFile, PACKAGE_NAME,
  type ThemeConfig, type ThemeConfigInput, type ColorKey, type ShadowStyle, type ButtonTextTransform, type ScrollbarTone,
} from './theme/config';
export { scrollbarStyles, type ScrollbarOptions } from './theme/scrollbar';
export { UIProvider, type UIProviderProps } from './provider/UIProvider';

// ── Componenti custom della libreria ───────────────────────────
export { ColorModeToggle } from './components/ColorModeToggle';
export { PageHeader, type PageHeaderProps } from './components/PageHeader';
export { SectionCard, type SectionCardProps } from './components/SectionCard';
export { StatCard, type StatCardProps } from './components/StatCard';
export { ProductCard, type ProductCardProps } from './components/ProductCard';
export { PriceTag, type PriceTagProps } from './components/PriceTag';
export { QuantitySelector, type QuantitySelectorProps } from './components/QuantitySelector';
export { SearchField, type SearchFieldProps } from './components/SearchField';
export { StatusChip, defaultStatusMap, type StatusChipProps } from './components/StatusChip';
export { EmptyState, type EmptyStateProps } from './components/EmptyState';
export { ConfirmDialog, type ConfirmDialogProps } from './components/ConfirmDialog';
export { CodeBlock, type CodeBlockProps } from './components/CodeBlock';

// ── Theme Builder ──────────────────────────────────────────────
export { ThemeBuilder, type ThemeBuilderProps } from './theme-builder/ThemeBuilder';
export { ThemeBuilderDrawer, type ThemeBuilderDrawerProps } from './theme-builder/ThemeBuilderDrawer';
export { ThemePreview, type ThemePreviewProps } from './theme-builder/ThemePreview';
export { ThemeExportDialog, downloadTextFile, type ThemeExportDialogProps } from './theme-builder/ThemeExportDialog';
export { useThemeBuilder, type UseThemeBuilderOptions } from './theme-builder/useThemeBuilder';
export { themePresets, fontOptions, type ThemePreset } from './theme-builder/presets';

// ── Tutti i componenti standard di Material UI ─────────────────
// Nei progetti si importa tutto da qui: import { Button, Card } from '@mattiavalerio/ui-kit'
export * from '@mui/material';
export { useColorScheme, alpha, styled, useTheme } from '@mui/material/styles';
