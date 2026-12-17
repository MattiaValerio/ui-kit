import { useState } from 'react';
import { Box } from '@mattiavalerio/ui-kit';
import { Scheduler, type SchedulerEvent } from '@mattiavalerio/ui-kit/scheduler';
import dayjs from 'dayjs';
import 'dayjs/locale/it';
import { Demo, Section } from '../Demo';

const at = (dayOffset: number, h: number, m = 0) => dayjs().locale('it').startOf('week').add(dayOffset, 'day').hour(h).minute(m).format('YYYY-MM-DDTHH:mm:ss');
const initialEvents: SchedulerEvent[] = [
  { id: 1, title: 'Riunione di team', start: at(1, 9), end: at(1, 10), color: 'indigo' },
  { id: 2, title: 'Call con cliente', start: at(1, 14, 30), end: at(1, 15, 30), color: 'teal' },
  { id: 3, title: 'Revisione design', start: at(2, 11), end: at(2, 12, 30), color: 'purple' },
  { id: 4, title: 'Pranzo con Marco', start: at(3, 13), end: at(3, 14), color: 'amber' },
  { id: 5, title: 'Rilascio v1.2', start: at(4, 16), end: at(4, 17), color: 'red' },
  { id: 6, title: 'Palestra', start: at(5, 18), end: at(5, 19, 30), color: 'green' },
  { id: 7, title: 'Ferie', start: dayjs().locale('it').startOf('week').add(8, 'day').format('YYYY-MM-DD'), end: dayjs().locale('it').startOf('week').add(11, 'day').format('YYYY-MM-DD'), allDay: true, color: 'orange' },
  { id: 8, title: 'Standup', start: at(2, 9, 30), end: at(2, 9, 45), color: 'blue' },
];

export default function SchedulerSection() {
  const [events, setEvents] = useState(initialEvents);
  return (
    <Section title="Calendario" description="Scheduler di MUI X (beta): vista giorno, settimana, mese e agenda, con eventi trascinabili">
      <Demo title="Scheduler (EventCalendar in italiano)" full>
        <Box sx={{ height: 720 }}>
          <Scheduler events={events} onEventsChange={setEvents} defaultView="week" areEventsDraggable areEventsResizable />
        </Box>
      </Demo>
    </Section>
  );
}
