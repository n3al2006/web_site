import { useEffect, useState } from 'react'
import { Stack, TextField, Button, Paper, Typography, Alert, Dialog, DialogTitle, DialogContent, DialogActions, MenuItem, Snackbar, Avatar } from '@mui/material'
import { apiGet, apiPost, apiDelete, apiPut, apiUpload } from '../lib/api'
import { API_URL, BACKEND_URL } from '../config'

export default function EquipoAdmin() {
  const [items, setItems] = useState([])
  const [err, setErr] = useState('')
  const [ok, setOk] = useState('')
  const [form, setForm] = useState({ nombre: '', apellido: '', cargo: '', descripcion: '', telefono: '', correo: '', foto: '', activo: true })
  const [editOpen, setEditOpen] = useState(false)
  const [edit, setEdit] = useState({ id: null, nombre: '', apellido: '', cargo: '', descripcion: '', telefono: '', correo: '', foto: '', activo: true })

  async function cargar() {
    try {
        const data = await apiGet('/equipo')
        setItems(data)
    } catch {
        setErr('Error cargando equipo')
    }
  }
  useEffect(() => { cargar() }, [])

  async function crear() {
    try {
      await apiPost('/equipo', form)
      setForm({ nombre: '', apellido: '', cargo: '', descripcion: '', telefono: '', correo: '', foto: '', activo: true })
      setOk('Miembro creado')
      await cargar()
    } catch {
      setErr('No se pudo crear')
    }
  }

  async function eliminar(id) {
    if (!window.confirm('¿Seguro de eliminar este miembro?')) return
    try { await apiDelete(`/equipo/${id}`); setOk('Miembro eliminado'); await cargar() } catch { setErr('No se pudo eliminar') }
  }

  function abrirEditar(item) {
    setEdit({ ...item })
    setEditOpen(true)
  }

  async function guardarEdicion() {
    try {
      await apiPut(`/equipo/${edit.id}`, edit)
      setEditOpen(false)
      setOk('Miembro actualizado')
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
      setForm(f => ({ ...f, foto: res.ruta }))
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
      setEdit(s => ({ ...s, foto: res.ruta }))
      setOk('Imagen subida')
    } catch {
      setErr('No se pudo subir imagen')
    }
  }

  return (
    <Stack spacing={3}>
      <Typography variant="h5">Equipo Pastoral</Typography>
      <Snackbar open={!!ok} autoHideDuration={3000} onClose={() => setOk('')} anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}>
        <Alert severity="success" onClose={() => setOk('')} sx={{ width: '100%' }}>{ok}</Alert>
      </Snackbar>
      <Snackbar open={!!err} autoHideDuration={3000} onClose={() => setErr('')} anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}>
        <Alert severity="error" onClose={() => setErr('')} sx={{ width: '100%' }}>{err}</Alert>
      </Snackbar>

      {/* Formulario Crear */}
      <Paper sx={{ p: 3 }}>
        <Typography variant="h6" mb={2}>Nuevo Miembro</Typography>
        <Stack spacing={2}>
            <Stack direction={{ xs: 'column', md: 'row' }} spacing={2}>
                <TextField label="Nombre" value={form.nombre} onChange={e => setForm({ ...form, nombre: e.target.value })} fullWidth required />
                <TextField label="Apellido" value={form.apellido} onChange={e => setForm({ ...form, apellido: e.target.value })} fullWidth required />
            </Stack>
            <Stack direction={{ xs: 'column', md: 'row' }} spacing={2}>
                <TextField label="Cargo" value={form.cargo} onChange={e => setForm({ ...form, cargo: e.target.value })} fullWidth required />
                <TextField label="Teléfono" value={form.telefono} onChange={e => setForm({ ...form, telefono: e.target.value })} fullWidth />
                <TextField label="Correo" value={form.correo} onChange={e => setForm({ ...form, correo: e.target.value })} fullWidth />
            </Stack>
            <TextField label="Descripción" value={form.descripcion} onChange={e => setForm({ ...form, descripcion: e.target.value })} multiline rows={3} fullWidth />
            
            <Stack direction="row" alignItems="center" spacing={2}>
                <Button variant="outlined" component="label">
                    Subir Foto
                    <input hidden type="file" onChange={subirImagenCrear} />
                </Button>
                {form.foto && <Avatar src={`${BACKEND_URL}/uploads/${form.foto}`} />}
            </Stack>

            <Button variant="contained" onClick={crear} sx={{ alignSelf: 'start' }}>Crear Miembro</Button>
        </Stack>
      </Paper>

      {/* Listado */}
      <Stack spacing={2}>
        {items.map(item => (
            <Paper key={item.id} sx={{ p: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Stack direction="row" spacing={2} alignItems="center">
                    <Avatar src={item.foto ? `${BACKEND_URL}/uploads/${item.foto}` : null} sx={{ width: 56, height: 56 }} />
                    <Stack>
                        <Typography variant="subtitle1" fontWeight="bold">{item.nombre} {item.apellido}</Typography>
                        <Typography variant="body2" color="text.secondary">{item.cargo}</Typography>
                        <Typography variant="caption">{item.correo} - {item.telefono}</Typography>
                    </Stack>
                </Stack>
                <Stack direction="row" spacing={1}>
                    <Button variant="outlined" size="small" onClick={() => abrirEditar(item)}>Editar</Button>
                    <Button variant="outlined" color="error" size="small" onClick={() => eliminar(item.id)}>Eliminar</Button>
                </Stack>
            </Paper>
        ))}
      </Stack>

      {/* Dialogo Editar */}
      <Dialog open={editOpen} onClose={() => setEditOpen(false)} maxWidth="md" fullWidth>
        <DialogTitle>Editar Miembro</DialogTitle>
        <DialogContent>
            <Stack spacing={2} sx={{ mt: 1 }}>
                <Stack direction={{ xs: 'column', md: 'row' }} spacing={2}>
                    <TextField label="Nombre" value={edit.nombre} onChange={e => setEdit({ ...edit, nombre: e.target.value })} fullWidth />
                    <TextField label="Apellido" value={edit.apellido} onChange={e => setEdit({ ...edit, apellido: e.target.value })} fullWidth />
                </Stack>
                <Stack direction={{ xs: 'column', md: 'row' }} spacing={2}>
                    <TextField label="Cargo" value={edit.cargo} onChange={e => setEdit({ ...edit, cargo: e.target.value })} fullWidth />
                    <TextField label="Teléfono" value={edit.telefono} onChange={e => setEdit({ ...edit, telefono: e.target.value })} fullWidth />
                    <TextField label="Correo" value={edit.correo} onChange={e => setEdit({ ...edit, correo: e.target.value })} fullWidth />
                </Stack>
                <TextField label="Descripción" value={edit.descripcion} onChange={e => setEdit({ ...edit, descripcion: e.target.value })} multiline rows={3} fullWidth />
                <Stack direction="row" alignItems="center" spacing={2}>
                    <Button variant="outlined" component="label">
                        Cambiar Foto
                        <input hidden type="file" onChange={subirImagenEditar} />
                    </Button>
                    {edit.foto && <Avatar src={`${BACKEND_URL}/uploads/${edit.foto}`} />}
                </Stack>
                <TextField select label="Estado" value={edit.activo ? 'activo' : 'inactivo'} onChange={e => setEdit({ ...edit, activo: e.target.value === 'activo' })} fullWidth>
                    <MenuItem value="activo">Activo</MenuItem>
                    <MenuItem value="inactivo">Inactivo</MenuItem>
                </TextField>
            </Stack>
        </DialogContent>
        <DialogActions>
            <Button onClick={() => setEditOpen(false)}>Cancelar</Button>
            <Button onClick={guardarEdicion} variant="contained">Guardar</Button>
        </DialogActions>
      </Dialog>
    </Stack>
  )
}
