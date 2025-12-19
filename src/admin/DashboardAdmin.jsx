import { useEffect, useState, useCallback } from 'react'
import { Box, Grid, Card, CardContent, Avatar, Typography, Paper, Button } from '@mui/material'
import { PeopleRounded, AttachMoneyRounded, EventRounded, ArticleRounded, AddRounded, TrendingUpRounded, TrendingDownRounded } from '@mui/icons-material'
import { apiGet } from '../lib/api'
import { API_URL } from '../config'
import { useNavigate } from 'react-router-dom'

function StatsCard({ title, value, icon, colors, trend }) {
  const { from, to, dot, chart } = colors
  const puntos = [10, 16, 12, 18, 14, 20, 17]
  const w = 120
  const h = 36
  const path = puntos
    .map((y, i) => `${(i / (puntos.length - 1)) * w},${h - y}`)
    .join(' ')
  const TrendIcon = trend && trend.startsWith('-') ? TrendingDownRounded : TrendingUpRounded
  return (
    <Card sx={{ height: '100%', minHeight: 160, width: '100%', p: 1.5, position: 'relative', overflow: 'hidden', background: `linear-gradient(135deg, ${from}, ${to})` }}>
      <CardContent sx={{ '&:last-child': { pb: 2 }, position: 'relative' }}>
        <Box sx={{ position: 'absolute', inset: 0, backgroundImage: `radial-gradient(${dot} 1px, transparent 1px)`, backgroundSize: '10px 10px', backgroundPosition: '20% 0' }} />
        <Box display="flex" alignItems="center" justifyContent="space-between" sx={{ position: 'relative' }}>
          <Avatar variant="rounded" sx={{ bgcolor: 'white', color: to, width: 40, height: 40, borderRadius: '14px', boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }}>
            {icon}
          </Avatar>
          <Box display="flex" alignItems="center" gap={0.5}>
            <TrendIcon sx={{ fontSize: 18, color: 'white' }} />
            <Typography variant="caption" sx={{ color: 'white' }}>{trend || ''}</Typography>
          </Box>
        </Box>
        <Box mt={1.5} sx={{ position: 'relative' }}>
          <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.9)' }}>{title}</Typography>
          <Typography variant="h6" fontWeight={700} sx={{ color: 'white' }}>{value}</Typography>
        </Box>
        <Box sx={{ position: 'absolute', right: 12, bottom: 12, left: 12 }}>
          <svg width="100%" height={h} viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none">
            <polyline fill="none" stroke={chart} strokeWidth="2" points={path} />
          </svg>
        </Box>
      </CardContent>
    </Card>
  )
}

