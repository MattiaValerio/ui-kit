import { useState } from 'react';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import Typography from '@mui/material/Typography';
import { CodeBlock } from '../components/CodeBlock';
import { DownloadIcon } from '../components/icons';
import { themeConfigToCode, themeConfigToProviderFile, type ThemeConfig } from '../theme/config';

/** Scarica un file di testo generato nel browser */
export function downloadTextFile(filename: string, content: string, type = 'text/plain') {
  const url = URL.createObjectURL(new Blob([content], { type }));
  const a = Object.assign(document.createElement('a'), { href: url, download: filename });
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

export interface ThemeExportDialogProps {
  open: boolean;
  onClose: () => void;
  config: ThemeConfig;
}

const formats = [
  { label: 'Provider (.tsx)', file: 'AppThemeProvider.tsx', mime: 'text/plain', build: themeConfigToProviderFile },
  { label: 'Snippet', file: 'theme.tsx', mime: 'text/plain', build: themeConfigToCode },
  { label: 'JSON', file: 'theme.json', mime: 'application/json', build: (c: ThemeConfig) => JSON.stringify(c, null, 2) },
];

/** Dialog di esportazione: codice evidenziato, copia e download. */
export function ThemeExportDialog({ open, onClose, config }: ThemeExportDialogProps) {
  const [tab, setTab] = useState(0);
  const f = formats[tab];
  const code = f.build(config);
  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle sx={{ pb: 0 }}>Esporta tema</DialogTitle>
      <DialogContent>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          Aggiungi il file al progetto e avvolgi l'app con <code>&lt;AppThemeProvider&gt;</code>. Sono inclusi solo i valori diversi dal tema di default.
        </Typography>
        <Tabs value={tab} onChange={(_, v) => setTab(v)} sx={{ mb: 2 }}>
          {formats.map((x) => <Tab key={x.label} label={x.label} sx={{ textTransform: 'none' }} />)}
        </Tabs>
        <CodeBlock code={code} title={f.file} maxHeight={420} />
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 2.5 }}>
        <Button color="neutral" onClick={onClose}>Chiudi</Button>
        <Button variant="contained" startIcon={<DownloadIcon />} sx={{ textTransform: 'none' }} onClick={() => downloadTextFile(f.file, code, f.mime)}>Scarica {f.file}</Button>
      </DialogActions>
    </Dialog>
  );
}
