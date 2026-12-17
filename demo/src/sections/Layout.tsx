import { Box, Container, Grid, Stack, Typography, ImageList, ImageListItem } from '@mattiavalerio/ui-kit';
import { Demo, Section } from '../Demo';

const Cell = ({ children, h = 56 }: { children: React.ReactNode; h?: number }) => (
  <Box sx={{ height: h, borderRadius: 2, bgcolor: 'action.hover', border: 1, borderColor: 'divider', display: 'grid', placeItems: 'center' }}>
    <Typography variant="body2">{children}</Typography>
  </Box>
);

export default function Layout() {
  return (
    <Section title="Layout" description="Box, Stack, Grid, Container e ImageList">
      <Demo title="Grid (12 colonne, responsive)" full>
        <Grid container spacing={2}>
          <Grid size={{ xs: 12, md: 8 }}><Cell>xs=12 md=8</Cell></Grid>
          <Grid size={{ xs: 12, md: 4 }}><Cell>xs=12 md=4</Cell></Grid>
          {[1, 2, 3, 4].map((i) => <Grid key={i} size={{ xs: 6, md: 3 }}><Cell>xs=6 md=3</Cell></Grid>)}
        </Grid>
      </Demo>
      <Demo title="Stack">
        <Stack spacing={1.5}>
          <Stack direction="row" spacing={1.5}>{[1, 2, 3].map((i) => <Box key={i} sx={{ flex: 1 }}><Cell>row {i}</Cell></Box>)}</Stack>
          <Stack spacing={1}>{[1, 2].map((i) => <Cell key={i} h={40}>column {i}</Cell>)}</Stack>
        </Stack>
      </Demo>
      <Demo title="Container e Box">
        <Box sx={{ bgcolor: 'action.hover', borderRadius: 2, py: 2 }}>
          <Container maxWidth="xs"><Cell>Container maxWidth="xs"</Cell></Container>
        </Box>
        <Box sx={{ mt: 2, p: 2, border: '2px dashed', borderColor: 'divider', borderRadius: 2 }}>
          <Typography variant="body2">Box con padding, bordo e raggio dal tema</Typography>
        </Box>
      </Demo>
      <Demo title="ImageList" full>
        <ImageList cols={6} gap={12} rowHeight={100}>
          {Array.from({ length: 6 }, (_, i) => (
            <ImageListItem key={i}><Box sx={{ height: '100%', borderRadius: 2, bgcolor: `hsl(${i * 55} 45% 88%)` }} /></ImageListItem>
          ))}
        </ImageList>
      </Demo>
    </Section>
  );
}
