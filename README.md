# @mattiavalerio/ui-kit

[Demo online](https://mattiavalerio.github.io/ui-kit/) · [Theme builder](https://mattiavalerio.github.io/ui-kit/#theme-builder)

La mia libreria UI personale basata su [Material UI](https://mui.com/material-ui/) (v9):
un unico pacchetto con **tema custom** (chiaro/scuro) e **tutti i componenti standard** di MUI,
da installare in ogni progetto.

Lo stile è ispirato al template e-commerce Bazaar: colore principale quasi nero, grigi neutri,
ombre morbide, angoli 8/12px, input ampi, font Geist.

| Chiaro | Scuro |
|---|---|
| ![Grafici in modalità chiara](docs/demo-light.png) | ![Grafici in modalità scura](docs/demo-dark.png) |

| Tabelle dati | Intervallo di date |
|---|---|
| ![DataTable](docs/data-grid.png) | ![DateRangePicker](docs/date-range.png) |

| Calendario | Componenti propri |
|---|---|
| ![Scheduler](docs/calendar.png) | ![Componenti propri](docs/custom-components.png) |

## Showroom

Pagine complete costruite solo con i componenti della libreria, con scelta del tema (Bazaar, Indigo, Emerald, Sunset, Minimal) e della modalità chiaro/scuro: **dashboard**, **e-commerce** (filtri, ricerca, ordinamento), **landing page**, **profilo**, **login e registrazione**, **carrello** (codice sconto `BENVENUTO10`) e **checkout** in 4 passaggi. Carrello e checkout condividono lo stato: si può fare un ordine completo (simulato).

| Dashboard · Bazaar | Landing · Emerald scuro |
|---|---|
| ![Dashboard](docs/showroom-dashboard.png) | ![Landing page](docs/showroom-landing.png) |

| E-commerce · Indigo | Login · Indigo scuro |
|---|---|
| ![E-commerce](docs/showroom-ecommerce.png) | ![Login](docs/showroom-login.png) |

## Demo dei componenti

**Online:** https://mattiavalerio.github.io/ui-kit/ (aggiornata automaticamente a ogni push su `main`
dal workflow `.github/workflows/demo-pages.yml`)

Nella cartella `demo/` c'è una piccola app React (Vite) che mostra **tutti i componenti** con il tema:
fondamenta (colori, tipografia, ombre), input, visualizzazione dati, feedback, superfici,
navigazione, layout, tabelle dati, date e orari (anche intervalli), calendario, grafici,
i componenti propri della libreria, il **Theme Builder** e lo **showroom** di pagine complete.

```bash
npm install
npm run demo          # http://localhost:5173 — si aggiorna live mentre modifichi la libreria
npm run demo:build    # sito statico in demo/dist (pubblicabile ad es. su GitHub Pages)
```

La demo importa `@mattiavalerio/ui-kit` come un progetto vero; un alias in `demo/vite.config.ts`
la fa puntare ai sorgenti in `src/`, così non serve ricompilare la libreria.

## Cosa contiene

- **Tema custom** con design tokens in un solo file (`src/theme/tokens.ts`)
- **Modalità chiara/scura** con CSS variables (nessun flash al caricamento), segue il sistema operativo
- **Tutti i componenti MUI** riesportati: `import { Button, Card, TextField } from '@mattiavalerio/ui-kit'`
- **Estensioni del tema** tipizzate: variante `variant="soft"` per Button, colore `color="neutral"`
- **Componenti propri** (vedi sotto) e un **Theme Builder** da integrare in ogni applicazione
- **Modalità scura** nero + grigi neutri (nessuna sfumatura blu)
- Build ESM + CJS + tipi TypeScript (tsup); React/MUI/Emotion restano _peer dependencies_

## Uso in un progetto

> Il pacchetto **non è ancora pubblicato su npm**. Per usarlo in un progetto, crea il pacchetto in locale
> e installa il file `.tgz` che ne risulta:

```bash
# nella cartella ui-kit
npm run build && npm pack          # crea mattiavalerio-ui-kit-0.3.0.tgz

# nel tuo progetto
npm install ../ui-kit/mattiavalerio-ui-kit-0.3.0.tgz @mui/material @emotion/react @emotion/styled
```

Una volta pubblicato su npm (vedi [Pubblicazione su npm](#pubblicazione-su-npm)) basterà
`npm install @mattiavalerio/ui-kit @mui/material @emotion/react @emotion/styled`.

```tsx
// main.tsx
import { UIProvider } from '@mattiavalerio/ui-kit';

createRoot(document.getElementById('root')!).render(
  <UIProvider>
    <App />
  </UIProvider>,
);
```

```tsx
import { Button, Card, CardContent, TextField, PageHeader, ColorModeToggle } from '@mattiavalerio/ui-kit';

<PageHeader title="Clienti" actions={<Button variant="soft">Esporta</Button>} />
```

## Componenti propri

| Componente | A cosa serve |
|---|---|
| `UIProvider` | Tema + reset CSS, da mettere una volta nella root |
| `PageHeader` | Titolo pagina con sottotitolo e azioni a destra |
| `SectionCard` | Card con intestazione, azione, contenuto e footer (form, pagine admin) |
| `StatCard` | KPI per dashboard: valore, variazione %, icona |
| `ProductCard` | Card prodotto: immagine, sconto calcolato, rating, prezzo, carrello, preferiti |
| `PriceTag` | Prezzo formattato (`Intl`) con prezzo originale barrato |
| `QuantitySelector` | Selettore quantità − n + con min/max |
| `SearchField` | Ricerca con icona, pulsante svuota e `onSearch` con debounce |
| `StatusChip` | Chip di stato già mappati (`pending`, `delivered`, `cancelled`, …) e personalizzabili |
| `EmptyState` | Stato vuoto con icona, testo e azione |
| `ConfirmDialog` | Dialog di conferma; `onConfirm` può essere asincrona (mostra il caricamento) |
| `ColorModeToggle` | Pulsante chiaro/scuro |
| `CodeBlock` | Blocco di codice con evidenziazione, numeri di riga e pulsante copia |

Più la variante `variant="soft"` per i bottoni e il colore `color="neutral"`.

### Avatar colorati

`<Avatar color="secondary">GB</Avatar>`: sfondo del colore della palette e testo `contrastText`. In questo modo le iniziali restano leggibili, in chiaro e in scuro, anche su colori saturi. Valori: `primary`, `secondary`, `success`, `warning`, `error`, `info`, `neutral`.

### Scrollbar

Le scrollbar del browser sono sostituite ovunque da una versione minimal: niente frecce, binario trasparente e cursore arrotondato. In modalità scura il cursore diventa chiaro. Si configurano dal tema (anche dal Theme Builder):

```tsx
createAppTheme({ config: { scrollbarSize: 6, scrollbarTone: 'primary' } }); // 0 = nascoste
```

Per applicarle a un'area con stili diversi c'è `scrollbarStyles(theme, { size, tone }, selectors)`.

## Tabelle, date, calendario e grafici

Tre entry separate (basate su MUI X), così chi non le usa non deve installare quei pacchetti. Gli stili sono già nel tema: bordi, raggi, colori e modalità scura seguono la configurazione (anche dal Theme Builder).

| Import | Contenuto | Da installare |
|---|---|---|
| `@mattiavalerio/ui-kit/data-grid` | tutto `@mui/x-data-grid` + `DataTable` (italiano, paginazione 10/25/50) | `@mui/x-data-grid` |
| `@mattiavalerio/ui-kit/date-pickers` | tutto `@mui/x-date-pickers` + `DateProvider` (dayjs in italiano) + **`DateRangePicker` / `DateRangeCalendar`** propri | `@mui/x-date-pickers dayjs` |
| `@mattiavalerio/ui-kit/charts` | tutto `@mui/x-charts` + `ChartCard`, `chartColors` (palette verificata per daltonismo, chiaro/scuro) | `@mui/x-charts` |
| `@mattiavalerio/ui-kit/scheduler` | tutto `@mui/x-scheduler` + `Scheduler` (italiano, 24h, settimana da lunedì) | `@mui/x-scheduler` (beta) |

```tsx
import { DateProvider, DatePicker } from '@mattiavalerio/ui-kit/date-pickers';
import { DataTable, type GridColDef } from '@mattiavalerio/ui-kit/data-grid';
import { Scheduler } from '@mattiavalerio/ui-kit/scheduler';

<UIProvider>
  <DateProvider>          {/* una volta sola, serve ai picker */}
    <App />
  </DateProvider>
</UIProvider>

<DataTable rows={rows} columns={columns} checkboxSelection showToolbar />
<DatePicker label="Consegna" value={date} onChange={setDate} />   {/* valori dayjs */}
<Box sx={{ height: 700 }}><Scheduler events={events} onEventsChange={setEvents} /></Box>
```

### Grafici

I colori delle serie sono nel tema (`theme.vars.palette.chart.s1` … `s8`) e cambiano da soli tra chiaro e scuro: otto tinte in ordine fisso, verificate per daltonismo. Assi e griglia sono discreti, le barre hanno gli angoli arrotondati e 2px di stacco, le aree sono trasparenti. `StatCard` accetta una prop `chart` per una sparkline.

```tsx
import { ChartCard, LineChart, SparkLineChart } from '@mattiavalerio/ui-kit/charts';

<ChartCard title="Ricavi" value="€ 578k" height={320}>
  <LineChart xAxis={[{ scaleType: 'point', data: mesi }]} series={[{ label: '2026', data: ricavi, area: true }]} grid={{ horizontal: true }} />
</ChartCard>
<StatCard label="Vendite" value="€ 48.290" chart={<SparkLineChart data={ricavi} area />} />
```

### Intervalli di date (componenti propri)

`DateRangePicker` e `DateRangeCalendar` sono scritti nella libreria con i componenti di Material UI (ButtonBase, Popover, TextField) e dayjs: nessuna licenza a pagamento. Calendario a due mesi (uno su mobile), anteprima dell'intervallo al passaggio del mouse, scorciatoie ("Ultimi 7 giorni", "Mese scorso"…), `minDate`/`maxDate`, `disablePast`/`disableFuture`, `shouldDisableDate`.

```tsx
const [range, setRange] = useState<DateRange>([null, null]);
<DateRangePicker label="Periodo" value={range} onChange={setRange} />
<DateRangePicker label="Soggiorno" disablePast shortcuts={false} value={stay} onChange={setStay} />
```

Note: le funzioni a pagamento di MUI X (DataGrid Pro/Premium, eventi ricorrenti dello Scheduler) non sono incluse. Lo Scheduler è ancora in beta e la sua API può cambiare.

## Theme Builder

![Theme builder](docs/theme-builder.png)

Il tema è generato da una configurazione JSON (`ThemeConfig`): colori, raggi, font, dimensione del
testo, spaziatura, stile delle ombre, maiuscole dei bottoni. Nella [pagina Theme builder della demo](https://mattiavalerio.github.io/ui-kit/#theme-builder)
la modifichi dal vivo su **tutti i componenti** e la esporti:

- **Scarica AppThemeProvider.tsx**: un file pronto da aggiungere al progetto;
- **Vedi e copia il codice**: provider, snippet breve o JSON, con evidenziazione e pulsante copia.

```tsx
// main.tsx di un progetto
import { AppThemeProvider } from './AppThemeProvider';

createRoot(root).render(<AppThemeProvider><App /></AppThemeProvider>);
```

### Builder in un'applicazione

| Componente | Effetto |
|---|---|
| `<ThemeBuilder />` + `<ThemePreview />` | Il builder cambia **solo** l'area di anteprima (tema e modalità chiaro/scuro propri): il resto dell'app non cambia |
| `<ThemeBuilderDrawer />` + `useThemeBuilder()` passato a `UIProvider` | Il builder cambia il tema di **tutta** l'app (es. per far scegliere il tema a un cliente) |

```tsx
// Anteprima isolata
const builder = useThemeBuilder({ storageKey: 'my-builder' });
const [mode, setMode] = useState<'light' | 'dark'>('light');

<ThemeBuilder {...builder.builderProps} mode={mode} onModeChange={setMode} />
<ThemePreview config={builder.config} mode={mode}>
  <MieiComponenti />
</ThemePreview>
```

```tsx
// Tema di tutta l'app, salvato nel browser
const builder = useThemeBuilder({ storageKey: 'mia-app-theme' });
<UIProvider theme={builder.theme}>
  <App />
  <ThemeBuilderDrawer open={open} onClose={close} {...builder.builderProps} />
</UIProvider>
```

Preset inclusi: Bazaar (default), Indigo, Emerald, Sunset, Minimal (`themePresets`).
I font proposti vanno caricati dall'applicazione (es. `@fontsource-variable/inter`).

### Personalizzare il tema per un singolo progetto

```tsx
import { UIProvider, createAppTheme } from '@mattiavalerio/ui-kit';

const theme = createAppTheme({
  colors: { primary: '#00AA77' },     // vale per chiaro e scuro, sfumature ricalcolate
  shape: { borderRadius: 4 },         // qualsiasi altra opzione di MUI createTheme
});

<UIProvider theme={theme} defaultMode="dark">…</UIProvider>
```

> Per cambiare un colore usa `colors`, non `palette`: con chiaro/scuro attivi, `palette` modifica solo il tema chiaro.

## Modificare la libreria

| Cosa | Dove |
|---|---|
| Colori, font, raggio, spaziatura di default | `src/theme/tokens.ts` |
| Opzioni configurabili dal Theme Builder | `src/theme/config.ts` |
| Stile di default dei componenti MUI | `src/theme/components.ts` |
| Nuove varianti/colori (tipi TS) | `src/theme/augmentation.ts` |
| Componenti propri | `src/components/` + export in `src/index.ts` |

```bash
npm install
npm run demo         # demo live su http://localhost:5173
npm run typecheck
npm run build        # genera dist/ (il pacchetto da pubblicare)
```

Struttura:

```
src/            la libreria (è ciò che viene pubblicato)
  theme/        tokens, override dei componenti, creazione del tema
  provider/     UIProvider
  components/   componenti propri
  theme-builder/ ThemeBuilder, ThemeBuilderDrawer, useThemeBuilder, preset
demo/           app React di dimostrazione (non pubblicata)
```

Il font **Geist** non è incluso nel pacchetto: installalo nel progetto, altrimenti si usa Inter/Roboto/Arial.

```bash
npm install @fontsource-variable/geist
```
```tsx
import '@fontsource-variable/geist'; // una volta, in main.tsx
```

I bottoni hanno `textTransform: 'capitalize'` come il riferimento ("Shop Now"). In italiano può dare
"Procedi Al Pagamento": se preferisci il testo così com'è, cambia `textTransform` in `'none'`
in `src/theme/components.ts` (MuiButton → root) e in `createAppTheme.ts` (typography.button).

## Pubblicazione su npm

_Per ora non è stata fatta: i passaggi qui sotto servono quando vorrai pubblicarlo._

Il pacchetto si chiama **`@mattiavalerio/ui-kit`**: lo scope deve coincidere con il tuo **username npm**
(`mattiavalerio`). Se su npm hai un altro username, cambia lo scope in `package.json` e in
`src/theme/config.ts` (`PACKAGE_NAME`, usato nel codice generato dal Theme Builder).

**Automatica (consigliata)** con il workflow `.github/workflows/publish.yml`:

1. Su npmjs.com crea un *Granular Access Token* con permesso di pubblicazione sullo scope.
2. Su GitHub: Settings → Secrets and variables → Actions → **New repository secret** `NPM_TOKEN`.
3. Aggiorna la versione e crea la release:
   ```bash
   npm version minor        # 0.3.0 → 0.4.0, crea commit e tag v0.4.0
   git push --follow-tags
   ```
   poi su GitHub → Releases → *Draft a new release* sul tag `v0.4.0` → **Publish**.
   Il workflow controlla che tag e versione coincidano, esegue typecheck e build e pubblica.

**Manuale**:
```bash
npm login
npm run release:check    # typecheck + build + anteprima dei file pubblicati
npm publish --access public
```
