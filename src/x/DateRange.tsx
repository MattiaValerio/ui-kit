import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import ButtonBase from '@mui/material/ButtonBase';
import Divider from '@mui/material/Divider';
import IconButton from '@mui/material/IconButton';
import InputAdornment from '@mui/material/InputAdornment';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import Popover from '@mui/material/Popover';
import Stack from '@mui/material/Stack';
import TextField, { type TextFieldProps } from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';
import dayjs, { type Dayjs } from 'dayjs';
import { CalendarIcon, ChevronLeftIcon, ChevronRightIcon, CloseIcon } from '../components/icons';

/** Intervallo di date: [inizio, fine]. Ognuno può essere null finché non è scelto. */
export type DateRange = [Dayjs | null, Dayjs | null];

/** Lingua delle date impostata da DateProvider (default "it") */
export const DateLocaleContext = createContext('it');

// ── Calendario (solo componenti Material UI core + dayjs) ─────

/** Primo giorno della settimana per la lingua: 1 = lunedì … 7 = domenica */
function firstDayOfWeek(locale: string): number {
  try {
    const loc = new Intl.Locale(locale) as Intl.Locale & { getWeekInfo?: () => { firstDay: number }; weekInfo?: { firstDay: number } };
    const info = loc.getWeekInfo?.() ?? loc.weekInfo;
    if (info?.firstDay) return info.firstDay;
  } catch { /* lingua non valida: si usa il lunedì */ }
  return /^en-(US|CA)|^ja|^ko|^zh-TW|^he|^pt-BR/.test(locale) ? 7 : 1;
}

/** Giorni da mostrare per un mese: null = casella vuota prima del giorno 1 */
function monthGrid(month: Dayjs, firstDay: number): (Dayjs | null)[] {
  const first = month.startOf('month');
  const isoDay = first.day() === 0 ? 7 : first.day();
  const blanks = (isoDay - firstDay + 7) % 7;
  const days: (Dayjs | null)[] = Array.from({ length: blanks }, () => null);
  for (let d = 0; d < first.daysInMonth(); d++) days.push(first.add(d, 'day'));
  return days;
}

const CELL = 40;

interface DayCellProps {
  label: string;
  day: Dayjs;
  disabled: boolean;
  isToday: boolean;
  /** inizio o fine dell'intervallo */
  edge: boolean;
  /** fine provvisoria (anteprima al passaggio del mouse) */
  previewEdge: boolean;
  /** fascia colorata: 'full' dentro l'intervallo, 'right'/'left' sugli estremi */
  band: 'none' | 'full' | 'left' | 'right';
  preview: boolean;
  roundLeft: boolean;
  roundRight: boolean;
  onPick: (d: Dayjs) => void;
  onHover: (d: Dayjs) => void;
}

function DayCell({ label, day, disabled, isToday, edge, previewEdge, band, preview, roundLeft, roundRight, onPick, onHover }: DayCellProps) {
  return (
    <Box
      sx={(t) => {
        const c = t.alpha((t.vars ?? t).palette.primary.main, preview ? 0.07 : 0.12);
        return {
          width: CELL, height: CELL - 4, my: '2px', display: 'flex', alignItems: 'center', justifyContent: 'center',
          background: band === 'full' ? c
            : band === 'right' ? `linear-gradient(to right, transparent 50%, ${c} 50%)`
            : band === 'left' ? `linear-gradient(to left, transparent 50%, ${c} 50%)` : 'transparent',
          borderTopLeftRadius: roundLeft ? 999 : 0, borderBottomLeftRadius: roundLeft ? 999 : 0,
          borderTopRightRadius: roundRight ? 999 : 0, borderBottomRightRadius: roundRight ? 999 : 0,
        };
      }}
    >
      <ButtonBase
        disabled={disabled}
        onClick={() => onPick(day)}
        onMouseEnter={() => onHover(day)}
        onFocus={() => onHover(day)}
        aria-pressed={edge}
        aria-label={label}
        sx={(t) => {
          const v = t.vars ?? t;
          return {
            width: 36, height: 36, borderRadius: '50%', typography: 'body2', fontWeight: 500,
            color: v.palette.text.primary,
            border: '1px solid transparent',
            transition: t.transitions.create(['background-color', 'color'], { duration: t.transitions.duration.shortest }),
            '&:hover': { backgroundColor: v.palette.action.hover },
            '&.Mui-disabled': { color: v.palette.text.disabled },
            '&.Mui-focusVisible': { outline: `2px solid ${v.palette.primary.main}`, outlineOffset: 1 },
            ...(isToday && !edge && { borderColor: v.palette.text.secondary }),
            ...(previewEdge && { borderColor: v.palette.primary.main, borderStyle: 'dashed' }),
            ...(edge && {
              backgroundColor: v.palette.primary.main,
              color: v.palette.primary.contrastText,
              '&:hover': { backgroundColor: v.palette.primary.dark },
            }),
          };
        }}
      >
        {day.date()}
      </ButtonBase>
    </Box>
  );
}