export default function DashboardAdmin() {
  const navigate = useNavigate()
  const [usuariosTotal, setUsuariosTotal] = useState(0)
  const [donacionesMes, setDonacionesMes] = useState(0)
  const [eventosActivos, setEventosActivos] = useState(0)
  const [blogsPublicados, setBlogsPublicados] = useState(0)
  const [events, setEvents] = useState([])

  

  const cargar = useCallback(async () => {
    const ahora = new Date()
    try {
      const [usuarios, blogsPub, eventos] = await Promise.all([
        apiGet('/usuarios'),
        apiGet('/blogs?estado=publicado'),
        apiGet('/eventos'),
      ])
      setUsuariosTotal(usuarios.length)
      setBlogsPublicados(blogsPub.length)
      const futuros = eventos.filter(ev => new Date(ev.fecha_inicio) >= ahora)
      setEventosActivos(futuros.length)
      const recientes = [...eventos].sort((a, b) => new Date(b.creado_en || 0) - new Date(a.creado_en || 0)).slice(0, 4)
      setEvents(recientes)
    } catch (e) { void e }
    try {
      const dons = await apiGet('/donaciones').catch(() => [])
      const delMes = (Array.isArray(dons) ? dons : []).filter(d => {
        const f = new Date(d.creado_en || d.createdAt || Date.now())
        return f.getMonth() === ahora.getMonth() && f.getFullYear() === ahora.getFullYear() && d.estado === 'completado'
      })
      const total = delMes.reduce((sum, d) => sum + Number(d.monto || 0), 0)
      setDonacionesMes(total)
    } catch (e) { void e }
  }, [])

  useEffect(() => { cargar() }, [cargar])

  const stats = [
    { title: 'Usuarios Totales', value: usuariosTotal.toLocaleString(), icon: <PeopleRounded />, colors: { from: '#b3a6ff', to: '#6b5cff', dot: 'rgba(255,255,255,0.25)', chart: '#ffffff' }, trend: '' },
    { title: 'Donaciones (Mes)', value: new Intl.NumberFormat('es-PE', { style: 'currency', currency: 'PEN' }).format(donacionesMes || 0), icon: <AttachMoneyRounded />, colors: { from: '#98f5d6', to: '#32c59b', dot: 'rgba(255,255,255,0.25)', chart: '#ffffff' }, trend: '' },
    { title: 'Eventos Activos', value: String(eventosActivos), icon: <EventRounded />, colors: { from: '#ffe7a3', to: '#f9c255', dot: 'rgba(255,255,255,0.25)', chart: '#ffffff' }, trend: '' },
    { title: 'Blogs Publicados', value: String(blogsPublicados), icon: <ArticleRounded />, colors: { from: '#f9b3b3', to: '#e86b6b', dot: 'rgba(255,255,255,0.25)', chart: '#ffffff' }, trend: '' },
  ]

  return (
    <Box>
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(4, 1fr)' }, gap: 3, mb: 4 }}>
        {stats.map((s, i) => (
          <Box key={i} sx={{ width: '100%' }}>
            <StatsCard title={s.title} value={s.value} icon={s.icon} colors={s.colors} trend={s.trend} />
          </Box>
        ))}
      </Box>

      <Card sx={{ p: 2 }}>
        <Box p={2} display="flex" justifyContent="space-between" alignItems="center">
          <Typography variant="h6" color="text.primary">Próximos Eventos</Typography>
          <Button variant="contained" startIcon={<AddRounded />} onClick={() => navigate('/admin/eventos')}>Crear Evento</Button>
        </Box>
        <Box px={2} pb={2}>
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(4, 1fr)' }, gap: 2 }}>
            {events.map(ev => (
              <Paper
                key={ev.id}
                elevation={0}
                sx={{
                  p: 1.5,
                  borderRadius: 1,
                  border: '1px solid rgba(67,24,255,0.25)',
                  transition: 'all .2s ease',
                  bgcolor: 'background.paper',
                  cursor: 'pointer',
                  '&:hover': {
                    boxShadow: '0px 10px 24px rgba(112, 144, 176, 0.18)',
                    transform: 'translateY(-2px)',
                    borderColor: 'primary.main',
                  },
                  '&:hover .event-img': { transform: 'scale(1.03)' },
                }}
              >
                <Box display="flex" alignItems="center" justifyContent="space-between" px={0.5}>
                  <Box display="flex" alignItems="center" gap={1}>
                    <Avatar variant="rounded" sx={{ width: 32, height: 32, bgcolor: 'primary.light', color: 'primary.contrastText', borderRadius: 6 }}>{String(ev.titulo || '').charAt(0).toUpperCase()}</Avatar>
                    <Box>
                      <Typography variant="subtitle2" fontWeight={700}>{ev.titulo}</Typography>
                      <Typography variant="caption" color="text.secondary">{new Date(ev.fecha_inicio).toLocaleDateString()}</Typography>
                    </Box>
                  </Box>
                </Box>
                {ev.imagen && (
                  <Box mt={1.25} sx={{ overflow: 'hidden', borderRadius: 1 }}>
                    <img className="event-img" alt={ev.titulo} src={`${API_URL.replace('/api','')}/uploads/${ev.imagen}`} style={{ width: '100%', height: 140, borderRadius: 6, objectFit: 'cover', transition: 'transform .25s ease' }} />
                  </Box>
                )}
                <Box display="flex" gap={1} mt={1} px={0.5}>
                  {ev.lugar && <Typography variant="caption" color="text.secondary">{ev.lugar}</Typography>}
                </Box>
              </Paper>
            ))}
          </Box>
        </Box>
      </Card>
    </Box>
  )
}
