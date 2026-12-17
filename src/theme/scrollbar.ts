import type { Theme } from '@mui/material/styles';
import type { ScrollbarTone } from './config';

export interface ScrollbarOptions {
  /** Spessore in px: 0 = scrollbar nascoste (lo scroll resta attivo) */
  size: number;
  /** Colore del cursore: neutro (grigio) o primario */
  tone: ScrollbarTone;
}

/**
 * Stili per scrollbar minimal: niente frecce, binario trasparente, cursore arrotondato.
 * `selectors` indica gli elementi da coprire (default: tutta la pagina).
 * Usabile anche in `GlobalStyles` o in `sx` per un'area specifica.
 */
export function scrollbarStyles(theme: Theme, { size, tone }: ScrollbarOptions, selectors: string[] = ['*']) {
  const v = theme.vars ?? theme;
  const base = tone === 'primary' ? v.palette.primary.main : v.palette.text.primary;
  const thumb = theme.alpha(base, tone === 'primary' ? 0.45 : 0.2);
  const thumbHover = theme.alpha(base, tone === 'primary' ? 0.7 : 0.38);
  const pad = size >= 8 ? 2 : size >= 4 ? 1 : 0;
  const sel = (pseudo: string) => selectors.map((s) => `${s}${pseudo}`).join(', ');

  return {
    [sel('::-webkit-scrollbar')]: size === 0 ? { display: 'none', width: 0, height: 0 } : { width: size, height: size },
    [sel('::-webkit-scrollbar-button')]: { display: 'none', width: 0, height: 0 },
    [sel('::-webkit-scrollbar-track')]: { backgroundColor: 'transparent' },
    [sel('::-webkit-scrollbar-corner')]: { backgroundColor: 'transparent' },
    [sel('::-webkit-scrollbar-thumb')]: {
      backgroundColor: thumb,
      borderRadius: 999,
      border: `${pad}px solid transparent`,
      backgroundClip: 'padding-box',
      minHeight: 32,
      minWidth: 32,
    },
    [sel('::-webkit-scrollbar-thumb:hover')]: { backgroundColor: thumbHover },
    // Firefox (e browser senza ::-webkit-scrollbar): proprietà standard
    '@supports not selector(::-webkit-scrollbar)': {
      [selectors.join(', ')]: {
        scrollbarWidth: size === 0 ? 'none' : 'thin',
        scrollbarColor: `${thumb} transparent`,
      },
    },
  };
}
