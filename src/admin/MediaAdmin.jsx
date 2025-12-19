import { useEffect, useState } from 'react'
import { Stack, Paper, Typography, Button, ToggleButtonGroup, ToggleButton, Dialog, DialogTitle, DialogContent, DialogActions, TextField, Snackbar, Alert } from '@mui/material'
import { apiGet, apiUpload, apiDelete, apiPut } from '../lib/api'
import { API_URL } from '../config'

export default function MediaAdmin() {
  const [items, setItems] = useState([])
  const [subiendo, setSubiendo] = useState(false)
  const [filtro, setFiltro] = useState('imagenes')
  const [page, setPage] = useState(1)
  const perPage = 8
  const [renombrarOpen, setRenombrarOpen] = useState(false)
  const [pendiente, setPendiente] = useState({ file: null, nombre: '' })
  const [renombrarExistenteOpen, setRenombrarExistenteOpen] = useState(false)
  const [renombrarItem, setRenombrarItem] = useState(null)
  const [renombrarNombre, setRenombrarNombre] = useState('')
  const [ok, setOk] = useState('')
  async function cargar() {
    const data = await apiGet('/media')
    setItems(data)
  }
  useEffect(() => { cargar() }, [])
  async function subir(e) {
    const file = e.target.files?.[0]
    if (!file) return
    // Si es video/audio, pedir nombre antes de subir
    if (String(file.type).startsWith('video/') || String(file.type).startsWith('audio/')) {
      const base = file.name.replace(/\.[^.]+$/, '')
      setPendiente({ file, nombre: base })
      setRenombrarOpen(true)
      return
    }
    setSubiendo(true)
    try { await apiUpload('/media', file, { contexto: 'galeria' }); setOk('Archivo subido'); await cargar() } finally { setSubiendo(false) }
  }
  async function confirmarSubida() {
    if (!pendiente.file) { setRenombrarOpen(false); return }
    setRenombrarOpen(true)
    setSubiendo(true)
    try {
      await apiUpload('/media', { file: pendiente.file }, { nombre: pendiente.nombre, contexto: 'galeria' })
      setRenombrarOpen(false)
      setPendiente({ file: null, nombre: '' })
      setOk('Archivo subido')
      await cargar()
    } finally {
      setSubiendo(false)
    }
  }
  async function eliminar(id) { await apiDelete(`/media/${id}`); setOk('Archivo eliminado'); await cargar() }
  return (
    <Stack spacing={2}>
      <Typography variant="h5">Multimedia</Typography>
      <Snackbar open={!!ok} autoHideDuration={3000} onClose={() => setOk('')} anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}>
        <Alert severity="success" onClose={() => setOk('')} sx={{ width: '100%' }}>{ok}</Alert>
      </Snackbar>
      <Paper sx={{ p: 2 }}>
        <Stack direction="row" spacing={2} alignItems="center" justifyContent="space-between">
          <Button variant="contained" component="label" disabled={subiendo}>Subir archivo<input type="file" hidden onChange={subir} /></Button>
          <ToggleButtonGroup size="small" exclusive value={filtro} onChange={(e, v) => { if (v) { setFiltro(v); setPage(1) } }}>
            <ToggleButton value="imagenes">Imágenes</ToggleButton>
            <ToggleButton value="videos">Videos</ToggleButton>
            <ToggleButton value="audio">Audio</ToggleButton>
          </ToggleButtonGroup>
        </Stack>
      </Paper>
      {(() => {
        const filtrados = items.filter(i => (
          filtro === 'imagenes' ? String(i.tipo || '').startsWith('image/') :
          filtro === 'videos' ? String(i.tipo || '').startsWith('video/') :
          String(i.tipo || '').startsWith('audio/')
        ))
        const totalPages = Math.max(1, Math.ceil(filtrados.length / perPage))
        const paginaItems = filtrados.slice((page - 1) * perPage, page * perPage)
        return (
          <>
            <Typography variant="h6">{filtro === 'imagenes' ? 'Imágenes' : filtro === 'videos' ? 'Videos' : 'Audio'}</Typography>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
              {paginaItems.map(m => (
                <Paper key={m.id} sx={{ p: 2, display: 'flex', flexDirection: 'column', gap: 1 }}>
                  {String(m.tipo || '').startsWith('image/') && (
                    <img src={`${API_URL.replace('/api','')}/uploads/${m.ruta}`} alt={m.nombre_original} style={{ width: '100%', height: 120, objectFit: 'cover', borderRadius: 8 }} />
                  )}
                  <Typography variant="subtitle2" sx={{ mt: 1 }}>{m.nombre || m.nombre_original}</Typography>
                  <Typography variant="caption" color="text.secondary">{m.tipo}</Typography>
                  <Stack direction="row" spacing={1} sx={{ mt: 1 }}>
                    <Button size="small" href={`${API_URL.replace('/api','')}/uploads/${m.ruta}`} target="_blank">Ver</Button>
                    <Button size="small" onClick={() => { setRenombrarItem(m); setRenombrarNombre(m.nombre || m.nombre_original || ''); setRenombrarExistenteOpen(true) }}>Renombrar</Button>
                    <Button size="small" color="error" onClick={() => eliminar(m.id)}>Eliminar</Button>
                  </Stack>
                </Paper>
              ))}
            </div>
            {filtrados.length === 0 && (
              <Paper sx={{ p: 2 }}>
                <Typography color="text.secondary">Sin archivos</Typography>
              </Paper>
            )}
            {filtrados.length > perPage && (
              <Stack direction="row" spacing={1} justifyContent="center" sx={{ mt: 2 }}>
                <Button size="small" disabled={page === 1} onClick={() => setPage(p => Math.max(1, p - 1))}>Anterior</Button>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(n => (
                  <Button key={n} size="small" variant={n === page ? 'contained' : 'outlined'} onClick={() => setPage(n)}>{n}</Button>
                ))}
                <Button size="small" disabled={page >= totalPages} onClick={() => setPage(p => Math.min(totalPages, p + 1))}>Siguiente</Button>
              </Stack>
            )}
          </>
        )
      })()}
      <Dialog open={renombrarOpen} onClose={() => setRenombrarOpen(false)} fullWidth maxWidth="sm">
        <DialogTitle>Nombre para archivo</DialogTitle>
        <DialogContent dividers>
          <TextField label="Nombre" fullWidth value={pendiente.nombre} onChange={e => setPendiente(p => ({ ...p, nombre: e.target.value }))} />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => { setRenombrarOpen(false); setPendiente({ file: null, nombre: '' }) }}>Cancelar</Button>
          <Button variant="contained" onClick={confirmarSubida} disabled={subiendo}>Subir</Button>
        </DialogActions>
      </Dialog>
      <Dialog open={renombrarExistenteOpen} onClose={() => setRenombrarExistenteOpen(false)} fullWidth maxWidth="sm">
        <DialogTitle>Renombrar archivo</DialogTitle>
        <DialogContent dividers>
          <TextField label="Nombre" fullWidth value={renombrarNombre} onChange={e => setRenombrarNombre(e.target.value)} />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => { setRenombrarExistenteOpen(false); setRenombrarItem(null) }}>Cancelar</Button>
          <Button variant="contained" onClick={async () => { if (!renombrarItem) return; await apiPut(`/media/${renombrarItem.id}`, { nombre: renombrarNombre }); setRenombrarExistenteOpen(false); setRenombrarItem(null); setOk('Nombre actualizado'); await cargar() }}>Guardar</Button>
        </DialogActions>
      </Dialog>
    </Stack>
  )
}
