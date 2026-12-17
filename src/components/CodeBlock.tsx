import { useState, type ReactNode } from 'react';
import Box, { type BoxProps } from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import Stack from '@mui/material/Stack';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';
import { CheckIcon, CopyIcon } from './icons';

/** Palette scura fissa (nero + grigi), leggibile sia in tema chiaro sia scuro */
const syntax = {
  bg: '#141414',
  header: '#1C1C1C',
  border: 'rgba(255,255,255,0.08)',
  text: '#E5E5E5',
  lineNo: '#5C5C5C',
  keyword: '#FF7B72',
  string: '#A5D6FF',
  number: '#79C0FF',
  comment: '#8B8B8B',
  tag: '#7EE787',
  prop: '#D2A8FF',
  fn: '#FFA657',
  punct: '#A3A3A3',
};

const KEYWORDS = new Set(['import', 'from', 'export', 'const', 'let', 'var', 'function', 'return', 'type', 'interface', 'default', 'as', 'new', 'if', 'else', 'true', 'false', 'null', 'undefined', 'extends', 'async', 'await']);

/** Tokenizer minimale per TS/TSX/JS/JSON: sufficiente per esempi e codice generato */
const TOKEN = /(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|('(?:\\.|[^'\\\n])*'|"(?:\\.|[^"\\\n])*"|`(?:\\.|[^`\\])*`)|(<\/?[A-Za-z][\w.]*|\/?>)|(\b\d+(?:\.\d+)?\b)|([A-Za-z_$][\w$]*)(?=\s*:)|([A-Za-z_$][\w$]*)(?=\s*\()|([A-Za-z_$][\w$]*)|([{}()[\];,.=:?<>+\-*/!&|])/g;

function highlight(code: string): ReactNode[] {
  const out: ReactNode[] = [];
  let last = 0;
  let i = 0;
  const push = (text: string, color?: string) => out.push(color ? <span key={i++} style={{ color }}>{text}</span> : text);
  for (const m of code.matchAll(TOKEN)) {
    if (m.index! > last) push(code.slice(last, m.index));
    const [t, comment, str, tag, num, prop, fn, word, punct] = m;
    if (comment) push(t, syntax.comment);
    else if (str) push(t, syntax.string);
    else if (tag) push(t, syntax.tag);
    else if (num) push(t, syntax.number);
    else if (prop) push(t, KEYWORDS.has(prop) ? syntax.keyword : syntax.prop);
    else if (fn) push(t, KEYWORDS.has(fn) ? syntax.keyword : syntax.fn);
    else if (word) push(t, KEYWORDS.has(word) ? syntax.keyword : /^[A-Z]/.test(word) ? syntax.tag : undefined);
    else if (punct) push(t, syntax.punct);
    last = m.index! + t.length;
  }
  if (last < code.length) push(code.slice(last));
  return out;
}

export interface CodeBlockProps extends Omit<BoxProps, 'children'> {
  code: string;
  /** Nome file o linguaggio mostrato nell'intestazione (es. "AppThemeProvider.tsx") */
  title?: string;
  /** Mostra i numeri di riga (default true) */
  lineNumbers?: boolean;
  /** Altezza massima prima dello scroll */
  maxHeight?: number | string;
  /** Azioni extra nell'intestazione (es. un pulsante di download) */
  actions?: ReactNode;
}

/** Blocco di codice con evidenziazione della sintassi, numeri di riga e pulsante copia. */
export function CodeBlock({ code, title, lineNumbers = true, maxHeight = 480, actions, sx, ...props }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);
  const lines = code.replace(/\n$/, '').split('\n');
  const copy = async () => {
    await navigator.clipboard?.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };
  return (
    <Box {...props} sx={{ bgcolor: syntax.bg, color: syntax.text, borderRadius: 2, border: `1px solid ${syntax.border}`, overflow: 'hidden', ...sx }}>
      <Stack direction="row" sx={{ px: 2, py: 1, alignItems: 'center', bgcolor: syntax.header, borderBottom: `1px solid ${syntax.border}`, gap: 1 }}>
        <Stack direction="row" spacing={0.75} sx={{ mr: 1 }} aria-hidden>
          {['#FF5F57', '#FEBC2E', '#28C840'].map((c) => <Box key={c} sx={{ width: 10, height: 10, borderRadius: '50%', bgcolor: c, opacity: 0.85 }} />)}
        </Stack>
        <Typography variant="caption" sx={{ flex: 1, color: syntax.punct, fontFamily: 'ui-monospace, Menlo, monospace' }}>{title}</Typography>
        {actions}
        <Tooltip title={copied ? 'Copiato!' : 'Copia'}>
          <IconButton size="small" onClick={copy} aria-label="Copia codice" sx={{ color: copied ? syntax.tag : syntax.punct, '&:hover': { color: syntax.text, bgcolor: 'rgba(255,255,255,0.06)' } }}>
            {copied ? <CheckIcon fontSize="small" /> : <CopyIcon fontSize="small" />}
          </IconButton>
        </Tooltip>
      </Stack>
      <Box component="pre" sx={{
        m: 0, py: 1.5, maxHeight, overflow: 'auto', fontSize: 13, lineHeight: 1.65,
        fontFamily: '"Geist Mono", ui-monospace, "SF Mono", Menlo, Consolas, monospace',
        // sfondo sempre scuro: cursore chiaro (spessore dalle scrollbar globali del tema)
        '&::-webkit-scrollbar-thumb': { backgroundColor: 'rgba(255,255,255,0.18)' },
        '&::-webkit-scrollbar-thumb:hover': { backgroundColor: 'rgba(255,255,255,0.32)' },
        '@supports not selector(::-webkit-scrollbar)': { scrollbarColor: 'rgba(255,255,255,0.18) transparent', scrollbarWidth: 'thin' },
      }}>
        <Box component="code" sx={{ display: 'table', minWidth: 1 }}>
          {lines.map((line, n) => (
            <Box key={n} sx={{ display: 'table-row' }}>
              {lineNumbers && (
                <Box component="span" aria-hidden sx={{ display: 'table-cell', textAlign: 'right', pl: 2, pr: 2, color: syntax.lineNo, userSelect: 'none', width: '1%' }}>{n + 1}</Box>
              )}
              <Box component="span" sx={{ display: 'table-cell', pr: 3, pl: lineNumbers ? 0 : 2, whiteSpace: 'pre' }}>{highlight(line)}{'\n'}</Box>
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
}
