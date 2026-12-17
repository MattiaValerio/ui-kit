import { useState } from 'react';
import {
  Alert, Box, Button, Checkbox, Divider, FormControlLabel, Grid, IconButton, InputAdornment, LinearProgress, Link, Stack, Tab,
  Tabs, TextField, Typography,
} from '@mattiavalerio/ui-kit';
import VisibilityIcon from '@mui/icons-material/VisibilityOutlined';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOffOutlined';
import GoogleIcon from '@mui/icons-material/Google';
import AppleIcon from '@mui/icons-material/Apple';
import CheckIcon from '@mui/icons-material/CheckCircleOutlined';
import { go } from './shop';

function PasswordField({ label, value, onChange, error, helperText }: { label: string; value: string; onChange: (v: string) => void; error?: boolean; helperText?: string }) {
  const [show, setShow] = useState(false);
  return (
    <TextField label={label} type={show ? 'text' : 'password'} value={value} onChange={(e) => onChange(e.target.value)} error={error} helperText={helperText}
      slotProps={{ input: { endAdornment: (
        <InputAdornment position="end">
          <IconButton edge="end" aria-label={show ? 'Nascondi password' : 'Mostra password'} onClick={() => setShow(!show)}>{show ? <VisibilityOffIcon /> : <VisibilityIcon />}</IconButton>
        </InputAdornment>
      ) } }} />
  );
}

/** Forza della password: 0–4 */
const strength = (p: string) => [p.length >= 8, /[A-Z]/.test(p), /\d/.test(p), /[^A-Za-z0-9]/.test(p)].filter(Boolean).length;
const strengthLabel = ['Troppo corta', 'Debole', 'Discreta', 'Buona', 'Ottima'];
const strengthColor = ['error', 'error', 'warning', 'info', 'success'] as const;

