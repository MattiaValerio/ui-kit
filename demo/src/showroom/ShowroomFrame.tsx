import { useEffect, useState, type ReactNode } from 'react';
import {
  Box, Chip, Paper, Stack, ThemePreview, ToggleButton, ToggleButtonGroup, Typography, themePresets,
} from '@mattiavalerio/ui-kit';
import LightIcon from '@mui/icons-material/LightModeOutlined';
import DarkIcon from '@mui/icons-material/DarkModeOutlined';

const KEY = 'ui-kit-showroom';
type Saved = { preset: string; mode: 'light' | 'dark' };
const read = (): Saved => {
  try { return { preset: 'Bazaar', mode: 'light', ...JSON.parse(localStorage.getItem(KEY) ?? '{}') }; } catch { return { preset: 'Bazaar', mode: 'light' }; }
};

/**
 * Cornice di ogni scenario: scelta del tema (preset della libreria) e della modalità.
 * Lo scenario è dentro ThemePreview, quindi il tema cambia solo lì.
 */
export function ShowroomFrame({ children }: { children: ReactNode }) {
  const [saved, setSaved] = useState(read);
  useEffect(() => { localStorage.setItem(KEY, JSON.stringify(saved)); }, [saved]);
  const preset = themePresets.find((p) => p.name === saved.preset) ?? themePresets[0];

  return (
    <Stack spacing={2}>
      <Paper variant="outlined" sx={{ p: 1.5, borderRadius: 3, display: 'flex', flexWrap: 'wrap', gap: 1.5, alignItems: 'center' }}>
        <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 600, mr: 0.5 }}>Tema</Typography>
        <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap', flex: 1 }}>
          {themePresets.map((p) => (
            <Chip
              key={p.name}
              label={p.name}
              onClick={() => setSaved((s) => ({ ...s, preset: p.name }))}
              variant={p.name === preset.name ? 'filled' : 'outlined'}
              color={p.name === preset.name ? 'primary' : 'default'}
              icon={<Box component="span" sx={{ width: 10, height: 10, borderRadius: '50%', bgcolor: p.config.colors.primary, border: 1, borderColor: 'divider', ml: '8px !important' }} />}
            />
          ))}
        </Stack>
        <ToggleButtonGroup exclusive size="small" value={saved.mode} onChange={(_, m) => m && setSaved((s) => ({ ...s, mode: m }))}>
          <ToggleButton value="light" aria-label="Chiaro"><LightIcon fontSize="small" /></ToggleButton>
          <ToggleButton value="dark" aria-label="Scuro"><DarkIcon fontSize="small" /></ToggleButton>
        </ToggleButtonGroup>
      </Paper>
      <ThemePreview config={preset.config} mode={saved.mode} sx={{ borderRadius: 3, border: 1, borderColor: 'divider', overflow: 'hidden', minHeight: '70vh' }}>
        {children}
      </ThemePreview>
    </Stack>
  );
}
