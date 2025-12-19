import { useEffect, useState } from 'react'
import { Stack, TextField, Button, Paper, Typography, Snackbar, Alert } from '@mui/material'
import { apiGet, apiPost } from '../lib/api'

export default function SocialAdmin() {
  const [op, setOp] = useState({})
  const [ok, setOk] = useState('')
  async function cargar() { setOp(await apiGet('/opciones')) }
  useEffect(() => { cargar() }, [])
  async function guardar(clave, valor) { await apiPost(`/opciones/${clave}`, { valor }); setOk('Opciones guardadas'); await cargar() }
  return (
    <Stack spacing={2}>
      <Typography variant="h5">Redes Sociales</Typography>
      <Snackbar open={!!ok} autoHideDuration={3000} onClose={() => setOk('')} anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}>
        <Alert severity="success" onClose={() => setOk('')} sx={{ width: '100%' }}>{ok}</Alert>
      </Snackbar>
      <Paper sx={{ p: 2 }}>
        <Stack spacing={2}>
          {['facebook_url','instagram_url','youtube_url','twitter_url'].map((k) => (
            <Stack key={k} direction="row" spacing={2} alignItems="center">
              <TextField label={k} fullWidth value={op[k] || ''} onChange={e => setOp({ ...op, [k]: e.target.value })} />
              <Button variant="contained" onClick={() => guardar(k, op[k] || '')}>Guardar</Button>
            </Stack>
          ))}
        </Stack>
      </Paper>
    </Stack>
  )
}
