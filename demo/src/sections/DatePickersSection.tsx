import { useState } from 'react';
import { Stack, Typography } from '@mattiavalerio/ui-kit';
import {
  DateCalendar, DatePicker, DateTimePicker, DigitalClock, MobileDatePicker, StaticTimePicker, TimePicker,
} from '@mattiavalerio/ui-kit/date-pickers';
import dayjs, { type Dayjs } from 'dayjs';
import { Demo, Section } from '../Demo';

// Valori iniziali fissi: i picker non controllati non vogliono un defaultValue che cambia a ogni render
const today = dayjs();
const defaults = {
  time: today.hour(9).minute(30),
  appointment: today.add(1, 'day').hour(15).minute(0),
  yesterday: today.subtract(1, 'day'),
  staticTime: today.hour(14).minute(15),
  clock: today.hour(10).minute(0),
};

export default function DatePickersSection() {
  const [date, setDate] = useState<Dayjs | null>(today);
  return (
    <Section title="Date e orari" description="Date & Time Pickers di MUI X con dayjs in italiano (DateProvider)">
      <Demo title="DatePicker, TimePicker, DateTimePicker">
        <Stack spacing={2.5}>
          <DatePicker label="Data di consegna" value={date} onChange={setDate} />
          <TimePicker label="Orario" defaultValue={defaults.time} />
          <DateTimePicker label="Appuntamento" defaultValue={defaults.appointment} />
          <MobileDatePicker label="Versione mobile" defaultValue={today} />
          <DatePicker label="Con errore" defaultValue={defaults.yesterday} disablePast />
          <DatePicker label="Disabilitato" disabled />
        </Stack>
      </Demo>
      <Demo title="DateCalendar">
        <DateCalendar value={date} onChange={setDate} />
        <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'center' }}>
          Selezionata: {date ? date.locale('it').format('dddd D MMMM YYYY') : '—'}
        </Typography>
      </Demo>
      <Demo title="StaticTimePicker">
        <StaticTimePicker defaultValue={defaults.staticTime} />
      </Demo>
      <Demo title="DigitalClock">
        <DigitalClock defaultValue={defaults.clock} timeStep={30} sx={{ maxHeight: 320, border: 1, borderColor: 'divider', borderRadius: 2 }} />
      </Demo>
    </Section>
  );
}
