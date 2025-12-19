import { useEffect, useState } from 'react'
import { Stack, TextField, Button, Paper, Typography, Alert, Dialog, DialogTitle, DialogContent, DialogActions, MenuItem, Chip, Avatar, Snackbar, InputAdornment, IconButton } from '@mui/material'
import { CalendarMonth } from '@mui/icons-material'
import { apiGet, apiPost, apiDelete, apiPut, apiUpload } from '../lib/api'
import { API_URL } from '../config'

export default function EventosAdmin() {
  const [items, setItems] = useState([])
  const [categorias, setCategorias] = useState([])
  const [page, setPage] = useState(1)
  const perPage = 4
  const [err, setErr] = useState('')
  const [ok, setOk] = useState('')
  const [form, setForm] = useState({ titulo: '', descripcion: '', fecha_inicio: '', fecha_fin: '', lugar: '', categoria: '', imagen: '' })
  const [editOpen, setEditOpen] = useState(false)
  const [edit, setEdit] = useState({ id: null, titulo: '', descripcion: '', fecha_inicio: '', fecha_fin: '', lugar: '', categoria: '', imagen: '' })

  async function cargar() {
    const [evs, cats] = await Promise.all([
      apiGet('/eventos'),
      apiGet('/categorias'),
    ])
    setItems(evs)
    setCategorias(cats)
    setPage(1)
  }
  useEffect(() => { cargar() }, [])

  async function crear() {
    try {
      await apiPost('/eventos', form)
      setForm({ titulo: '', descripcion: '', fecha_inicio: '', fecha_fin: '', lugar: '', categoria: '', imagen: '' })
      setOk('Evento creado')
      await cargar()
    } catch {
      setErr('No se pudo crear')
    }
  }

  async function eliminar(id) {
    try { await apiDelete(`/eventos/${id}`); setOk('Evento eliminado'); await cargar() } catch { setErr('No se pudo eliminar') }
  }

  function abrirEditar(ev) {
    setEdit({ id: ev.id, titulo: ev.titulo || '', descripcion: ev.descripcion || '', fecha_inicio: ev.fecha_inicio ? ev.fecha_inicio.replace('Z','') : '', fecha_fin: ev.fecha_fin ? ev.fecha_fin.replace('Z','') : '', lugar: ev.lugar || '', categoria: ev.categoria || '', imagen: ev.imagen || '' })
    setEditOpen(true)
  }

  async function guardarEdicion() {
    try {
      await apiPut(`/eventos/${edit.id}`, { titulo: edit.titulo, descripcion: edit.descripcion, fecha_inicio: edit.fecha_inicio || null, fecha_fin: edit.fecha_fin || null, lugar: edit.lugar, categoria: edit.categoria, imagen: edit.imagen })
      setEditOpen(false)
      setOk('Evento actualizado')
      await cargar()
    } catch {
      setErr('No se pudo actualizar')
    }
  }

  async function subirImagenCrear(e) {
    const file = e.target.files?.[0]
    if (!file) return
    try {
      const res = await apiUpload('/media', file, { contexto: 'sistema' })
      setForm(f => ({ ...f, imagen: res.ruta }))
      setOk('Imagen subida')
    } catch {
      setErr('No se pudo subir imagen')
    }
  }

  async function subirImagenEditar(e) {
    const file = e.target.files?.[0]
    if (!file) return
    try {
      const res = await apiUpload('/media', file, { contexto: 'sistema' })
      setEdit(s => ({ ...s, imagen: res.ruta }))
      setOk('Imagen subida')
    } catch {
      setErr('No se pudo subir imagen')
    }
  }

  return (
    <Stack spacing={2}>
      <Typography variant="h5">Eventos</Typography>
      <Snackbar open={!!ok} autoHideDuration={3000} onClose={() => setOk('')} anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}>
        <Alert severity="success" onClose={() => setOk('')} sx={{ width: '100%' }}>{ok}</Alert>
      </Snackbar>
      <Paper sx={{ p: 2 }}>
        <Stack spacing={2}>
          <TextField label="Título" value={form.titulo} onChange={e => setForm({ ...form, titulo: e.target.value })} fullWidth />
          <TextField label="Descripción" value={form.descripcion} onChange={e => setForm({ ...form, descripcion: e.target.value })} multiline minRows={3} fullWidth />
          <Stack direction="row" spacing={2}>
            <TextField 
                label="Inicio" 
                type="datetime-local" 
                value={form.fecha_inicio} 
                onChange={e => setForm({ ...form, fecha_inicio: e.target.value })} 
                InputLabelProps={{ shrink: true }} 
                InputProps={{
                    endAdornment: (
                        <InputAdornment position="end">
                            <IconButton onClick={(e) => {
                                const input = e.currentTarget.closest('.MuiFormControl-root')?.querySelector('input')
                                if(input && input.showPicker) input.showPicker()
                            }} edge="end">
                                <CalendarMonth />
                            </IconButton>
                        </InputAdornment>
                    )
                }}
            />
            <TextField 
                label="Fin" 
                type="datetime-local" 
                value={form.fecha_fin} 
                onChange={e => setForm({ ...form, fecha_fin: e.target.value })} 
                InputLabelProps={{ shrink: true }} 
                InputProps={{
                    endAdornment: (
                        <InputAdornment position="end">
                            <IconButton onClick={(e) => {
                                const input = e.currentTarget.closest('.MuiFormControl-root')?.querySelector('input')
                                if(input && input.showPicker) input.showPicker()
                            }} edge="end">
                                <CalendarMonth />
                            </IconButton>
                        </InputAdornment>
                    )
                }}
            />
            <TextField label="Lugar" value={form.lugar} onChange={e => setForm({ ...form, lugar: e.target.value })} sx={{ minWidth: 280, flex: 1 }} />
            <TextField select label="Categoría" value={form.categoria} onChange={e => setForm({ ...form, categoria: e.target.value })} sx={{ minWidth: 220 }}>
              {categorias.map(c => (<MenuItem key={c.id} value={c.nombre}>{c.nombre}</MenuItem>))}
            </TextField>
          </Stack>
          <Stack direction="row" spacing={2} alignItems="center">
            <Button component="label" variant="outlined">Subir imagen<input type="file" hidden accept="image/*" onChange={subirImagenCrear} /></Button>
            {form.imagen && (
              <img alt="imagen" src={`${API_URL.replace('/api','')}/uploads/${form.imagen}`} style={{ height: 48, borderRadius: 8 }} />
            )}
          </Stack>
          <Stack direction="row" spacing={2}><Button variant="contained" onClick={crear}>Crear Evento</Button></Stack>
        </Stack>
      </Paper>
      {err && <Alert severity="warning">{err}</Alert>}
      {(() => {
        const totalPages = Math.ceil(items.length / perPage)
        const start = (page - 1) * perPage
        const paged = items.slice(start, start + perPage)
        return (
          <>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 16 }}>
              {paged.map(ev => (
                <div key={ev.id}>
                  <Paper sx={{ p: 2, display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Stack sx={{ flex: 1 }} spacing={0.5}>
                      <Stack direction="row" alignItems="center" justifyContent="space-between">
                        <Chip size="small" label={ev.categoria || 'Sin categoría'} />
                        <Typography variant="caption" color="text.secondary">{new Date(ev.fecha_inicio || Date.now()).toLocaleString()}</Typography>
                      </Stack>
                      <Typography variant="subtitle1" fontWeight={700}>{ev.titulo}</Typography>
                      {ev.descripcion && <Typography variant="body2" color="text.secondary">{String(ev.descripcion).slice(0, 160)}{String(ev.descripcion).length > 160 ? '…' : ''}</Typography>}
                      <Stack direction="row" spacing={1} sx={{ mt: 1 }}>
                        <Button size="small" variant="outlined" onClick={() => abrirEditar(ev)}>Editar</Button>
                        <Button size="small" color="error" variant="outlined" onClick={() => eliminar(ev.id)}>Eliminar</Button>
                      </Stack>
                    </Stack>
                    <Avatar variant="rounded" src={ev.imagen ? `${API_URL.replace('/api','')}/uploads/${ev.imagen}` : undefined} alt={ev.titulo} sx={{ width: 100, height: 100, borderRadius: 4 }} />
                  </Paper>
                </div>
              ))}
            </div>
            {items.length > perPage && (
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

      <Dialog open={editOpen} onClose={() => setEditOpen(false)} fullWidth maxWidth="md">
        <DialogTitle>Editar evento</DialogTitle>
        <DialogContent dividers>
          <Stack spacing={2}>
            <TextField label="Título" value={edit.titulo} onChange={e => setEdit(s => ({ ...s, titulo: e.target.value }))} fullWidth />
            <TextField label="Descripción" value={edit.descripcion} onChange={e => setEdit(s => ({ ...s, descripcion: e.target.value }))} multiline minRows={3} fullWidth />
            <Stack direction="row" spacing={2}>
              <TextField 
                  label="Inicio" 
                  type="datetime-local" 
                  value={edit.fecha_inicio} 
                  onChange={e => setEdit(s => ({ ...s, fecha_inicio: e.target.value }))} 
                  InputLabelProps={{ shrink: true }} 
                  InputProps={{
                      endAdornment: (
                          <InputAdornment position="end">
                              <IconButton onClick={(e) => {
                                  const input = e.currentTarget.closest('.MuiFormControl-root')?.querySelector('input')
                                  if(input && input.showPicker) input.showPicker()
                              }} edge="end">
                                  <CalendarMonth />
                              </IconButton>
                          </InputAdornment>
                      )
                  }}
              />
              <TextField 
                  label="Fin" 
                  type="datetime-local" 
                  value={edit.fecha_fin} 
                  onChange={e => setEdit(s => ({ ...s, fecha_fin: e.target.value }))} 
                  InputLabelProps={{ shrink: true }} 
                  InputProps={{
                      endAdornment: (
                          <InputAdornment position="end">
                              <IconButton onClick={(e) => {
                                  const input = e.currentTarget.closest('.MuiFormControl-root')?.querySelector('input')
                                  if(input && input.showPicker) input.showPicker()
                              }} edge="end">
                                  <CalendarMonth />
                              </IconButton>
                          </InputAdornment>
                      )
                  }}
              />
              <TextField label="Lugar" value={edit.lugar} onChange={e => setEdit(s => ({ ...s, lugar: e.target.value }))} sx={{ minWidth: 280, flex: 1 }} />
              <TextField select label="Categoría" value={edit.categoria} onChange={e => setEdit(s => ({ ...s, categoria: e.target.value }))} sx={{ minWidth: 220 }}>
                {categorias.map(c => (<MenuItem key={c.id} value={c.nombre}>{c.nombre}</MenuItem>))}
              </TextField>
            </Stack>
            <Stack direction="row" spacing={2} alignItems="center">
              <Button component="label" variant="outlined">Subir imagen<input type="file" hidden accept="image/*" onChange={subirImagenEditar} /></Button>
              {edit.imagen && (
                <img alt="imagen" src={`${API_URL.replace('/api','')}/uploads/${edit.imagen}`} style={{ height: 48, borderRadius: 8 }} />
              )}
            </Stack>
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setEditOpen(false)}>Cancelar</Button>
          <Button variant="contained" onClick={guardarEdicion}>Guardar</Button>
        </DialogActions>
      </Dialog>
    </Stack>
  )
}
