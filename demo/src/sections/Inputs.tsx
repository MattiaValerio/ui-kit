import { useState } from 'react';
import {
  Autocomplete, Button, ButtonGroup, Checkbox, Fab, FormControl, FormControlLabel, FormLabel, IconButton,
  InputAdornment, InputLabel, MenuItem, Radio, RadioGroup, Rating, Select, Slider, Stack, Switch, TextField,
  ToggleButton, ToggleButtonGroup, Typography,
} from '@mattiavalerio/ui-kit';
import { LoadingButton } from '../LoadingButton';
import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/DeleteOutlined';
import FavoriteIcon from '@mui/icons-material/FavoriteBorder';
import SearchIcon from '@mui/icons-material/Search';
import SendIcon from '@mui/icons-material/Send';
import FormatAlignLeftIcon from '@mui/icons-material/FormatAlignLeft';
import FormatAlignCenterIcon from '@mui/icons-material/FormatAlignCenter';
import FormatAlignRightIcon from '@mui/icons-material/FormatAlignRight';
import { Demo, Section } from '../Demo';

const colors = ['primary', 'secondary', 'info', 'success', 'warning', 'error', 'neutral'] as const;
const categories = ['Elettronica', 'Moda', 'Casa', 'Sport', 'Bellezza', 'Giocattoli'];

export default function Inputs() {
  const [align, setAlign] = useState('left');
  const [slider, setSlider] = useState<number[]>([20, 70]);
  return (
    <Section title="Input" description="Bottoni, campi di testo, selezioni e controlli">
      <Demo title="Button – varianti" full>
        <Stack spacing={2}>
          {(['contained', 'outlined', 'text', 'soft'] as const).map((variant) => (
            <Stack key={variant} direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap', alignItems: 'center' }}>
              <Typography variant="body2" color="text.secondary" sx={{ width: { xs: '100%', sm: 80 } }}>{variant}</Typography>
              {colors.map((c) => <Button key={c} variant={variant} color={c}>{c}</Button>)}
            </Stack>
          ))}
        </Stack>
      </Demo>
      <Demo title="Button – dimensioni, icone, stati">
        <Stack spacing={2}>
          <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
            <Button variant="contained" size="small">Small</Button>
            <Button variant="contained">Medium</Button>
            <Button variant="contained" size="large">Large</Button>
          </Stack>
          <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap' }}>
            <Button variant="contained" startIcon={<AddIcon />}>Aggiungi</Button>
            <Button variant="outlined" endIcon={<SendIcon />}>Invia</Button>
            <Button variant="soft" color="error" startIcon={<DeleteIcon />}>Elimina</Button>
          </Stack>
          <Stack direction="row" spacing={1}>
            <Button variant="contained" disabled>Disabled</Button>
            <LoadingButton />
          </Stack>
        </Stack>
      </Demo>
      <Demo title="ButtonGroup, IconButton, Fab">
        <Stack spacing={2}>
          <ButtonGroup variant="outlined"><Button>Uno</Button><Button>Due</Button><Button>Tre</Button></ButtonGroup>
          <Stack direction="row" spacing={1}>
            <IconButton aria-label="Preferiti"><FavoriteIcon /></IconButton>
            <IconButton color="error" aria-label="Elimina"><DeleteIcon /></IconButton>
            <Fab color="primary" size="small" aria-label="Aggiungi"><AddIcon /></Fab>
            <Fab color="secondary" size="medium" variant="extended"><AddIcon sx={{ mr: 1 }} />Nuovo</Fab>
          </Stack>
        </Stack>
      </Demo>
      <Demo title="ToggleButton">
        <ToggleButtonGroup value={align} exclusive onChange={(_, v) => v && setAlign(v)} size="small">
          <ToggleButton value="left" aria-label="Sinistra"><FormatAlignLeftIcon /></ToggleButton>
          <ToggleButton value="center" aria-label="Centro"><FormatAlignCenterIcon /></ToggleButton>
          <ToggleButton value="right" aria-label="Destra"><FormatAlignRightIcon /></ToggleButton>
        </ToggleButtonGroup>
      </Demo>
      <Demo title="TextField">
        <Stack spacing={2}>
          <TextField label="Nome" placeholder="Mario Rossi" />
          <TextField label="Email" error helperText="Indirizzo non valido" defaultValue="mario@" />
          <TextField
            label="Cerca"
            slotProps={{ input: { startAdornment: <InputAdornment position="start"><SearchIcon fontSize="small" /></InputAdornment> } }}
          />
          <Stack direction="row" spacing={2}>
            <TextField label="Small" size="small" />
            <TextField label="Disabilitato" disabled />
          </Stack>
          <TextField label="Note" multiline minRows={3} />
        </Stack>
      </Demo>
      <Demo title="Select e Autocomplete">
        <Stack spacing={2}>
          <FormControl fullWidth>
            <InputLabel id="cat">Categoria</InputLabel>
            <Select labelId="cat" label="Categoria" defaultValue="Moda">
              {categories.map((c) => <MenuItem key={c} value={c}>{c}</MenuItem>)}
            </Select>
          </FormControl>
          <Autocomplete options={categories} renderInput={(p) => <TextField {...p} label="Autocomplete" />} />
          <Autocomplete multiple options={categories} defaultValue={['Casa', 'Sport']} renderInput={(p) => <TextField {...p} label="Multiplo" />} />
        </Stack>
      </Demo>
      <Demo title="Checkbox, Radio, Switch">
        <Stack direction="row" spacing={4} useFlexGap sx={{ flexWrap: 'wrap' }}>
          <Stack>
            <FormControlLabel control={<Checkbox defaultChecked />} label="Selezionato" />
            <FormControlLabel control={<Checkbox />} label="Non selezionato" />
            <FormControlLabel control={<Checkbox indeterminate />} label="Indeterminato" />
          </Stack>
          <FormControl>
            <FormLabel>Spedizione</FormLabel>
            <RadioGroup defaultValue="std">
              <FormControlLabel value="std" control={<Radio />} label="Standard" />
              <FormControlLabel value="exp" control={<Radio />} label="Express" />
            </RadioGroup>
          </FormControl>
          <Stack>
            <FormControlLabel control={<Switch defaultChecked />} label="Notifiche" />
            <FormControlLabel control={<Switch color="info" />} label="Newsletter" />
          </Stack>
        </Stack>
      </Demo>
      <Demo title="Slider e Rating">
        <Stack spacing={3}>
          <Slider defaultValue={40} valueLabelDisplay="auto" />
          <Slider value={slider} onChange={(_, v) => setSlider(v as number[])} valueLabelDisplay="auto" color="secondary" />
          <Stack direction="row" spacing={3}>
            <Rating defaultValue={4} />
            <Rating defaultValue={3.5} precision={0.5} size="small" readOnly />
          </Stack>
        </Stack>
      </Demo>
    </Section>
  );
}
