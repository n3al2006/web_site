import { useEffect, useState } from 'react'
import { Stack, TextField, Button, Paper, Typography, Alert, Dialog, DialogTitle, DialogContent, DialogActions, MenuItem, Chip, Avatar, Snackbar } from '@mui/material'
import { API_URL } from '../config'
import QuillEditor from './QuillEditor'
import { apiGet, apiPost, apiPut, apiDelete, apiUpload } from '../lib/api'

export default function BlogsAdmin() {
  const [blogs, setBlogs] = useState([])
  const [form, setForm] = useState({ titulo: '', contenido: '', categoria_id: '', imagen_portada: '' })
  const [err, setErr] = useState('')
  const [ok, setOk] = useState('')
  const [editOpen, setEditOpen] = useState(false)
  const [edit, setEdit] = useState({ id: null, titulo: '', contenido: '', estado: 'borrador', imagen_portada: '' })
  const [categorias, setCategorias] = useState([])
  const [nuevaCat, setNuevaCat] = useState('')
  const [pageA, setPageA] = useState(1)
  const perPageA = 6

  async function cargar() {
    const data = await apiGet('/blogs')
    setBlogs(data)
    try { setCategorias(await apiGet('/categorias')) } catch { setCategorias([]) }
  }

  useEffect(() => { cargar() }, [])

  async function crearBlog() {
    if (!form.titulo || !form.contenido) return
    try {
      await apiPost('/blogs', { ...form, estado: 'borrador', categoria_id: form.categoria_id || null, imagen_portada: form.imagen_portada || null })
      setForm({ titulo: '', contenido: '', categoria_id: '', imagen_portada: '' })
      setOk('Blog creado correctamente')
      await cargar()
    } catch {
      setErr('No se pudo crear (requiere sesión)')
    }
  }

  async function publicar(id) {
    try {
      await apiPut(`/blogs/${id}`, { estado: 'publicado' })
      setOk('Blog publicado')
      await cargar()
    } catch {
      setErr('No se pudo publicar (requiere sesión)')
    }
  }

  async function eliminar(id) {
    try {
      await apiDelete(`/blogs/${id}`)
      setOk('Blog eliminado')
      await cargar()
    } catch {
      setErr('No se pudo eliminar (requiere sesión de admin)')
    }
  }

  function abrirEditar(b) {
    setEdit({ id: b.id, titulo: b.titulo || '', contenido: b.contenido || '', estado: b.estado || 'borrador', imagen_portada: b.imagen_portada || '', categoria_id: b.categoria_id || b.categoria?.id || '' })
    setEditOpen(true)
  }

  async function guardarEdicion() {
    try {
      await apiPut(`/blogs/${edit.id}`, { titulo: edit.titulo, contenido: edit.contenido, estado: edit.estado, imagen_portada: edit.imagen_portada, categoria_id: edit.categoria_id || null })
      setEditOpen(false)
      setOk('Blog actualizado')
      await cargar()
    } catch {
      setErr('No se pudo actualizar (requiere sesión)')
    }
  }

  async function subirImagen(e) {
    const file = e.target.files?.[0]
    if (!file) return
    try {
      const res = await apiUpload('/media', file, { contexto: 'sistema' })
      setEdit(s => ({ ...s, imagen_portada: res.ruta }))
      setOk('Portada subida')
    } catch {
      setErr('No se pudo subir imagen (requiere sesión)')
    }
  }

  async function subirImagenCrear(e) {
    const file = e.target.files?.[0]
    if (!file) return
    try {
      const res = await apiUpload('/media', file, { contexto: 'sistema' })
      setForm(f => ({ ...f, imagen_portada: res.ruta }))
      setOk('Portada subida')
    } catch {
      setErr('No se pudo subir imagen (requiere sesión)')
    }
  }

  async function crearCategoriaRapida() {
    if (!nuevaCat.trim()) return
    try {
      const cat = await apiPost('/categorias', { nombre: nuevaCat.trim() })
      setNuevaCat('')
      setCategorias(await apiGet('/categorias'))
      setForm(f => ({ ...f, categoria_id: cat.id }))
      setEdit(e => ({ ...e, categoria_id: cat.id }))
      setOk('Categoría creada')
    } catch {
      setErr('No se pudo crear categoría (requiere sesión)')
    }
  }

  return (
    <Stack spacing={2}>
      <Typography variant="h5">Administrar Blogs</Typography>
      <Snackbar open={!!ok} autoHideDuration={3000} onClose={() => setOk('')} anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}>
        <Alert severity="success" onClose={() => setOk('')} sx={{ width: '100%' }}>{ok}</Alert>
      </Snackbar>
      <Paper sx={{ p: 2 }}>
        <Stack spacing={2}>
          <TextField label="Título" value={form.titulo} onChange={e => setForm(f => ({ ...f, titulo: e.target.value }))} fullWidth />
          <Stack direction="row" spacing={2} alignItems="center">
            <Button component="label" variant="outlined">Subir portada<input type="file" hidden accept="image/*" onChange={subirImagenCrear} /></Button>
            {form.imagen_portada && (
              <img alt="portada" src={`${API_URL.replace('/api','')}/uploads/${form.imagen_portada}`} style={{ height: 48, borderRadius: 8 }} />
            )}
          </Stack>
          <QuillEditor value={form.contenido} onChange={html => setForm(f => ({ ...f, contenido: html }))} height={260} />
          <Stack direction="row" spacing={2} alignItems="center">
            <TextField select label="Categoría" value={form.categoria_id || ''} onChange={e => setForm(f => ({ ...f, categoria_id: e.target.value }))} sx={{ minWidth: 220 }}>
              {categorias.map(c => (<MenuItem key={c.id} value={c.id}>{c.nombre}</MenuItem>))}
            </TextField>
            <TextField label="Nueva categoría" value={nuevaCat} onChange={e => setNuevaCat(e.target.value)} sx={{ maxWidth: 240 }} />
            <Button variant="outlined" onClick={crearCategoriaRapida}>Crear categoría</Button>
          </Stack>
          <Stack direction="row" spacing={2}>
            <Button variant="contained" onClick={crearBlog}>Crear Blog</Button>
          </Stack>
        </Stack>
      </Paper>
      {err && <Alert severity="warning">{err}</Alert>}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
        {(blogs.slice((pageA - 1) * perPageA, pageA * perPageA)).map(b => (
          <Paper key={b.id} sx={{ p: 2, display: 'flex', alignItems: 'center', gap: 2 }}>
            <Stack sx={{ flex: 1 }} spacing={1}>
              <Stack direction="row" alignItems="center" justifyContent="space-between">
                <Chip size="small" label={b.estado === 'publicado' ? 'Publicado' : 'Borrador'} color={b.estado === 'publicado' ? 'primary' : 'default'} />
                <Typography variant="caption" color="text.secondary">{new Date(b.publicado_en || b.creado_en || Date.now()).toLocaleDateString()}</Typography>
              </Stack>
              <Typography variant="subtitle1" fontWeight={700}>{b.titulo}</Typography>
              <Typography variant="body2" color="text.secondary">
                {String(b.contenido || '').replace(/<[^>]+>/g, '').slice(0, 160)}{String(b.contenido || '').length > 160 ? '…' : ''}
              </Typography>
              {b.categoria?.nombre && <Typography variant="caption" color="text.secondary">Categoría: {b.categoria.nombre}</Typography>}
              <Stack direction="row" spacing={1}>
                <Button size="small" variant="outlined" onClick={() => abrirEditar(b)}>Editar</Button>
                <Button size="small" variant="outlined" onClick={() => publicar(b.id)}>Publicar</Button>
                <Button size="small" color="error" variant="outlined" onClick={() => eliminar(b.id)}>Eliminar</Button>
              </Stack>
            </Stack>
            <Avatar variant="rounded" src={b.imagen_portada ? `${API_URL.replace('/api','')}/uploads/${b.imagen_portada}` : undefined} alt={b.titulo} sx={{ width: 120, height: 120, borderRadius: 4 }} />
          </Paper>
        ))}
      </div>
      {blogs.length > perPageA && (
        <Stack direction="row" spacing={1} justifyContent="center" sx={{ mt: 2 }}>
          <Button size="small" disabled={pageA === 1} onClick={() => setPageA(p => Math.max(1, p - 1))}>Anterior</Button>
          {Array.from({ length: Math.ceil(blogs.length / perPageA) }, (_, i) => i + 1).map(n => (
            <Button key={n} size="small" variant={n === pageA ? 'contained' : 'outlined'} onClick={() => setPageA(n)}>{n}</Button>
          ))}
          <Button size="small" disabled={pageA >= Math.ceil(blogs.length / perPageA)} onClick={() => setPageA(p => Math.min(Math.ceil(blogs.length / perPageA), p + 1))}>Siguiente</Button>
        </Stack>
      )}

      <Dialog open={editOpen} onClose={() => setEditOpen(false)} fullWidth maxWidth="md">
        <DialogTitle>Editar Blog</DialogTitle>
        <DialogContent dividers>
          <Stack spacing={2}>
            <TextField label="Título" value={edit.titulo} onChange={e => setEdit(s => ({ ...s, titulo: e.target.value }))} fullWidth />
            <QuillEditor value={edit.contenido} onChange={html => setEdit(s => ({ ...s, contenido: html }))} height={260} />
            <TextField select label="Estado" value={edit.estado} onChange={e => setEdit(s => ({ ...s, estado: e.target.value }))} sx={{ maxWidth: 220 }}>
              {[{v:'borrador',t:'Borrador'},{v:'publicado',t:'Publicado'}].map(o => (
                <MenuItem key={o.v} value={o.v}>{o.t}</MenuItem>
              ))}
            </TextField>
            <TextField select label="Categoría" value={edit.categoria_id || ''} onChange={e => setEdit(s => ({ ...s, categoria_id: e.target.value }))} sx={{ maxWidth: 240 }}>
              {categorias.map(c => (<MenuItem key={c.id} value={c.id}>{c.nombre}</MenuItem>))}
            </TextField>
            <Stack direction="row" spacing={2} alignItems="center">
              <Button component="label" variant="outlined">Subir portada<input type="file" hidden accept="image/*" onChange={subirImagen} /></Button>
              {edit.imagen_portada && (
                <img alt="portada" src={`${API_URL.replace('/api','')}/uploads/${edit.imagen_portada}`} style={{ height: 48, borderRadius: 8 }} />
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
