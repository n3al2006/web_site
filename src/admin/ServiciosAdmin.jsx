import { useEffect, useState } from 'react'
import { Stack, TextField, Button, Paper, Typography, Alert, Dialog, DialogTitle, DialogContent, DialogActions, MenuItem, Snackbar, InputAdornment, IconButton } from '@mui/material'
import { CalendarMonth } from '@mui/icons-material'
import { apiGet, apiPost, apiDelete, apiPut } from '../lib/api'

export default function ServiciosAdmin() {
  const [items, setItems] = useState([])
  const [equipo, setEquipo] = useState([])
  const [err, setErr] = useState('')
  const [ok, setOk] = useState('')
  
  // Format date for datetime-local input
  const now = new Date().toISOString().slice(0, 16)

  const [form, setForm] = useState({ nombre_servicio: '', fecha_hora: now, lugar: '', ministro_id: '', activo: true })
  const [editOpen, setEditOpen] = useState(false)
  const [edit, setEdit] = useState({ id: null, nombre_servicio: '', fecha_hora: '', lugar: '', ministro_id: '', activo: true })

  async function cargar() {
    try {
        const [serviciosData, equipoData] = await Promise.all([
            apiGet('/servicios'),
            apiGet('/equipo')
        ])
        setItems(serviciosData)
        setEquipo(equipoData)
    } catch {
        setErr('Error cargando datos')
    }
  }
  useEffect(() => { cargar() }, [])

  async function crear() {
    try {
      await apiPost('/servicios', form)
      setForm({ nombre_servicio: '', fecha_hora: now, lugar: '', ministro_id: '', activo: true })
      setOk('Servicio creado')
      await cargar()
    } catch {
      setErr('No se pudo crear')
    }
  }

  async function eliminar(id) {
    if (!window.confirm('¿Seguro de eliminar este servicio?')) return
    try { await apiDelete(`/servicios/${id}`); setOk('Servicio eliminado'); await cargar() } catch { setErr('No se pudo eliminar') }
  }

  function abrirEditar(item) {
    // Format date for input
    const dateStr = item.fecha_hora ? new Date(item.fecha_hora).toISOString().slice(0, 16) : ''
    setEdit({ ...item, fecha_hora: dateStr, ministro_id: item.ministro_id || '' })
    setEditOpen(true)
  }

  async function guardarEdicion() {
    try {
      await apiPut(`/servicios/${edit.id}`, edit)
      setEditOpen(false)
      setOk('Servicio actualizado')
      await cargar()
    } catch {
      setErr('No se pudo actualizar')
    }
  }

  return (
    <Stack spacing={3}>
      <Typography variant="h5">Servicios y Cultos</Typography>
      <Snackbar open={!!ok} autoHideDuration={3000} onClose={() => setOk('')} anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}>
        <Alert severity="success" onClose={() => setOk('')} sx={{ width: '100%' }}>{ok}</Alert>
      </Snackbar>
      <Snackbar open={!!err} autoHideDuration={3000} onClose={() => setErr('')} anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}>
        <Alert severity="error" onClose={() => setErr('')} sx={{ width: '100%' }}>{err}</Alert>
      </Snackbar>

      {/* Formulario Crear */}
      <Paper sx={{ p: 3 }}>
        <Typography variant="h6" mb={2}>Nuevo Servicio</Typography>
        <Stack spacing={2}>
            <TextField label="Nombre del Servicio" value={form.nombre_servicio} onChange={e => setForm({ ...form, nombre_servicio: e.target.value })} fullWidth required />
            <Stack direction={{ xs: 'column', md: 'row' }} spacing={2}>
                <TextField 
                    label="Fecha y Hora" 
                    type="datetime-local" 
                    value={form.fecha_hora} 
                    onChange={e => setForm({ ...form, fecha_hora: e.target.value })} 
                    InputLabelProps={{ shrink: true }}
                    fullWidth 
                    required 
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
                <TextField label="Lugar" value={form.lugar} onChange={e => setForm({ ...form, lugar: e.target.value })} fullWidth required />
            </Stack>
            <TextField select label="Ministro / Pastor" value={form.ministro_id} onChange={e => setForm({ ...form, ministro_id: e.target.value })} fullWidth>
                <MenuItem value=""><em>Ninguno</em></MenuItem>
                {equipo.map(m => (
                    <MenuItem key={m.id} value={m.id}>{m.nombre} {m.apellido} - {m.cargo}</MenuItem>
                ))}
            </TextField>

            <Button variant="contained" onClick={crear} sx={{ alignSelf: 'start' }}>Crear Servicio</Button>
        </Stack>
      </Paper>

      {/* Listado */}
      <Stack spacing={2}>
        {items.map(item => (
            <Paper key={item.id} sx={{ p: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Stack>
                    <Typography variant="subtitle1" fontWeight="bold">{item.nombre_servicio}</Typography>
                    <Typography variant="body2">{new Date(item.fecha_hora).toLocaleString()}</Typography>
                    <Typography variant="body2" color="text.secondary">Lugar: {item.lugar}</Typography>
                    {item.ministro && (
                        <Typography variant="caption" color="primary">Ministro: {item.ministro.nombre} {item.ministro.apellido}</Typography>
                    )}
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
        <DialogTitle>Editar Servicio</DialogTitle>
        <DialogContent>
            <Stack spacing={2} sx={{ mt: 1 }}>
                <TextField label="Nombre del Servicio" value={edit.nombre_servicio} onChange={e => setEdit({ ...edit, nombre_servicio: e.target.value })} fullWidth />
                <Stack direction={{ xs: 'column', md: 'row' }} spacing={2}>
                    <TextField 
                        label="Fecha y Hora" 
                        type="datetime-local" 
                        value={edit.fecha_hora} 
                        onChange={e => setEdit({ ...edit, fecha_hora: e.target.value })} 
                        InputLabelProps={{ shrink: true }}
                        fullWidth 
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
                    <TextField label="Lugar" value={edit.lugar} onChange={e => setEdit({ ...edit, lugar: e.target.value })} fullWidth />
                </Stack>
                <TextField select label="Ministro / Pastor" value={edit.ministro_id} onChange={e => setEdit({ ...edit, ministro_id: e.target.value })} fullWidth>
                    <MenuItem value=""><em>Ninguno</em></MenuItem>
                    {equipo.map(m => (
                        <MenuItem key={m.id} value={m.id}>{m.nombre} {m.apellido} - {m.cargo}</MenuItem>
                    ))}
                </TextField>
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