export default function Auth() {
  const [tab, setTab] = useState<'login' | 'register'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [terms, setTerms] = useState(false);
  const [tried, setTried] = useState(false);
  const [loading, setLoading] = useState(false);
  const [ok, setOk] = useState(false);

  const emailErr = tried && !/^\S+@\S+\.\S+$/.test(email);
  const pwdErr = tried && (tab === 'login' ? password.length < 1 : strength(password) < 2);
  const nameErr = tried && tab === 'register' && name.trim().length < 2;
  const termsErr = tried && tab === 'register' && !terms;

  const submit = (e: React.FormEvent) => {
    e.preventDefault(); setTried(true);
    const valid = /^\S+@\S+\.\S+$/.test(email) && (tab === 'login' ? password.length > 0 : strength(password) >= 2 && name.trim().length >= 2 && terms);
    if (!valid) return;
    setLoading(true); setTimeout(() => { setLoading(false); setOk(true); }, 900);
  };
  const switchTab = (t: 'login' | 'register') => { setTab(t); setTried(false); setOk(false); };
  const s = strength(password);

  return (
    <Grid container sx={{ minHeight: '80vh', bgcolor: 'background.paper' }}>
      {/* Pannello del marchio */}
      <Grid size={{ xs: 12, md: 6 }} sx={(t) => ({
        display: { xs: 'none', md: 'flex' }, flexDirection: 'column', justifyContent: 'space-between', p: 6,
        bgcolor: 'primary.main', color: 'primary.contrastText',
        backgroundImage: `radial-gradient(circle at 20% 80%, ${t.alpha('#fff', 0.14)}, transparent 40%), radial-gradient(circle at 90% 10%, ${t.alpha('#fff', 0.1)}, transparent 35%)`,
      })}>
        <Typography variant="h5" sx={{ fontWeight: 800, color: 'inherit' }}>bottega.</Typography>
        <Box>
          <Typography variant="h2" sx={{ color: 'inherit', mb: 2 }}>Bentornato.</Typography>
          <Typography sx={{ opacity: 0.8, maxWidth: 420 }}>Accedi per seguire i tuoi ordini, salvare i preferiti e ricevere offerte riservate.</Typography>
          <Stack spacing={1.5} sx={{ mt: 4 }}>
            {['Spedizione gratuita sopra 99 €', 'Reso in 30 giorni', 'Assistenza dedicata'].map((t) => (
              <Stack key={t} direction="row" spacing={1} sx={{ alignItems: 'center' }}><CheckIcon fontSize="small" /><Typography>{t}</Typography></Stack>
            ))}
          </Stack>
        </Box>
        <Typography variant="body2" sx={{ opacity: 0.6 }}>© 2026 bottega</Typography>
      </Grid>

      {/* Modulo */}
      <Grid size={{ xs: 12, md: 6 }} sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', p: { xs: 3, md: 6 } }}>
        <Box component="form" noValidate onSubmit={submit} sx={{ width: 1, maxWidth: 420 }}>
          <Typography variant="h4" sx={{ mb: 0.5 }}>{tab === 'login' ? 'Accedi' : 'Crea un account'}</Typography>
          <Typography color="text.secondary" sx={{ mb: 3 }}>{tab === 'login' ? 'Inserisci le tue credenziali.' : 'Bastano pochi secondi.'}</Typography>
          <Tabs value={tab} onChange={(_, v) => switchTab(v)} variant="fullWidth" sx={{ mb: 3 }}>
            <Tab value="login" label="Accedi" /><Tab value="register" label="Registrati" />
          </Tabs>

          {ok && <Alert severity="success" sx={{ mb: 2 }} action={<Button color="inherit" size="small" onClick={() => go('showroom-profilo')}>Profilo</Button>}>
            {tab === 'login' ? 'Accesso eseguito (simulato).' : 'Account creato (simulato).'}
          </Alert>}

          <Stack spacing={2}>
            <Stack direction="row" spacing={1.5}>
              <Button variant="outlined" color="neutral" fullWidth startIcon={<GoogleIcon />}>Google</Button>
              <Button variant="outlined" color="neutral" fullWidth startIcon={<AppleIcon />}>Apple</Button>
            </Stack>
            <Divider><Typography variant="caption" color="text.secondary">oppure con email</Typography></Divider>
            {tab === 'register' && <TextField label="Nome e cognome" value={name} onChange={(e) => setName(e.target.value)} error={nameErr} helperText={nameErr ? 'Inserisci il nome' : undefined} />}
            <TextField label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} error={emailErr} helperText={emailErr ? 'Email non valida' : undefined} autoComplete="email" />
            <PasswordField label="Password" value={password} onChange={setPassword} error={pwdErr}
              helperText={pwdErr ? (tab === 'login' ? 'Inserisci la password' : 'Password troppo debole') : undefined} />
            {tab === 'register' && password && (
              <Box>
                <LinearProgress variant="determinate" value={(s / 4) * 100} color={strengthColor[s]} />
                <Typography variant="caption" color="text.secondary">Forza: {strengthLabel[s]} · 8+ caratteri, maiuscola, numero, simbolo</Typography>
              </Box>
            )}
            {tab === 'login' ? (
              <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'center' }}>
                <FormControlLabel control={<Checkbox defaultChecked />} label="Ricordami" />
                <Link href="#" variant="body2" underline="hover" onClick={(e) => e.preventDefault()}>Password dimenticata?</Link>
              </Stack>
            ) : (
              <FormControlLabel control={<Checkbox checked={terms} onChange={(e) => setTerms(e.target.checked)} />}
                label={<Typography variant="body2" color={termsErr ? 'error' : undefined}>Accetto termini e privacy</Typography>} />
            )}
            <Button type="submit" variant="contained" size="large" loading={loading}>{tab === 'login' ? 'Accedi' : 'Crea account'}</Button>
            <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'center' }}>
              {tab === 'login' ? 'Non hai un account? ' : 'Hai già un account? '}
              <Link component="button" type="button" variant="body2" onClick={() => switchTab(tab === 'login' ? 'register' : 'login')}>{tab === 'login' ? 'Registrati' : 'Accedi'}</Link>
            </Typography>
          </Stack>
        </Box>
      </Grid>
    </Grid>
  );
}
