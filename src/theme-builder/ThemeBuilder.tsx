import { useState, type ReactNode } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import MenuItem from '@mui/material/MenuItem';
import Slider from '@mui/material/Slider';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';
import { useColorScheme } from '@mui/material/styles';
import { themeConfigToProviderFile, type ColorKey, type ThemeConfig } from '../theme/config';
import { ThemeExportDialog, downloadTextFile } from './ThemeExportDialog';
import { fontOptions, themePresets } from './presets';
import { CodeIcon, DownloadIcon } from '../components/icons';

export interface ThemeBuilderProps {
  value: ThemeConfig;
  onChange: (config: ThemeConfig) => void;
  /** Mostra il pulsante "Ripristina" */
  onReset?: () => void;
  /** Nasconde la sezione di esportazione del codice */
  hideExport?: boolean;
  /**
   * Modalità controllata dal builder. Se assente, il selettore cambia la modalità dell'applicazione;
   * se presente (es. con <ThemePreview mode={…} />) cambia solo l'anteprima.
   */
  mode?: 'light' | 'dark';
  onModeChange?: (mode: 'light' | 'dark') => void;
}

const colorLabels: Record<ColorKey, string> = {
  primary: 'Primario', secondary: 'Secondario', info: 'Info', success: 'Successo',
  warning: 'Avviso', error: 'Errore', neutral: 'Neutro',
};
const HEX = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i;

function Group({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Box>
      <Typography variant="overline" color="text.secondary" sx={{ fontWeight: 600, letterSpacing: '0.08em', display: 'block', mb: 1 }}>{title}</Typography>
      {children}
    </Box>
  );
}

function ColorInput({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  const [text, setText] = useState(value);
  const [prev, setPrev] = useState(value);
  if (value !== prev) { setPrev(value); setText(value); } // sincronizza con preset/reset
  return (
    <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center' }}>
      <Box component="label" sx={{ position: 'relative', width: 36, height: 36, flexShrink: 0, borderRadius: 1, bgcolor: value, border: 1, borderColor: 'divider', cursor: 'pointer' }}>
        <Box component="input" type="color" value={value} aria-label={label}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => onChange(e.target.value.toUpperCase())}
          sx={{ position: 'absolute', inset: 0, opacity: 0, cursor: 'pointer', width: 1, height: 1 }} />
      </Box>
      <Typography variant="body2" sx={{ flex: 1 }}>{label}</Typography>
      <TextField size="small" value={text} sx={{ width: 110 }} error={!HEX.test(text)}
        onChange={(e) => { setText(e.target.value); if (HEX.test(e.target.value)) onChange(e.target.value.toUpperCase()); }}
        slotProps={{ htmlInput: { 'aria-label': `${label} (esadecimale)`, spellCheck: false, style: { fontFamily: 'ui-monospace, monospace', fontSize: 13 } } }} />
    </Stack>
  );
}

