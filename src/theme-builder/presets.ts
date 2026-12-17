import { defaultThemeConfig, type ThemeConfig, type ThemeConfigInput } from '../theme/config';

export interface ThemePreset {
  name: string;
  config: ThemeConfig;
}

const preset = (name: string, patch: ThemeConfigInput): ThemePreset => ({
  name,
  config: { ...defaultThemeConfig, ...patch, colors: { ...defaultThemeConfig.colors, ...patch.colors } },
});

/** Punti di partenza pronti per il Theme Builder */
export const themePresets: ThemePreset[] = [
  preset('Bazaar', {}),
  preset('Indigo', {
    colors: { primary: '#4F46E5', secondary: '#DB2777', info: '#0EA5E9' },
    borderRadius: 10, cardRadius: 16, buttonTextTransform: 'none',
  }),
  preset('Emerald', {
    colors: { primary: '#059669', secondary: '#0F766E', error: '#DC2626' },
    borderRadius: 999, cardRadius: 20, buttonTextTransform: 'none',
  }),
  preset('Sunset', {
    colors: { primary: '#EA580C', secondary: '#7C3AED', error: '#E11D48' },
    borderRadius: 6, cardRadius: 10, shadowStyle: 'elevated',
  }),
  preset('Minimal', {
    colors: { primary: '#18181B', secondary: '#52525B', info: '#2563EB' },
    borderRadius: 4, cardRadius: 6, shadowStyle: 'flat', buttonTextTransform: 'none',
    fontFamily: 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
  }),
];

export const fontOptions: { label: string; value: string }[] = [
  { label: 'Geist', value: defaultThemeConfig.fontFamily },
  { label: 'Inter', value: '"Inter Variable", "Inter", "Roboto", "Helvetica", "Arial", sans-serif' },
  { label: 'Roboto', value: '"Roboto", "Helvetica", "Arial", sans-serif' },
  { label: 'Sistema', value: 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif' },
  { label: 'Serif', value: 'Georgia, "Times New Roman", serif' },
  { label: 'Mono', value: 'ui-monospace, "SF Mono", Menlo, Consolas, monospace' },
];
