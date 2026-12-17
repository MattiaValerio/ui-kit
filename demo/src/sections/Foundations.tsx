import { Box, Paper, Stack, Typography, tokens, useTheme } from '@mattiavalerio/ui-kit';
import { Demo, Section } from '../Demo';

const paletteKeys = ['primary', 'secondary', 'success', 'warning', 'error', 'info', 'neutral'] as const;

function Swatch({ name, color, sub }: { name: string; color: string; sub?: string }) {
  return (
    <Stack spacing={1} sx={{ width: 110 }}>
      <Box sx={{ height: 64, borderRadius: 2, bgcolor: color, border: 1, borderColor: 'divider' }} />
      <Typography variant="subtitle2">{name}</Typography>
      {sub && <Typography variant="body2" color="text.secondary">{sub}</Typography>}
    </Stack>
  );
}

export default function Foundations() {
  // useTheme: dentro l'anteprima del Theme Builder legge il tema dell'anteprima
  const theme = useTheme();
  return (
    <Section title="Fondamenta" description="Colori, tipografia, ombre e angoli del tema (definiti in src/theme/tokens.ts)">
      <Demo title="Palette" full>
        <Stack direction="row" spacing={3} useFlexGap sx={{ flexWrap: 'wrap' }}>
          {paletteKeys.map((k) => (
            <Swatch key={k} name={k} color={`${k}.main`} sub={theme.palette[k].main.toUpperCase()} />
          ))}
        </Stack>
      </Demo>
      <Demo title="Grigi" full>
        <Stack direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap' }}>
          {([50, 100, 200, 300, 400, 500, 600, 700, 800, 900] as const).map((k) => (
            <Swatch key={k} name={`grey.${k}`} color={`grey.${k}`} sub={tokens.gray[k]} />
          ))}
        </Stack>
      </Demo>
      <Demo title="Tipografia" full>
        <Stack spacing={1.5}>
          {(['h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'subtitle1', 'subtitle2', 'body1', 'body2', 'button', 'caption', 'overline'] as const).map((v) => (
            <Stack key={v} direction="row" spacing={3} sx={{ alignItems: 'baseline' }}>
              <Typography variant="body2" color="text.secondary" sx={{ width: 90, flexShrink: 0 }}>{v}</Typography>
              <Typography variant={v}>Il veloce negozio online</Typography>
            </Stack>
          ))}
        </Stack>
      </Demo>
      <Demo title="Ombre">
        <Stack direction="row" spacing={3} useFlexGap sx={{ flexWrap: 'wrap' }}>
          {Object.entries(tokens.shadows).map(([name, shadow]) => (
            <Box key={name} sx={{ width: 120, height: 80, borderRadius: 3, bgcolor: 'background.paper', boxShadow: shadow, display: 'grid', placeItems: 'center' }}>
              <Typography variant="body2">{name}</Typography>
            </Box>
          ))}
        </Stack>
      </Demo>
      <Demo title="Angoli e font">
        <Stack direction="row" spacing={3}>
          <Box sx={{ width: 140, height: 80, borderRadius: 1, border: 2, borderColor: 'primary.main', display: 'grid', placeItems: 'center' }}>
            <Typography variant="body2">shape: {theme.shape.borderRadius}px</Typography>
          </Box>
          <Paper variant="outlined" sx={{ width: 140, height: 80, borderWidth: 2, borderColor: 'primary.main', display: 'grid', placeItems: 'center' }}>
            <Typography variant="body2">card / paper</Typography>
          </Paper>
        </Stack>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
          Font: {String(theme.typography.fontFamily).split(',')[0]} · testo base {theme.typography.fontSize}px
        </Typography>
      </Demo>
    </Section>
  );
}
