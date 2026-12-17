import { useState } from 'react';
import { Chip, Grid, StatCard, ToggleButton, ToggleButtonGroup, Typography } from '@mattiavalerio/ui-kit';
import {
  BarChart, ChartCard, Gauge, gaugeClasses, LineChart, PieChart, ScatterChart, SparkLineChart,
} from '@mattiavalerio/ui-kit/charts';
import PaymentsIcon from '@mui/icons-material/PaymentsOutlined';
import ShoppingBagIcon from '@mui/icons-material/ShoppingBagOutlined';
import PeopleIcon from '@mui/icons-material/PeopleOutlined';
import { Section } from '../Demo';

// Dati di esempio
const months = ['Gen', 'Feb', 'Mar', 'Apr', 'Mag', 'Giu', 'Lug', 'Ago', 'Set', 'Ott', 'Nov', 'Dic'];
const revenue2026 = [32, 35, 41, 38, 46, 52, 49, 44, 55, 61, 58, 67];
const revenue2025 = [28, 30, 33, 35, 36, 40, 42, 39, 43, 47, 49, 52];
const euroK = (v: number | null) => (v == null ? '' : `€ ${v}k`);
const num = (v: number | null) => (v == null ? '' : v.toLocaleString('it-IT'));
const euro = new Intl.NumberFormat('it-IT', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 });

const quarters = ['T1', 'T2', 'T3', 'T4'];
const channels = [
  { label: 'Sito web', data: [420, 510, 480, 630] },
  { label: 'Marketplace', data: [310, 290, 350, 410] },
  { label: 'Negozio', data: [180, 220, 240, 260] },
];
const categories = [
  { label: 'Elettronica', data: [120, 132, 101, 134, 190, 230] },
  { label: 'Abbigliamento', data: [220, 182, 191, 234, 290, 330] },
  { label: 'Casa', data: [150, 232, 201, 154, 190, 220] },
  { label: 'Sport', data: [98, 77, 101, 99, 140, 160] },
];
const traffic = [
  { id: 0, value: 45, label: 'Ricerca' },
  { id: 1, value: 25, label: 'Social' },
  { id: 2, value: 18, label: 'Diretto' },
  { id: 3, value: 12, label: 'Email' },
];
const topProducts = [
  { name: 'Smart Watch', sold: 412 },
  { name: 'Cuffie wireless', sold: 356 },
  { name: 'Sneakers', sold: 298 },
  { name: 'Zaino', sold: 221 },
  { name: 'Borraccia', sold: 174 },
];
// Dispersione: prezzo (€) e pezzi venduti per categoria (generati in modo deterministico)
const scatter = (seed: number, base: number) =>
  Array.from({ length: 14 }, (_, i) => {
    const x = 20 + ((i * 37 + seed * 11) % 160);
    return { id: `${seed}-${i}`, x, y: Math.max(10, Math.round(base - x * 0.9 + ((i * 53 + seed * 7) % 60))) };
  });

const pct = (a: number, b: number) => Math.round(((a - b) / b) * 1000) / 10;