export interface DateRangeCalendarProps {
  value: DateRange;
  onChange: (value: DateRange) => void;
  /** Mesi affiancati (1 o 2). Default 2 su schermi larghi, 1 su mobile */
  calendars?: 1 | 2;
  minDate?: Dayjs;
  maxDate?: Dayjs;
  disablePast?: boolean;
  disableFuture?: boolean;
  /** Giorni non selezionabili (es. weekend) */
  shouldDisableDate?: (day: Dayjs) => boolean;
  /** Mese mostrato all'apertura (default: inizio intervallo o oggi) */
  defaultMonth?: Dayjs;
}

/**
 * Calendario per scegliere un intervallo: primo clic = inizio, secondo clic = fine.
 * Costruito con i componenti di Material UI (ButtonBase, Stack, Typography) e dayjs.
 */
export function DateRangeCalendar({ value, onChange, calendars, minDate, maxDate, disablePast, disableFuture, shouldDisableDate, defaultMonth }: DateRangeCalendarProps) {
  const theme = useTheme();
  const wide = useMediaQuery(theme.breakpoints.up('sm'));
  const count = calendars ?? (wide ? 2 : 1);
  const locale = useContext(DateLocaleContext);
  const firstDay = useMemo(() => firstDayOfWeek(locale), [locale]);
  const [start, realEnd] = value;
  const [month, setMonth] = useState(() => (defaultMonth ?? start ?? dayjs()).startOf('month'));
  const [hover, setHover] = useState<Dayjs | null>(null);
  const today = dayjs();

  // Mentre si sceglie la fine, l'intervallo segue il mouse
  const end = realEnd ?? (start && hover && hover.isAfter(start, 'day') ? hover : null);
  const preview = !realEnd && !!end;

  const monthFmt = new Intl.DateTimeFormat(locale, { month: 'long', year: 'numeric' });
  const weekdayFmt = new Intl.DateTimeFormat(locale, { weekday: 'narrow' });
  const dayFmt = new Intl.DateTimeFormat(locale, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  // 2024-01-01 è un lunedì: da lì si ricavano le iniziali dei giorni nell'ordine giusto
  const weekdays = Array.from({ length: 7 }, (_, i) => weekdayFmt.format(new Date(2024, 0, ((firstDay - 1 + i) % 7) + 1)));

  const isDisabled = (d: Dayjs) =>
    (!!minDate && d.isBefore(minDate, 'day')) || (!!maxDate && d.isAfter(maxDate, 'day')) ||
    (!!disablePast && d.isBefore(today, 'day')) || (!!disableFuture && d.isAfter(today, 'day')) ||
    (!!shouldDisableDate && shouldDisableDate(d));

  const pick = (day: Dayjs) => {
    if (!start || realEnd || day.isBefore(start, 'day')) onChange([day, null]);
    else onChange([start, day]);
  };

  return (
    <Stack direction="row" divider={<Divider orientation="vertical" flexItem />} onMouseLeave={() => setHover(null)}>
      {Array.from({ length: count }, (_, i) => month.add(i, 'month')).map((m, i) => {
        const days = monthGrid(m, firstDay);
        return (
          <Box key={m.format('YYYY-MM')} sx={{ p: 1.5, width: CELL * 7 + 24 }}>
            <Stack direction="row" sx={{ alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
              <IconButton size="small" aria-label="Mese precedente" onClick={() => setMonth(month.subtract(1, 'month'))} sx={{ visibility: i === 0 ? 'visible' : 'hidden' }}>
                <ChevronLeftIcon fontSize="small" />
              </IconButton>
              <Typography variant="subtitle2" sx={{ textTransform: 'capitalize' }} aria-live="polite">{monthFmt.format(m.toDate())}</Typography>
              <IconButton size="small" aria-label="Mese successivo" onClick={() => setMonth(month.add(1, 'month'))} sx={{ visibility: i === count - 1 ? 'visible' : 'hidden' }}>
                <ChevronRightIcon fontSize="small" />
              </IconButton>
            </Stack>
            <Box sx={{ display: 'grid', gridTemplateColumns: `repeat(7, ${CELL}px)` }}>
              {weekdays.map((w, k) => (
                <Typography key={k} variant="caption" color="text.secondary" sx={{ height: 32, display: 'flex', alignItems: 'center', justifyContent: 'center', textTransform: 'uppercase' }}>{w}</Typography>
              ))}
              {days.map((d, k) => {
                if (!d) return <Box key={`b${k}`} />;
                const isStart = !!start && d.isSame(start, 'day');
                const isEnd = !!end && d.isSame(end, 'day');
                const inside = !!start && !!end && d.isAfter(start, 'day') && d.isBefore(end, 'day');
                const col = k % 7;
                // sugli estremi la fascia copre solo metà casella, e non esce dalla riga
                const band = inside ? 'full' : isStart && end && !isEnd && col !== 6 && d.date() !== d.daysInMonth() ? 'right' : isEnd && start && !isStart && col !== 0 && d.date() !== 1 ? 'left' : 'none';
                return (
                  <DayCell
                    key={d.date()}
                    label={dayFmt.format(d.toDate())}
                    day={d}
                    disabled={isDisabled(d)}
                    isToday={d.isSame(today, 'day')}
                    edge={isStart || (isEnd && !preview)}
                    previewEdge={isEnd && preview}
                    band={band}
                    preview={preview}
                    roundLeft={inside && (col === 0 || d.date() === 1)}
                    roundRight={inside && (col === 6 || d.date() === d.daysInMonth())}
                    onPick={pick}
                    onHover={setHover}
                  />
                );
              })}
            </Box>
          </Box>
        );
      })}
    </Stack>
  );
}

// ── Picker con campo e popover ──────────────────────────────────

export interface DateRangeShortcut { label: string; getValue: () => DateRange }

/** Scorciatoie di default (in italiano) */
export const defaultDateRangeShortcuts: DateRangeShortcut[] = [
  { label: 'Oggi', getValue: () => [dayjs().startOf('day'), dayjs().startOf('day')] },
  { label: 'Ultimi 7 giorni', getValue: () => [dayjs().subtract(6, 'day'), dayjs()] },
  { label: 'Ultimi 30 giorni', getValue: () => [dayjs().subtract(29, 'day'), dayjs()] },
  { label: 'Questo mese', getValue: () => [dayjs().startOf('month'), dayjs().endOf('month')] },
  { label: 'Mese scorso', getValue: () => [dayjs().subtract(1, 'month').startOf('month'), dayjs().subtract(1, 'month').endOf('month')] },
  { label: "Quest'anno", getValue: () => [dayjs().startOf('year'), dayjs().endOf('year')] },
];

export interface DateRangePickerProps extends Omit<DateRangeCalendarProps, 'value' | 'onChange'> {
  value?: DateRange;
  defaultValue?: DateRange;
  onChange?: (value: DateRange) => void;
  label?: ReactNode;
  /** Formato delle date nel campo. Default "DD/MM/YYYY" */
  format?: string;
  /** Scorciatoie a sinistra del calendario (false = nessuna) */
  shortcuts?: DateRangeShortcut[] | false;
  /** Mostra la X per svuotare il campo. Default true */
  clearable?: boolean;
  placeholder?: string;
  disabled?: boolean;
  /** Prop passate al TextField (size, helperText, error, fullWidth…) */
  textFieldProps?: Omit<TextFieldProps, 'value' | 'onChange' | 'label' | 'disabled'>;
}

/**
 * Campo per un intervallo di date, con calendario a due mesi e scorciatoie.
 * Usa lo stesso stile dei TextField e dei picker della libreria.
 */
export function DateRangePicker({
  value: valueProp, defaultValue = [null, null], onChange, label, format = 'DD/MM/YYYY',
  shortcuts = defaultDateRangeShortcuts, clearable = true, placeholder, disabled, textFieldProps, ...calendarProps
}: DateRangePickerProps) {
  const [inner, setInner] = useState<DateRange>(defaultValue);
  const value = valueProp ?? inner;
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);
  const [draft, setDraft] = useState<DateRange>(value);

  const commit = (v: DateRange) => { if (!valueProp) setInner(v); onChange?.(v); };
  const open = (el: HTMLElement) => { if (disabled) return; setDraft(value); setAnchor(el); };
  const close = () => setAnchor(null);

  const text = useMemo(() => {
    const [s, e] = value;
    if (!s) return '';
    return `${s.format(format)} – ${e ? e.format(format) : '…'}`;
  }, [value, format]);

  const handleChange = (v: DateRange) => {
    setDraft(v);
    if (v[0] && v[1]) { commit(v); close(); }
  };

  return (
    <>
      <TextField
        {...textFieldProps}
        label={label}
        value={text}
        disabled={disabled}
        placeholder={placeholder ?? `${format.toLowerCase()} – ${format.toLowerCase()}`}
        onClick={(e) => open(e.currentTarget)}
        onKeyDown={(e) => { if (e.key === 'Enter' || e.key === 'ArrowDown') { e.preventDefault(); open(e.currentTarget); } }}
        slotProps={{
          ...textFieldProps?.slotProps,
          htmlInput: { readOnly: true, style: { cursor: disabled ? 'default' : 'pointer' } },
          input: {
            endAdornment: (
              <InputAdornment position="end">
                {clearable && value[0] && !disabled && (
                  <IconButton size="small" aria-label="Svuota" onClick={(e) => { e.stopPropagation(); commit([null, null]); }}>
                    <CloseIcon fontSize="small" />
                  </IconButton>
                )}
                <IconButton edge="end" aria-label="Scegli intervallo" disabled={disabled}>
                  <CalendarIcon />
                </IconButton>
              </InputAdornment>
            ),
          },
        }}
      />
      <Popover
        open={!!anchor}
        anchorEl={anchor}
        onClose={close}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
        transformOrigin={{ vertical: 'top', horizontal: 'left' }}
        slotProps={{ paper: { sx: { mt: 1 } } }}
      >
        <Stack direction="row" divider={<Divider orientation="vertical" flexItem />}>
          {shortcuts && shortcuts.length > 0 && (
            <List dense sx={{ py: 1.5, minWidth: 150, display: { xs: 'none', sm: 'block' } }}>
              {shortcuts.map((s) => (
                <ListItemButton key={s.label} sx={{ borderRadius: 1, mx: 1 }} onClick={() => { const v = s.getValue(); commit(v); setDraft(v); close(); }}>
                  <ListItemText primary={s.label} />
                </ListItemButton>
              ))}
            </List>
          )}
          <Box>
            <DateRangeCalendar {...calendarProps} value={draft} onChange={handleChange} />
            <Divider />
            <Stack direction="row" spacing={1} sx={{ p: 1.5, alignItems: 'center' }}>
              <Typography variant="body2" color="text.secondary" sx={{ flex: 1, pl: 1 }}>
                {draft[0] ? `${draft[0].format(format)} – ${draft[1] ? draft[1].format(format) : 'scegli la fine'}` : "Scegli l'inizio"}
              </Typography>
              <Button size="small" color="neutral" onClick={() => setDraft([null, null])}>Azzera</Button>
              <Button size="small" onClick={close}>Chiudi</Button>
            </Stack>
          </Box>
        </Stack>
      </Popover>
    </>
  );
}
