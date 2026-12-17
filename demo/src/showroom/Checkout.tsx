import { useState, type ReactNode } from 'react';
import {
  Avatar, Box, Button, Card, CardContent, Checkbox, Container, Divider, EmptyState, FormControlLabel, Grid, MenuItem,
  Radio, RadioGroup, Stack, Step, StepLabel, Stepper, TextField, Typography,
} from '@mattiavalerio/ui-kit';
import CheckIcon from '@mui/icons-material/CheckCircleOutlined';
import CardIcon from '@mui/icons-material/CreditCardOutlined';
import WalletIcon from '@mui/icons-material/AccountBalanceWalletOutlined';
import BankIcon from '@mui/icons-material/AccountBalanceOutlined';
import LockIcon from '@mui/icons-material/LockOutlined';
import { ShopHeader } from './ShopHeader';
import { OrderSummary } from './Cart';
import { euro, go, ProductImage, useShop } from './shop';

const steps = ['Spedizione', 'Consegna', 'Pagamento', 'Riepilogo'];
const deliveries = [
  { id: 'standard', title: 'Standard', text: '3–5 giorni lavorativi', price: 'Gratis sopra 99 €' },
  { id: 'express', title: 'Express', text: 'Domani entro le 13', price: '9,90 €' },
  { id: 'pickup', title: 'Ritiro in negozio', text: 'Milano, Via Tortona 12', price: 'Gratis' },
];
const payments = [
  { id: 'card', title: 'Carta di credito', text: 'Visa, Mastercard, Amex', icon: CardIcon },
  { id: 'paypal', title: 'PayPal', text: 'Paga con il tuo account', icon: WalletIcon },
  { id: 'bank', title: 'Bonifico', text: 'Spedizione dopo l\'accredito', icon: BankIcon },
];

/** Opzione selezionabile in forma di card (radio) */
function OptionCard({ value, selected, title, text, extra, icon }: { value: string; selected: boolean; title: string; text: string; extra?: ReactNode; icon?: ReactNode }) {
  return (
    <Box component="label" sx={(t) => ({
      display: 'flex', alignItems: 'center', gap: 1.5, p: 2, cursor: 'pointer', borderRadius: 2, border: 1.5,
      borderColor: selected ? 'primary.main' : 'divider',
      bgcolor: selected ? t.alpha((t.vars ?? t).palette.primary.main, 0.05) : 'transparent',
      transition: 'border-color .15s, background-color .15s',
    })}>
      <Radio value={value} />
      {icon && <Avatar variant="rounded" sx={{ width: 40, height: 40 }}>{icon}</Avatar>}
      <Box sx={{ flex: 1 }}>
        <Typography variant="subtitle2">{title}</Typography>
        <Typography variant="body2" color="text.secondary">{text}</Typography>
      </Box>
      {extra && <Typography variant="body2" sx={{ fontWeight: 600 }}>{extra}</Typography>}
    </Box>
  );
}

