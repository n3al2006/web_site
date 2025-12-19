import { useEffect, useState } from 'react'
import { Stack, Typography, Paper, TextField, Button, Alert, MenuItem, IconButton, InputAdornment, Avatar, Chip, Box, Snackbar, Dialog, DialogTitle, DialogContent, DialogActions } from '@mui/material'
import { Visibility, VisibilityOff, ChevronRightRounded } from '@mui/icons-material'
import { apiGet, apiPut, apiDelete, apiPost } from '../lib/api'

export default function UsersAdmin() {
  const [usuarios, setUsuarios] = useState([])
  const [roles, setRoles] = useState([])
  const [err, setErr] = useState('')
  const [ok, setOk] = useState('')
  const [expandedId, setExpandedId] = useState(null)
  const [verPasswords, setVerPasswords] = useState({})
  const [nuevo, setNuevo] = useState({ nombre: '', email: '', rol_id: '', password: '' })
  const [crearOpen, setCrearOpen] = useState(false)

  async function cargar() {
    setErr('')
    try {
      const [us, rs] = await Promise.all([
        apiGet('/usuarios'),
        apiGet('/usuarios/roles'),
      ])
      setUsuarios(us)
      setRoles(rs)
    } catch {
      setErr('No se pudo cargar usuarios (requiere sesión de admin)')
    }
  }
  useEffect(() => { cargar() }, [])
  useEffect(() => {
    if (roles && roles.length && !nuevo.rol_id) setNuevo(n => ({ ...n, rol_id: roles[0]?.id || '' }))
  }, [roles])

  async function actualizar(id, cambios) {
    setErr('')
    try {
      await apiPut(`/usuarios/${id}`, cambios)
      setOk('Usuario actualizado')
      await cargar()
    } catch {
      setErr('No se pudo actualizar usuario')
    }
  }

  async function cambiarPassword(id, password) {
    if (!password) return
    setErr('')
    try {
      await apiPut(`/usuarios/${id}/password`, { password })
      setOk('Contraseña cambiada')
    } catch {
      setErr('No se pudo cambiar la contraseña')
    }
  }

  async function eliminar(id) {
    setErr('')
    try {
      await apiDelete(`/usuarios/${id}`)
      setOk('Usuario eliminado')
      await cargar()
    } catch {
      setErr('No se pudo eliminar usuario')
    }
  }
  async function crearUsuario() {
    setErr('')
    if (!nuevo.nombre || !nuevo.email || !nuevo.password || !nuevo.rol_id) { setErr('Completa nombre, email, rol y contraseña'); return }
    try {
      const rolObj = roles.find(r => String(r.id) === String(nuevo.rol_id))
      const payload = { nombre: nuevo.nombre.trim(), email: nuevo.email.trim(), password: nuevo.password, rol_id: nuevo.rol_id }
      if (rolObj?.nombre) payload.rol = rolObj.nombre
      await apiPost('/usuarios', payload)
      setOk('Usuario creado')
      setCrearOpen(false)
      setNuevo({ nombre: '', email: '', rol_id: roles[0]?.id || '', password: '' })
      await cargar()
    } catch (e) {
      setErr(e?.message || 'No se pudo crear usuario')
    }
  }

  return (
    <Stack spacing={2}>
      <Box display="flex" alignItems="center" justifyContent="space-between">
        <Typography variant="h5">Gestión de Usuarios</Typography>
        <Button variant="contained" onClick={() => setCrearOpen(true)}>Nuevo usuario</Button>
      </Box>
      <Snackbar open={!!ok} autoHideDuration={3000} onClose={() => setOk('')} anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}>
        <Alert severity="success" onClose={() => setOk('')} sx={{ width: '100%' }}>{ok}</Alert>
      </Snackbar>
      {err && <Alert severity="warning">{err}</Alert>}
      <Dialog open={crearOpen} onClose={() => setCrearOpen(false)} fullWidth maxWidth="sm">
        <DialogTitle>Crear usuario</DialogTitle>
        <DialogContent dividers>
          <Stack spacing={2} sx={{ pt: 1 }}>
            <TextField label="Nombre" value={nuevo.nombre} onChange={e => setNuevo(n => ({ ...n, nombre: e.target.value }))} fullWidth />
            <TextField label="Email" value={nuevo.email} onChange={e => setNuevo(n => ({ ...n, email: e.target.value }))} fullWidth />
            <TextField
              label="Rol"
              select
              value={nuevo.rol_id || ''}
              onChange={e => setNuevo(n => ({ ...n, rol_id: e.target.value }))}
            >
              {roles.map(r => (<MenuItem key={r.id} value={r.id}>{r.nombre}</MenuItem>))}
            </TextField>
            <TextField
              label="Contraseña"
              type={verPasswords['__nuevo__'] ? 'text' : 'password'}
              value={nuevo.password}
              onChange={e => setNuevo(n => ({ ...n, password: e.target.value }))}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton onClick={() => setVerPasswords(s => ({ ...s, ['__nuevo__']: !s['__nuevo__'] }))}>
                      {verPasswords['__nuevo__'] ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                )
              }}
            />
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setCrearOpen(false)}>Cancelar</Button>
          <Button variant="contained" onClick={crearUsuario}>Crear</Button>
        </DialogActions>
      </Dialog>
      <Stack spacing={1}>
        {usuarios.map(u => {
          const abierto = expandedId === u.id
          const ini = String(u.nombre || '').trim().slice(0, 2).toUpperCase() || 'US'
          return (
            <Paper key={u.id} sx={{ p: 2 }}>
              <Box display="flex" alignItems="center" justifyContent="space-between">
                <Box display="flex" alignItems="center" gap={2}>
                  <Box sx={{ position: 'relative' }}>
                    <Avatar sx={{ bgcolor: '#11047A', color: 'white', width: 56, height: 56, fontWeight: 700 }}>{ini}</Avatar>
                    <Box sx={{ position: 'absolute', right: -2, bottom: -2, width: 10, height: 10, bgcolor: '#05CD99', borderRadius: '50%', border: '2px solid white' }} />
                  </Box>
                  <Box>
                    <Typography variant="subtitle1" fontWeight={700}>{u.nombre}</Typography>
                    <Typography variant="body2" color="text.secondary">{u.email}</Typography>
                    <Chip size="small" label={u.rol || 'sin rol'} color="primary" sx={{ mt: 0.5 }} />
                  </Box>
                </Box>
                <IconButton onClick={() => setExpandedId(abierto ? null : u.id)}>
                  <ChevronRightRounded sx={{ transform: abierto ? 'rotate(90deg)' : 'none', transition: 'transform 0.2s' }} />
                </IconButton>
              </Box>
              {abierto && (
                <Stack direction="row" spacing={1} alignItems="center" sx={{ mt: 2 }}>
                  <TextField size="small" label="Nombre" defaultValue={u.nombre} onBlur={e => actualizar(u.id, { nombre: e.target.value })} />
                  <TextField size="small" label="Email" type="email" defaultValue={u.email} onBlur={e => actualizar(u.id, { email: e.target.value })} />
                  <TextField size="small" select label="Rol" defaultValue={u.rol_id || ''} onChange={e => actualizar(u.id, { rol_id: e.target.value })} sx={{ minWidth: 160 }}>
                    {roles.map(r => (<MenuItem key={r.id} value={r.id}>{r.nombre}</MenuItem>))}
                  </TextField>
                  <TextField
                    size="small"
                    label="Nueva contraseña"
                    type={verPasswords[u.id] ? 'text' : 'password'}
                    onBlur={e => cambiarPassword(u.id, e.target.value)}
                    InputProps={{
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton onClick={() => setVerPasswords(s => ({ ...s, [u.id]: !s[u.id] }))}>
                            {verPasswords[u.id] ? <VisibilityOff /> : <Visibility />}
                          </IconButton>
                        </InputAdornment>
                      )
                    }}
                  />
                  <Button size="small" color="error" variant="outlined" onClick={() => eliminar(u.id)}>Eliminar</Button>
                </Stack>
              )}
            </Paper>
          )
        })}
      </Stack>
    </Stack>
  )
}
