import { useCallback, useEffect, useMemo, useState } from 'react';
import { createAppTheme } from '../theme/createAppTheme';
import { defaultThemeConfig, resolveThemeConfig, type ThemeConfig, type ThemeConfigInput } from '../theme/config';

export interface UseThemeBuilderOptions {
  /** Chiave localStorage in cui salvare le scelte (false = nessun salvataggio). Default "ui-kit-theme" */
  storageKey?: string | false;
  /** Configurazione iniziale (es. quella del progetto) */
  initial?: ThemeConfigInput;
}

function load(key: string | false, initial: ThemeConfig): ThemeConfig {
  if (!key || typeof window === 'undefined') return initial;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? resolveThemeConfig({ ...initial, ...JSON.parse(raw) }) : initial;
  } catch {
    return initial;
  }
}

/**
 * Stato del Theme Builder: configurazione corrente, tema MUI derivato e salvataggio automatico.
 *
 *   const builder = useThemeBuilder();
 *   <UIProvider theme={builder.theme}>
 *     <App />
 *     <ThemeBuilderDrawer open={…} onClose={…} {...builder.builderProps} />
 *   </UIProvider>
 */
export function useThemeBuilder({ storageKey = 'ui-kit-theme', initial }: UseThemeBuilderOptions = {}) {
  const start = useMemo(() => resolveThemeConfig(initial), []); // eslint-disable-line react-hooks/exhaustive-deps
  const [config, setConfig] = useState<ThemeConfig>(() => load(storageKey, start));

  useEffect(() => {
    if (!storageKey) return;
    try { window.localStorage.setItem(storageKey, JSON.stringify(config)); } catch { /* storage pieno o bloccato */ }
  }, [config, storageKey]);

  const theme = useMemo(() => createAppTheme({ config }), [config]);
  const reset = useCallback(() => setConfig(start), [start]);
  const isDefault = JSON.stringify(config) === JSON.stringify(defaultThemeConfig);

  return {
    config,
    setConfig,
    reset,
    theme,
    isDefault,
    /** Props pronte per <ThemeBuilder /> e <ThemeBuilderDrawer /> */
    builderProps: { value: config, onChange: setConfig, onReset: reset },
  };
}
