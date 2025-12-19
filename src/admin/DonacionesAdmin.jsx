import { useEffect, useState } from 'react'
import { Stack, Paper, Typography, Alert } from '@mui/material'
import { apiGet } from '../lib/api'

export default function DonacionesAdmin() {
  const [items, setItems] = useState([])
  async function cargar() {
    try {
      const data = await apiGet('/donaciones')
      setItems(data)
    } catch {
      setErr('No se pudo cargar donaciones (requiere sesión)')
    }
  }
  useEffect(() => { cargar() }, [])
  const [err, setErr] = useState('')
  return (
    <Stack spacing={2}>
      <Typography variant="h5">Donaciones</Typography>
      {err && <Alert severity="warning">{err}</Alert>}
      {items.map(d => (
        <Paper key={d.id} sx={{ p: 2 }}>
          <Typography>{d.metodo} - {d.monto} {d.moneda} - {d.estado}</Typography>
          {d.donante_nombre && <Typography variant="body2">Por: {d.donante_nombre}</Typography>}
        </Paper>
      ))}
    </Stack>
  )
}
