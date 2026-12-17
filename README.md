# @tuo-scope/ui

La mia libreria UI personale basata su [Material UI](https://mui.com/material-ui/) (v9):
un unico pacchetto con **tema custom** (chiaro/scuro) e **tutti i componenti standard** di MUI,
da installare in ogni progetto.

Lo stile è ispirato al template e-commerce Bazaar: colore principale quasi nero, grigi neutri,
ombre morbide, angoli 8/12px, input ampi, font Geist.

| Chiaro | Scuro |
|---|---|
| ![light](docs/demo-light.png) | ![dark](docs/demo-dark.png) |

## Demo dei componenti

**Online:** https://mattiavalerio.github.io/ui-kit/ (aggiornata automaticamente a ogni push su `main`
dal workflow `.github/workflows/demo-pages.yml`)

Nella cartella `demo/` c'è una piccola app React (Vite) che mostra **tutti i componenti** con il tema:
fondamenta (colori, tipografia, ombre), input, visualizzazione dati, feedback, superfici,
navigazione, layout, i componenti propri della libreria e una pagina d'esempio di un negozio.

```bash
npm install
npm run demo          # http://localhost:5173 — si aggiorna live mentre modifichi la libreria
npm run demo:build    # sito statico in demo/dist (pubblicabile ad es. su GitHub Pages)
```

La demo importa `@tuo-scope/ui` come un progetto vero; un alias in `demo/vite.config.ts`
la fa puntare ai sorgenti in `src/`, così non serve ricompilare la libreria.

## Cosa contiene

- **Tema custom** con design tokens in un solo file (`src/theme/tokens.ts`)
- **Modalità chiara/scura** con CSS variables (nessun flash al caricamento), segue il sistema operativo
- **Tutti i componenti MUI** riesportati: `import { Button, Card, TextField } from '@tuo-scope/ui'`
- **Estensioni del tema** tipizzate: variante `variant="soft"` per Button, colore `color="neutral"`
- **Componenti propri**: `UIProvider`, `ColorModeToggle`, `PageHeader`
- Build ESM + CJS + tipi TypeScript (tsup); React/MUI/Emotion restano _peer dependencies_

## Uso in un progetto

```bash
npm install @tuo-scope/ui @mui/material @emotion/react @emotion/styled
```

```tsx
// main.tsx
import { UIProvider } from '@tuo-scope/ui';

createRoot(document.getElementById('root')!).render(
  <UIProvider>
    <App />
  </UIProvider>,
);
```

```tsx
import { Button, Card, CardContent, TextField, PageHeader, ColorModeToggle } from '@tuo-scope/ui';

<PageHeader title="Clienti" actions={<Button variant="soft">Esporta</Button>} />
```

### Personalizzare il tema per un singolo progetto

```tsx
import { UIProvider, createAppTheme } from '@tuo-scope/ui';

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
| Colori, font, raggio, spaziatura | `src/theme/tokens.ts` |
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

## Pubblicazione

Rinomina prima `@tuo-scope` in `package.json` con il tuo scope (es. il tuo username npm).

**npm (pubblico):**
```bash
npm login
npm publish --access public
```

**GitHub Packages (privato):** in `package.json` aggiungi
`"publishConfig": { "registry": "https://npm.pkg.github.com" }` e lo scope deve essere il tuo utente GitHub.
Nei progetti che lo usano crea un `.npmrc` con:
```
@tuo-utente:registry=https://npm.pkg.github.com
```

**Senza registry:** installa direttamente da Git:
```bash
npm install github:tuo-utente/ui-kit
```
(in questo caso aggiungi `"prepare": "npm run build"` agli script, perché `dist/` non è nel repo.)

Ad ogni modifica: `npm version patch|minor|major` e poi `npm publish`.
