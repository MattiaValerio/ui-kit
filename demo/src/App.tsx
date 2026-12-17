import { createContext, useContext, useEffect, useState, type ComponentType } from 'react';
import {
  AppBar, Box, Button, ColorModeToggle, Drawer, IconButton, List, ListItemButton, ListItemIcon, ListItemText, ListSubheader,
  Toolbar, Typography, Chip, ThemeBuilderDrawer, useMediaQuery, useTheme, type useThemeBuilder,
} from '@tuo-scope/ui';
import TuneIcon from '@mui/icons-material/Tune';
import BrushIcon from '@mui/icons-material/BrushOutlined';
import ThemeBuilderPage from './sections/ThemeBuilderPage';
import MenuIcon from '@mui/icons-material/Menu';
import PaletteIcon from '@mui/icons-material/PaletteOutlined';
import InputIcon from '@mui/icons-material/SmartButtonOutlined';
import TableIcon from '@mui/icons-material/TableChartOutlined';
import FeedbackIcon from '@mui/icons-material/FeedbackOutlined';
import LayersIcon from '@mui/icons-material/LayersOutlined';
import NavIcon from '@mui/icons-material/ExploreOutlined';
import GridIcon from '@mui/icons-material/GridViewOutlined';
import StarIcon from '@mui/icons-material/AutoAwesomeOutlined';
import StoreIcon from '@mui/icons-material/StorefrontOutlined';
import Foundations from './sections/Foundations';
import Inputs from './sections/Inputs';
import DataDisplay from './sections/DataDisplay';
import Feedback from './sections/Feedback';
import Surfaces from './sections/Surfaces';
import Navigation from './sections/Navigation';
import Layout from './sections/Layout';
import Custom from './sections/Custom';
import Example from './sections/Example';

type Page = { id: string; label: string; icon: ComponentType; Component: ComponentType };
const groups: { title: string; pages: Page[] }[] = [
  { title: 'Tema', pages: [{ id: 'fondamenta', label: 'Fondamenta', icon: PaletteIcon, Component: Foundations }] },
  {
    title: 'Componenti',
    pages: [
      { id: 'input', label: 'Input', icon: InputIcon, Component: Inputs },
      { id: 'dati', label: 'Visualizzazione dati', icon: TableIcon, Component: DataDisplay },
      { id: 'feedback', label: 'Feedback', icon: FeedbackIcon, Component: Feedback },
      { id: 'superfici', label: 'Superfici', icon: LayersIcon, Component: Surfaces },
      { id: 'navigazione', label: 'Navigazione', icon: NavIcon, Component: Navigation },
      { id: 'layout', label: 'Layout', icon: GridIcon, Component: Layout },
    ],
  },
  {
    title: 'Libreria',
    pages: [
      { id: 'custom', label: 'Componenti propri', icon: StarIcon, Component: Custom },
      { id: 'theme-builder', label: 'Theme builder', icon: BrushIcon, Component: ThemeBuilderPage },
      { id: 'esempio', label: 'Esempio negozio', icon: StoreIcon, Component: Example },
    ],
  },
];
const pages = groups.flatMap((g) => g.pages);
const DRAWER = 260;

/** Pagina corrente letta dall'hash dell'URL (#input, #feedback, …): niente router necessario */
function useHashPage() {
  const read = () => pages.find((p) => p.id === window.location.hash.slice(1)) ?? pages[0];
  const [page, setPage] = useState(read);
  useEffect(() => {
    const onHash = () => { setPage(read()); window.scrollTo(0, 0); };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);
  return page;
}

export type Builder = ReturnType<typeof useThemeBuilder>;
/** Stato del Theme Builder condiviso con le pagine della demo */
export const BuilderContext = createContext<Builder | null>(null);
export const useBuilder = () => useContext(BuilderContext)!;

export default function App({ builder }: { builder: Builder }) {
  const [builderOpen, setBuilderOpen] = useState(false);
  const theme = useTheme();
  const desktop = useMediaQuery(theme.breakpoints.up('md'));
  const [open, setOpen] = useState(false);
  const page = useHashPage();
  const { Component } = page;

  const nav = (
    <Box sx={{ py: 2 }}>
      <Box sx={{ px: 3, pb: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
        <Typography variant="h5" sx={{ fontWeight: 800 }}>ui-kit</Typography>
        <Chip size="small" label="demo" color="primary" />
      </Box>
      {groups.map((g) => (
        <List key={g.title} dense subheader={<ListSubheader sx={{ bgcolor: 'transparent', lineHeight: '32px', fontWeight: 600 }}>{g.title}</ListSubheader>} sx={{ px: 1.5 }}>
          {g.pages.map(({ id, label, icon: Icon }) => (
            <ListItemButton key={id} href={`#${id}`} selected={page.id === id} onClick={() => setOpen(false)} sx={{ borderRadius: 2, mb: 0.25 }}>
              <ListItemIcon sx={{ minWidth: 36 }}><Icon /></ListItemIcon>
              <ListItemText primary={label} slotProps={{ primary: { sx: { fontWeight: 500 } } }} />
            </ListItemButton>
          ))}
        </List>
      ))}
    </Box>
  );

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: 'background.default' }}>
      <Drawer
        variant={desktop ? 'permanent' : 'temporary'}
        open={desktop || open}
        onClose={() => setOpen(false)}
        sx={{ width: { md: DRAWER }, flexShrink: 0, '& .MuiDrawer-paper': { width: DRAWER, boxSizing: 'border-box', borderRightColor: 'divider' } }}
      >
        {nav}
      </Drawer>
      <Box sx={{ flex: 1, minWidth: 0 }}>
        <AppBar position="sticky">
          <Toolbar sx={{ gap: 1 }}>
            {!desktop && <IconButton edge="start" aria-label="Apri menu" onClick={() => setOpen(true)}><MenuIcon /></IconButton>}
            <Typography variant="subtitle1" sx={{ flexGrow: 1, fontWeight: 600 }}>{page.label}</Typography>
            <Button variant="soft" size="small" startIcon={<TuneIcon />} onClick={() => setBuilderOpen(true)}
              sx={{ display: page.id === 'theme-builder' ? 'none' : undefined }}>
              Personalizza
            </Button>
            <ColorModeToggle />
          </Toolbar>
        </AppBar>
        <Box component="main" sx={{ p: { xs: 2, md: 4 }, maxWidth: 1280, mx: 'auto' }}>
          <BuilderContext.Provider value={builder}>
            <Component />
          </BuilderContext.Provider>
        </Box>
        <ThemeBuilderDrawer open={builderOpen} onClose={() => setBuilderOpen(false)} {...builder.builderProps} />
      </Box>
    </Box>
  );
}
