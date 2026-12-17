import { Box, Button, Chip, ColorModeToggle, PageHeader, Paper, Stack, Typography } from '@tuo-scope/ui';
import { Demo, Section } from '../Demo';

const Code = ({ children }: { children: string }) => (
  <Box component="pre" sx={{ m: 0, mt: 2, p: 2, borderRadius: 2, bgcolor: 'action.hover', fontSize: 12.5, overflowX: 'auto', fontFamily: 'ui-monospace, Menlo, monospace' }}>
    {children}
  </Box>
);

export default function Custom() {
  return (
    <Section title="Componenti della libreria" description="Aggiunte proprie rispetto a Material UI standard">
      <Demo title='Variante variant="soft"'>
        <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap' }}>
          {(['primary', 'secondary', 'info', 'success', 'warning', 'error', 'neutral'] as const).map((c) => (
            <Button key={c} variant="soft" color={c}>{c}</Button>
          ))}
        </Stack>
        <Code>{`<Button variant="soft" color="error">Elimina</Button>`}</Code>
      </Demo>
      <Demo title='Colore color="neutral"'>
        <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap' }}>
          <Button variant="contained" color="neutral">Contained</Button>
          <Button variant="outlined" color="neutral">Outlined</Button>
          <Chip label="Chip" color="neutral" />
        </Stack>
        <Code>{`<Button color="neutral">…</Button>  <Chip color="neutral" />`}</Code>
      </Demo>
      <Demo title="PageHeader" full>
        <Paper variant="outlined" sx={{ p: 3 }}>
          <PageHeader
            title="Prodotti"
            subtitle="Gestisci il catalogo del negozio"
            actions={<><Button variant="outlined">Esporta</Button><Button variant="contained">Nuovo prodotto</Button></>}
          />
        </Paper>
        <Code>{`<PageHeader
  title="Prodotti"
  subtitle="Gestisci il catalogo del negozio"
  actions={<Button variant="contained">Nuovo prodotto</Button>}
/>`}</Code>
      </Demo>
      <Demo title="ColorModeToggle">
        <Stack direction="row" spacing={2} sx={{ alignItems: 'center' }}>
          <ColorModeToggle />
          <Typography variant="body2" color="text.secondary">Passa da chiaro a scuro (la scelta viene ricordata)</Typography>
        </Stack>
        <Code>{`<ColorModeToggle />`}</Code>
      </Demo>
      <Demo title="UIProvider e createAppTheme">
        <Typography variant="body2" color="text.secondary">Da mettere una volta nella root del progetto. Il tema si può personalizzare per progetto:</Typography>
        <Code>{`const theme = createAppTheme({
  colors: { primary: '#00AA77' },
  shape: { borderRadius: 4 },
});

<UIProvider theme={theme} defaultMode="system">
  <App />
</UIProvider>`}</Code>
      </Demo>
    </Section>
  );
}