export default function Checkout() {
  const shop = useShop();
  const [step, setStep] = useState(0);
  const [delivery, setDelivery] = useState('standard');
  const [payment, setPayment] = useState('card');
  const [address, setAddress] = useState({ name: 'Giulia Bianchi', email: 'giulia@esempio.it', street: 'Via Roma 24', city: 'Milano', zip: '20121', province: 'MI' });
  const [done, setDone] = useState<string | null>(null);
  const set = (k: keyof typeof address) => (e: React.ChangeEvent<HTMLInputElement>) => setAddress({ ...address, [k]: e.target.value });
  const valid = step !== 0 || (address.name && address.street && address.city && /^\d{5}$/.test(address.zip));

  if (done) {
    return (
      <Box sx={{ bgcolor: 'background.default', minHeight: '70vh' }}>
        <ShopHeader />
        <Container maxWidth="sm" sx={{ py: 8 }}>
          <Card>
            <EmptyState icon={<CheckIcon color="success" />} title="Ordine confermato!"
              description={<>Grazie {address.name.split(' ')[0]}! Il tuo ordine <b>{done}</b> è in preparazione. Ti abbiamo inviato una email a {address.email}.</>}
              action={<Stack direction="row" spacing={1.5}><Button variant="outlined" onClick={() => go('showroom-profilo')}>I miei ordini</Button><Button variant="contained" onClick={() => go('showroom-ecommerce')}>Torna al negozio</Button></Stack>} />
          </Card>
        </Container>
      </Box>
    );
  }

  return (
    <Box sx={{ bgcolor: 'background.default', pb: 8 }}>
      <ShopHeader />
      <Container maxWidth="lg" sx={{ pt: 4 }}>
        <Typography variant="h3" sx={{ mb: 3 }}>Checkout</Typography>
        <Stepper activeStep={step} alternativeLabel sx={{ mb: 4 }}>
          {steps.map((s) => <Step key={s}><StepLabel>{s}</StepLabel></Step>)}
        </Stepper>
        <Grid container spacing={3}>
          <Grid size={{ xs: 12, md: 8 }}>
            <Card>
              <CardContent sx={{ p: { md: 4 } }}>
                {step === 0 && (
                  <>
                    <Typography variant="h6" sx={{ mb: 2.5 }}>Indirizzo di spedizione</Typography>
                    <Grid container spacing={2}>
                      <Grid size={{ xs: 12, sm: 6 }}><TextField label="Nome e cognome" value={address.name} onChange={set('name')} required /></Grid>
                      <Grid size={{ xs: 12, sm: 6 }}><TextField label="Email" type="email" value={address.email} onChange={set('email')} required /></Grid>
                      <Grid size={12}><TextField label="Indirizzo" value={address.street} onChange={set('street')} required /></Grid>
                      <Grid size={{ xs: 12, sm: 5 }}><TextField label="Città" value={address.city} onChange={set('city')} required /></Grid>
                      <Grid size={{ xs: 6, sm: 3 }}><TextField label="CAP" value={address.zip} onChange={set('zip')} required error={!!address.zip && !/^\d{5}$/.test(address.zip)} helperText={address.zip && !/^\d{5}$/.test(address.zip) ? '5 cifre' : ' '} /></Grid>
                      <Grid size={{ xs: 6, sm: 4 }}>
                        <TextField select label="Provincia" value={address.province} onChange={set('province')}>
                          {['MI', 'RM', 'TO', 'NA', 'BO', 'FI', 'VE'].map((p) => <MenuItem key={p} value={p}>{p}</MenuItem>)}
                        </TextField>
                      </Grid>
                    </Grid>
                    <FormControlLabel sx={{ mt: 1 }} control={<Checkbox defaultChecked />} label="Usa lo stesso indirizzo per la fatturazione" />
                  </>
                )}
                {step === 1 && (
                  <>
                    <Typography variant="h6" sx={{ mb: 2.5 }}>Metodo di consegna</Typography>
                    <RadioGroup value={delivery} onChange={(e) => setDelivery(e.target.value)}>
                      <Stack spacing={1.5}>{deliveries.map((d) => <OptionCard key={d.id} value={d.id} selected={delivery === d.id} title={d.title} text={d.text} extra={d.price} />)}</Stack>
                    </RadioGroup>
                  </>
                )}
                {step === 2 && (
                  <>
                    <Typography variant="h6" sx={{ mb: 2.5 }}>Pagamento</Typography>
                    <RadioGroup value={payment} onChange={(e) => setPayment(e.target.value)}>
                      <Stack spacing={1.5}>{payments.map((p) => <OptionCard key={p.id} value={p.id} selected={payment === p.id} title={p.title} text={p.text} icon={<p.icon fontSize="small" />} />)}</Stack>
                    </RadioGroup>
                    {payment === 'card' && (
                      <Grid container spacing={2} sx={{ mt: 1 }}>
                        <Grid size={12}><TextField label="Numero carta" placeholder="1234 5678 9012 3456" /></Grid>
                        <Grid size={{ xs: 12, sm: 6 }}><TextField label="Intestatario" defaultValue={address.name} /></Grid>
                        <Grid size={{ xs: 6, sm: 3 }}><TextField label="Scadenza" placeholder="MM/AA" /></Grid>
                        <Grid size={{ xs: 6, sm: 3 }}><TextField label="CVC" placeholder="123" /></Grid>
                      </Grid>
                    )}
                    <Stack direction="row" spacing={1} sx={{ alignItems: 'center', mt: 2, color: 'text.secondary' }}>
                      <LockIcon fontSize="small" /><Typography variant="caption">Pagamento simulato: nessun dato viene inviato.</Typography>
                    </Stack>
                  </>
                )}
                {step === 3 && (
                  <>
                    <Typography variant="h6" sx={{ mb: 2.5 }}>Controlla e conferma</Typography>
                    <Grid container spacing={2}>
                      {[
                        ['Spedizione', `${address.name}\n${address.street}\n${address.zip} ${address.city} (${address.province})`],
                        ['Consegna', deliveries.find((d) => d.id === delivery)!.title],
                        ['Pagamento', payments.find((p) => p.id === payment)!.title],
                      ].map(([t, v], i) => (
                        <Grid key={t} size={{ xs: 12, sm: 4 }}>
                          <Box sx={{ p: 2, border: 1, borderColor: 'divider', borderRadius: 2, height: 1 }}>
                            <Stack direction="row" sx={{ justifyContent: 'space-between', mb: 0.5 }}>
                              <Typography variant="overline" color="text.secondary">{t}</Typography>
                              <Button size="small" onClick={() => setStep(i)} sx={{ minWidth: 0, p: 0 }}>Modifica</Button>
                            </Stack>
                            <Typography variant="body2" sx={{ whiteSpace: 'pre-line' }}>{v}</Typography>
                          </Box>
                        </Grid>
                      ))}
                    </Grid>
                    <Divider sx={{ my: 3 }} />
                    <Stack spacing={1.5}>
                      {shop.cart.map(({ product: p, qty }) => (
                        <Stack key={p.id} direction="row" spacing={2} sx={{ alignItems: 'center' }}>
                          <Box sx={{ width: 48, height: 48, borderRadius: 1.5, overflow: 'hidden' }}><ProductImage product={p} size={24} /></Box>
                          <Typography variant="body2" sx={{ flex: 1 }}>{p.name} × {qty}</Typography>
                          <Typography variant="body2" sx={{ fontWeight: 600 }}>{euro(p.price * qty)}</Typography>
                        </Stack>
                      ))}
                    </Stack>
                    <FormControlLabel sx={{ mt: 2 }} control={<Checkbox defaultChecked />} label="Accetto i termini di vendita" />
                  </>
                )}
                <Stack direction="row" sx={{ justifyContent: 'space-between', mt: 4 }}>
                  <Button disabled={step === 0} onClick={() => setStep(step - 1)}>Indietro</Button>
                  {step < steps.length - 1
                    ? <Button variant="contained" disabled={!valid} onClick={() => setStep(step + 1)}>Continua</Button>
                    : <Button variant="contained" disabled={!shop.cart.length} onClick={() => { setDone(`#${Math.floor(10000 + Math.random() * 89999)}`); shop.clear(); }}>Conferma ordine</Button>}
                </Stack>
              </CardContent>
            </Card>
          </Grid>
          <Grid size={{ xs: 12, md: 4 }}>
            <OrderSummary />
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
