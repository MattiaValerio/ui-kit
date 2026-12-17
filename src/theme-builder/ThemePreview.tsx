import { useId, useMemo, useState, type ReactNode } from 'react';
import Box, { type BoxProps } from '@mui/material/Box';
import { ThemeProvider } from '@mui/material/styles';
import GlobalStyles from '@mui/material/GlobalStyles';
import { scrollbarStyles } from '../theme/scrollbar';
import { createAppTheme } from '../theme/createAppTheme';
import { resolveThemeConfig, type ThemeConfigInput } from '../theme/config';

export interface ThemePreviewProps extends Omit<BoxProps, 'children'> {
  /** Configurazione da mostrare (es. quella del Theme Builder) */
  config: ThemeConfigInput;
  /** Modalità dell'anteprima, indipendente da quella dell'applicazione */
  mode?: 'light' | 'dark';
  children: ReactNode;
}

/**
 * Applica un tema SOLO al proprio contenuto: il resto dell'applicazione non cambia.
 * Usa variabili CSS con un prefisso proprio e una modalità chiaro/scuro separata.
 * Anche menu, tooltip e dialog aperti dall'anteprima restano dentro l'area.
 */
export function ThemePreview({ config, mode = 'light', children, sx, ...props }: ThemePreviewProps) {
  const scope = `tbp${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  const [node, setNode] = useState<HTMLDivElement | null>(null);
  const cfg = resolveThemeConfig(config);

  const theme = useMemo(
    () =>
      createAppTheme({
        config,
        cssVariables: { cssVarPrefix: scope, rootSelector: `.${scope}`, colorSchemeSelector: `.${scope}-%s` },
        // Popover, menu, tooltip e dialog vengono montati nell'anteprima, così ereditano il suo tema
        components: node
          ? {
              MuiModal: { defaultProps: { container: node } },
              MuiPopover: { defaultProps: { container: node } },
              MuiPopper: { defaultProps: { container: node } },
            }
          : {},
      }),
    [config, node, scope],
  );

  return (
    <Box ref={setNode} className={scope} {...props} sx={{ position: 'relative', ...sx }}>
      {node && (
        <ThemeProvider
          key={mode}
          theme={theme}
          defaultMode={mode}
          disableNestedContext
          colorSchemeNode={node}
          storageManager={null}
          disableTransitionOnChange
        >
          {/* Scrollbar dell'anteprima: seguono la sua configurazione, non quella dell'app */}
          <GlobalStyles styles={(t) => scrollbarStyles(t, { size: cfg.scrollbarSize, tone: cfg.scrollbarTone }, [`.${scope}`, `.${scope} *`])} />
          <Box sx={{ bgcolor: 'background.default', color: 'text.primary', fontFamily: 'body1.fontFamily', typography: 'body1', borderRadius: 'inherit', minHeight: 1 }}>
            {children}
          </Box>
        </ThemeProvider>
      )}
    </Box>
  );
}