/** Pannello per personalizzare il tema dal vivo. Le modifiche passano da `onChange`. */
export function ThemeBuilder({ value, onChange, onReset, hideExport, mode: previewMode, onModeChange }: ThemeBuilderProps) {
  const app = useColorScheme();
  const controlled = onModeChange != null;
  const set = <K extends keyof ThemeConfig>(key: K, v: ThemeConfig[K]) => onChange({ ...value, [key]: v });
  const activePreset = themePresets.find((p) => JSON.stringify(p.config) === JSON.stringify(value))?.name;
  const fontValue = fontOptions.some((f) => f.value === value.fontFamily) ? value.fontFamily : '__custom';
  const [exportOpen, setExportOpen] = useState(false);

  return (
    <Stack spacing={3.5}>
      <Group title="Preset">
        <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap' }}>
          {themePresets.map((p) => (
            <Button key={p.name} size="small" variant={activePreset === p.name ? 'contained' : 'outlined'} color="neutral" onClick={() => onChange(p.config)}
              startIcon={<Box sx={{ width: 12, height: 12, borderRadius: '50%', bgcolor: p.config.colors.primary, border: 1, borderColor: 'divider' }} />}>
              {p.name}
            </Button>
          ))}
        </Stack>
      </Group>

      <Group title="Modalità">
        <ToggleButtonGroup exclusive size="small" fullWidth
          value={controlled ? previewMode ?? 'light' : app.mode ?? 'system'}
          onChange={(_, m) => { if (!m) return; if (controlled) onModeChange(m); else app.setMode(m); }}>
          <ToggleButton value="light">Chiaro</ToggleButton>
          <ToggleButton value="dark">Scuro</ToggleButton>
          {!controlled && <ToggleButton value="system">Sistema</ToggleButton>}
        </ToggleButtonGroup>
      </Group>

      <Group title="Colori">
        <Stack spacing={1.25}>
          {(Object.keys(colorLabels) as ColorKey[]).map((k) => (
            <ColorInput key={k} label={colorLabels[k]} value={value.colors[k]} onChange={(c) => set('colors', { ...value.colors, [k]: c })} />
          ))}
        </Stack>
      </Group>

      <Group title="Forma">
        <Typography variant="body2">Angoli bottoni e input: {value.borderRadius >= 999 ? 'pillola' : `${value.borderRadius}px`}</Typography>
        <Slider size="small" min={0} max={26} step={1} value={Math.min(value.borderRadius, 26)}
          onChange={(_, v) => set('borderRadius', (v as number) >= 26 ? 999 : (v as number))}
          valueLabelDisplay="auto" valueLabelFormat={(v) => (v >= 26 ? 'pillola' : `${v}px`)} />
        <Typography variant="body2">Angoli card e dialog: {value.cardRadius}px</Typography>
        <Slider size="small" min={0} max={32} value={value.cardRadius} onChange={(_, v) => set('cardRadius', v as number)} valueLabelDisplay="auto" />
        <Typography variant="body2" sx={{ mt: 1, mb: 1 }}>Ombre</Typography>
        <ToggleButtonGroup exclusive size="small" fullWidth value={value.shadowStyle} onChange={(_, v) => v && set('shadowStyle', v)}>
          <ToggleButton value="flat">Piatte</ToggleButton>
          <ToggleButton value="soft">Morbide</ToggleButton>
          <ToggleButton value="elevated">Marcate</ToggleButton>
        </ToggleButtonGroup>
      </Group>

      <Group title="Tipografia">
        <TextField select size="small" label="Font" value={fontValue}
          onChange={(e) => e.target.value !== '__custom' && set('fontFamily', e.target.value)}>
          {fontOptions.map((f) => <MenuItem key={f.label} value={f.value} sx={{ fontFamily: f.value }}>{f.label}</MenuItem>)}
          {fontValue === '__custom' && <MenuItem value="__custom">Personalizzato</MenuItem>}
        </TextField>
        <Typography variant="body2" sx={{ mt: 2 }}>Dimensione testo: {value.fontSize}px</Typography>
        <Slider size="small" min={12} max={16} step={0.5} value={value.fontSize} onChange={(_, v) => set('fontSize', v as number)} valueLabelDisplay="auto" />
        <Typography variant="body2" sx={{ mb: 1 }}>Testo dei bottoni</Typography>
        <ToggleButtonGroup exclusive size="small" fullWidth value={value.buttonTextTransform} onChange={(_, v) => v && set('buttonTextTransform', v)}>
          <ToggleButton value="none" sx={{ textTransform: 'none' }}>Normale</ToggleButton>
          <ToggleButton value="capitalize" sx={{ textTransform: 'capitalize' }}>Ogni Parola</ToggleButton>
          <ToggleButton value="uppercase" sx={{ textTransform: 'uppercase' }}>Maiusc.</ToggleButton>
        </ToggleButtonGroup>
      </Group>

      <Group title="Spaziatura">
        <Typography variant="body2">Unità: {value.spacing}px</Typography>
        <Slider size="small" min={4} max={12} value={value.spacing} onChange={(_, v) => set('spacing', v as number)} valueLabelDisplay="auto" />
      </Group>

      <Group title="Scrollbar">
        <Typography variant="body2">Spessore: {value.scrollbarSize === 0 ? 'nascoste' : `${value.scrollbarSize}px`}</Typography>
        <Slider size="small" min={0} max={14} value={value.scrollbarSize} onChange={(_, v) => set('scrollbarSize', v as number)}
          valueLabelDisplay="auto" valueLabelFormat={(v) => (v === 0 ? 'nascoste' : `${v}px`)} />
        <Typography variant="body2" sx={{ mb: 1 }}>Colore</Typography>
        <ToggleButtonGroup exclusive size="small" fullWidth value={value.scrollbarTone} onChange={(_, v) => v && set('scrollbarTone', v)}>
          <ToggleButton value="neutral">Neutro</ToggleButton>
          <ToggleButton value="primary">Primario</ToggleButton>
        </ToggleButtonGroup>
      </Group>

      {!hideExport && (
        <Group title="Esporta">
          <Stack spacing={1}>
            <Button variant="contained" startIcon={<DownloadIcon />} sx={{ textTransform: 'none' }} onClick={() => downloadTextFile('AppThemeProvider.tsx', themeConfigToProviderFile(value))}>
              Scarica AppThemeProvider.tsx
            </Button>
            <Button variant="outlined" startIcon={<CodeIcon />} sx={{ textTransform: 'none' }} onClick={() => setExportOpen(true)}>
              Vedi e copia il codice
            </Button>
          </Stack>
          <ThemeExportDialog open={exportOpen} onClose={() => setExportOpen(false)} config={value} />
        </Group>
      )}

      {onReset && (
        <Tooltip title="Torna alla configurazione iniziale" describeChild>
          <Button variant="outlined" color="neutral" onClick={onReset}>Ripristina</Button>
        </Tooltip>
      )}
    </Stack>
  );
}

