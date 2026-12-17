import { useEffect, useRef, useState } from 'react';
import IconButton from '@mui/material/IconButton';
import InputAdornment from '@mui/material/InputAdornment';
import TextField, { type TextFieldProps } from '@mui/material/TextField';
import { CloseIcon, SearchIcon } from './icons';

export type SearchFieldProps = Omit<TextFieldProps, 'onChange' | 'value' | 'defaultValue'> & {
  value?: string;
  defaultValue?: string;
  /** Chiamata a ogni modifica */
  onChange?: (value: string) => void;
  /** Chiamata dopo `debounce` ms senza digitazione (ricerche lato server) */
  onSearch?: (value: string) => void;
  debounce?: number;
};

/** Campo di ricerca con icona, pulsante per svuotare e ricerca ritardata (debounce). */
export function SearchField({ value, defaultValue = '', onChange, onSearch, debounce = 300, placeholder = 'Cerca…', ...props }: SearchFieldProps) {
  const [inner, setInner] = useState(defaultValue);
  const current = value ?? inner;
  const first = useRef(true);

  useEffect(() => {
    if (!onSearch) return;
    if (first.current) { first.current = false; return; }
    const id = setTimeout(() => onSearch(current), debounce);
    return () => clearTimeout(id);
  }, [current]); // eslint-disable-line react-hooks/exhaustive-deps

  const set = (v: string) => { if (value === undefined) setInner(v); onChange?.(v); };

  return (
    <TextField
      size="small"
      placeholder={placeholder}
      {...props}
      value={current}
      onChange={(e) => set(e.target.value)}
      slotProps={{
        ...props.slotProps,
        input: {
          startAdornment: <InputAdornment position="start"><SearchIcon fontSize="small" color="action" /></InputAdornment>,
          endAdornment: current ? (
            <InputAdornment position="end">
              <IconButton size="small" aria-label="Svuota ricerca" onClick={() => set('')} edge="end"><CloseIcon fontSize="small" /></IconButton>
            </InputAdornment>
          ) : null,
        },
      }}
    />
  );
}
