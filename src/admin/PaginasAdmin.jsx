import { useEffect, useState } from 'react'
import { Stack, TextField, Button, Paper, Typography, Alert, Snackbar } from '@mui/material'
import { apiGet, apiPost, apiPut, apiDelete } from '../lib/api'

export default function PaginasAdmin() {
  const [items, setItems] = useState([])
  const [form, setForm] = useState({ titulo: '', contenido: '', estado: 'borrador' })
  const [err, setErr] = useState('')
  const [ok, setOk] = useState('')
  async function cargar() { setItems(await apiGet('/paginas')) }
  useEffect(() => { cargar() }, [])
  async function crear() {
    try { await apiPost('/paginas', form); setForm({ titulo: '', contenido: '', estado: 'borrador' }); setOk('Página creada'); await cargar() } catch { setErr('No se pudo crear') }
  }
  async function publicar(id) { try { await apiPut(`/paginas/${id}`, { estado: 'publicado' }); setOk('Página publicada'); await cargar() } catch { setErr('No se pudo publicar') } }
  async function eliminar(id) { try { await apiDelete(`/paginas/${id}`); setOk('Página eliminada'); await cargar() } catch { setErr('No se pudo eliminar') } }
  return (
    <Stack spacing={2}>
      <Typography variant="h5">Páginas</Typography>
      <Snackbar open={!!ok} autoHideDuration={3000} onClose={() => setOk('')} anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}>
        <Alert severity="success" onClose={() => setOk('')} sx={{ width: '100%' }}>{ok}</Alert>
      </Snackbar>
      <Paper sx={{ p: 2 }}>
        <Stack spacing={2}>
          <TextField label="Título" value={form.titulo} onChange={e => setForm({ ...form, titulo: e.target.value })} />
          <TextField label="Contenido" multiline minRows={4} value={form.contenido} onChange={e => setForm({ ...form, contenido: e.target.value })} />
          <Stack direction="row" spacing={2}><Button variant="contained" onClick={crear}>Crear</Button></Stack>
        </Stack>
      </Paper>
      {err && <Alert severity="warning">{err}</Alert>}
      <Stack spacing={1}>
        {items.map(p => (
          <Paper key={p.id} sx={{ p: 2 }}>
            <Typography variant="subtitle1">{p.titulo} ({p.estado})</Typography>
            <Stack direction="row" spacing={1} mt={1}>
              <Button size="small" variant="outlined" onClick={() => publicar(p.id)}>Publicar</Button>
              <Button size="small" color="error" variant="outlined" onClick={() => eliminar(p.id)}>Eliminar</Button>
            </Stack>
          </Paper>
        ))}
      </Stack>
    </Stack>
  )
}