export default function ChartsSection() {
  const [range, setRange] = useState<'6' | '12'>('12');
  const n = Number(range);
  const totalNow = revenue2026.slice(-n).reduce((a, b) => a + b, 0);
  const totalPrev = revenue2025.slice(-n).reduce((a, b) => a + b, 0);

  return (
    <Section title="Grafici" description="Linee, barre, torta, dispersione, gauge e sparkline (dati di esempio). I colori seguono il tema e la modalità scura">
      <Grid size={{ xs: 12, md: 4 }}>
        <StatCard label="Vendite" value="€ 48.290" change={12.4} changeLabel="vs mese scorso" icon={<PaymentsIcon />}
          chart={<SparkLineChart data={revenue2026} area curve="natural" showHighlight showTooltip valueFormatter={euroK} />} />
      </Grid>
      <Grid size={{ xs: 12, md: 4 }}>
        <StatCard label="Ordini" value="1.284" change={-3.2} changeLabel="vs mese scorso" icon={<ShoppingBagIcon />} color="secondary"
          chart={<SparkLineChart plotType="bar" data={[12, 18, 15, 22, 19, 14, 17, 21, 16, 13, 15, 12]} showHighlight showTooltip />} />
      </Grid>
      <Grid size={{ xs: 12, md: 4 }}>
        <StatCard label="Nuovi clienti" value="312" change={5} icon={<PeopleIcon />} color="info"
          chart={<SparkLineChart data={[20, 22, 21, 25, 24, 28, 27, 30, 29, 31, 30, 34]} curve="natural" showHighlight showTooltip />} />
      </Grid>

      <Grid size={12}>
        <ChartCard
          title="Ricavi"
          subtitle="Confronto con l'anno precedente"
          value={`€ ${totalNow}k`}
          valueAdornment={<Chip size="small" color="success" variant="outlined" label={`+${pct(totalNow, totalPrev)}%`} />}
          action={
            <ToggleButtonGroup exclusive size="small" value={range} onChange={(_, v) => v && setRange(v)}>
              <ToggleButton value="6">6 mesi</ToggleButton>
              <ToggleButton value="12">12 mesi</ToggleButton>
            </ToggleButtonGroup>
          }
          height={320}
        >
          <LineChart
            xAxis={[{ scaleType: 'point', data: months.slice(-n) }]}
            yAxis={[{ valueFormatter: euroK, width: 56 }]}
            series={[
              { id: 'y26', label: '2026', data: revenue2026.slice(-n), area: true, showMark: false, curve: 'monotoneX', valueFormatter: euroK },
              { id: 'y25', label: '2025', data: revenue2025.slice(-n), showMark: false, curve: 'monotoneX', valueFormatter: euroK },
            ]}
            grid={{ horizontal: true }}
          />
        </ChartCard>
      </Grid>

      <Grid size={{ xs: 12, lg: 7 }}>
        <ChartCard title="Ordini per canale" subtitle="Per trimestre">
          <BarChart
            xAxis={[{ scaleType: 'band', data: quarters, categoryGapRatio: 0.35, barGapRatio: 0.15 }]}
            yAxis={[{ width: 48, valueFormatter: num }]}
            series={channels}
            grid={{ horizontal: true }}
          />
        </ChartCard>
      </Grid>
      <Grid size={{ xs: 12, lg: 5 }}>
        <ChartCard title="Traffico per sorgente" subtitle="Ultimi 30 giorni">
          <PieChart
            series={[{
              data: traffic, innerRadius: '62%', outerRadius: '95%', paddingAngle: 1.5, cornerRadius: 4,
              valueFormatter: (v) => `${v.value}%`, highlightScope: { fade: 'global', highlight: 'item' },
            }]}
          />
        </ChartCard>
      </Grid>

      <Grid size={{ xs: 12, lg: 7 }}>
        <ChartCard title="Vendite per categoria" subtitle="Barre impilate, ultimi 6 mesi">
          <BarChart
            xAxis={[{ scaleType: 'band', data: months.slice(-6), categoryGapRatio: 0.45 }]}
            yAxis={[{ width: 48, valueFormatter: num }]}
            series={categories.map((c) => ({ ...c, stack: 'tot' }))}
            grid={{ horizontal: true }}
          />
        </ChartCard>
      </Grid>
      <Grid size={{ xs: 12, lg: 5 }}>
        <ChartCard title="Prodotti più venduti" subtitle="Pezzi nel mese">
          <BarChart
            layout="horizontal"
            dataset={topProducts}
            yAxis={[{ scaleType: 'band', dataKey: 'name', width: 110, categoryGapRatio: 0.4 }]}
            series={[{ dataKey: 'sold', label: 'Pezzi venduti', barLabel: 'value', barLabelPlacement: 'outside' }]}
            hideLegend
            grid={{ vertical: true }}
          />
        </ChartCard>
      </Grid>

      <Grid size={{ xs: 12, lg: 7 }}>
        <ChartCard title="Prezzo e vendite" subtitle="Ogni punto è un prodotto">
          <ScatterChart
            xAxis={[{ label: 'Prezzo (€)' }]}
            yAxis={[{ label: 'Pezzi venduti', width: 56 }]}
            series={[
              { label: 'Elettronica', data: scatter(1, 190), markerSize: 5 },
              { label: 'Abbigliamento', data: scatter(2, 160), markerSize: 5 },
              { label: 'Casa', data: scatter(3, 130), markerSize: 5 },
            ]}
            grid={{ horizontal: true, vertical: true }}
          />
        </ChartCard>
      </Grid>
      <Grid size={{ xs: 12, lg: 5 }}>
        <ChartCard title="Obiettivo del mese" subtitle={`${euro.format(36200)} su ${euro.format(50000)}`}>
          <Gauge
            value={72}
            startAngle={-110}
            endAngle={110}
            innerRadius="78%"
            cornerRadius="50%"
            text={({ value }) => `${value}%`}
            sx={(t) => ({
              [`& .${gaugeClasses.valueText}`]: { fontSize: 36, fontWeight: 700 },
              [`& .${gaugeClasses.valueArc}`]: { fill: (t.vars ?? t).palette.chart.s1 },
              [`& .${gaugeClasses.referenceArc}`]: { fill: (t.vars ?? t).palette.action.hover },
            })}
          />
          <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'center', mt: -4 }}>Mancano {euro.format(13800)}</Typography>
        </ChartCard>
      </Grid>
    </Section>
  );
}
