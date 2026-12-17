import Box from '@mui/material/Box';
import Drawer from '@mui/material/Drawer';
import IconButton from '@mui/material/IconButton';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ThemeBuilder, type ThemeBuilderProps } from './ThemeBuilder';
import { CloseIcon } from '../components/icons';

export interface ThemeBuilderDrawerProps extends ThemeBuilderProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  width?: number;
}

/** Theme Builder in un pannello laterale, da aprire da qualsiasi applicazione. */
export function ThemeBuilderDrawer({ open, onClose, title = 'Personalizza tema', width = 380, ...builder }: ThemeBuilderDrawerProps) {
  return (
    <Drawer anchor="right" open={open} onClose={onClose} slotProps={{ backdrop: { invisible: true }, paper: { sx: { width: { xs: '100%', sm: width } } } }}>
      <Stack direction="row" sx={{ px: 3, py: 2, alignItems: 'center', justifyContent: 'space-between', borderBottom: 1, borderColor: 'divider', position: 'sticky', top: 0, bgcolor: 'background.paper', zIndex: 1 }}>
        <Typography variant="h6">{title}</Typography>
        <IconButton aria-label="Chiudi" onClick={onClose}><CloseIcon /></IconButton>
      </Stack>
      <Box sx={{ p: 3 }}>
        <ThemeBuilder {...builder} />
      </Box>
    </Drawer>
  );
}
