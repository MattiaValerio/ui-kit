/**
 * @mattiavalerio/ui-kit/date-pickers: Date & Time Pickers di MUI X con lo stile della libreria.
 * Richiede: npm install @mui/x-date-pickers dayjs
 */
import type { ReactNode } from 'react';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { itIT } from '@mui/x-date-pickers/locales';
import 'dayjs/locale/it';
import { DateLocaleContext } from './DateRange';

export * from '@mui/x-date-pickers';
export { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
export { itIT as datePickersItIT } from '@mui/x-date-pickers/locales';
// Selettori di intervallo propri della libreria
export * from './DateRange';

export interface DateProviderProps {
  children: ReactNode;
  /** Lingua di dayjs (il locale va importato, es. 'dayjs/locale/en'). Default "it" */
  locale?: string;
  /** Testi dei picker. Default: italiano */
  localeText?: Record<string, unknown>;
}

/**
 * Da mettere una volta sola (es. dentro UIProvider): imposta dayjs in italiano per tutti i picker.
 * I valori dei picker sono oggetti Dayjs: `dayjs('2026-12-17')`.
 */
export function DateProvider({ children, locale = 'it', localeText }: DateProviderProps) {
  return (
    <LocalizationProvider
      dateAdapter={AdapterDayjs}
      adapterLocale={locale}
      localeText={{ ...itIT.components.MuiLocalizationProvider.defaultProps.localeText, ...localeText }}
    >
      <DateLocaleContext.Provider value={locale}>{children}</DateLocaleContext.Provider>
    </LocalizationProvider>
  );
}
