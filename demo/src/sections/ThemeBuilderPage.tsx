import { useState } from 'react';
import { Box, Card, CardContent, Stack, ThemeBuilder, ThemePreview, useThemeBuilder } from '@mattiavalerio/ui-kit';
import Foundations from './Foundations';
import Inputs from './Inputs';
import DataDisplay from './DataDisplay';
import Feedback from './Feedback';
import Surfaces from './Surfaces';
import Navigation from './Navigation';
import Layout from './Layout';
import Custom from './Custom';
import DataGridSection from './DataGridSection';
import DatePickersSection from './DatePickersSection';
import SchedulerSection from './SchedulerSection';
import ChartsSection from './ChartsSection';
import { PreviewContext } from '../Demo';

/**
 * Il builder modifica SOLO l'anteprima a destra (ThemePreview): il resto della demo mantiene il suo tema.
 * La configurazione del builder è salvata separatamente nel browser.
 */
export default function ThemeBuilderPage() {
  const builder = useThemeBuilder({ storageKey: 'ui-kit-builder-config' });
  const [mode, setMode] = useState<'light' | 'dark'>('light');
  return (
    <Stack direction={{ xs: 'column', md: 'row' }} spacing={3} sx={{ alignItems: 'flex-start' }}>
      <Card sx={{ width: { xs: 1, md: 340 }, flexShrink: 0, position: { md: 'sticky' }, top: { md: 88 } }}>
        <CardContent sx={{ maxHeight: { md: 'calc(100vh - 120px)' }, overflowY: 'auto' }}>
          <ThemeBuilder {...builder.builderProps} mode={mode} onModeChange={setMode} />
        </CardContent>
      </Card>
      <ThemePreview config={builder.config} mode={mode} sx={{ flex: 1, minWidth: 0, borderRadius: 3, border: 1, borderColor: 'divider', overflow: 'hidden' }}>
        <PreviewContext.Provider value>
        <Box sx={{ p: { xs: 2, md: 4 }, '& > * + *': { mt: 6 } }}>
          <Custom />
          <Inputs />
          <DataDisplay />
          <Feedback />
          <Surfaces />
          <Navigation />
          <Layout />
          <ChartsSection />
          <DataGridSection />
          <DatePickersSection />
          <SchedulerSection />
          <Foundations />
        </Box>
        </PreviewContext.Provider>
      </ThemePreview>
    </Stack>
  );
}
