/**
 * @mattiavalerio/ui-kit/scheduler: calendario eventi (Event Calendar) di MUI X Scheduler.
 * Richiede: npm install @mui/x-scheduler
 * Nota: MUI X Scheduler è ancora in beta, l'API può cambiare.
 */
import { EventCalendar, type EventCalendarProps } from '@mui/x-scheduler/event-calendar';
import { itIT } from '@mui/x-scheduler/locales';

export * from '@mui/x-scheduler';
export type * from '@mui/x-scheduler/models';
export { itIT as schedulerItIT } from '@mui/x-scheduler/locales';

/** Testi italiani dello Scheduler */
export const schedulerLocaleText = itIT.components.MuiEventCalendar.defaultProps.localeText;

export type SchedulerProps<TEvent extends object = any, TResource extends object = any> = EventCalendarProps<TEvent, TResource>; // eslint-disable-line @typescript-eslint/no-explicit-any

/**
 * EventCalendar in italiano: testi, date (it-IT), orari a 24 ore e settimana da lunedì.
 * Tutte le prop dell'EventCalendar restano disponibili (es. dateLocale="en-US").
 */
export function Scheduler<TEvent extends object = any, TResource extends object = any>({ localeText, dateLocale = 'it-IT', ...props }: SchedulerProps<TEvent, TResource>) { // eslint-disable-line @typescript-eslint/no-explicit-any
  return <EventCalendar<TEvent, TResource> dateLocale={dateLocale} localeText={{ ...schedulerLocaleText, ...localeText }} {...props} />;
}
