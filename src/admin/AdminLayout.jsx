import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { useAuth } from '../context/AuthContext.jsx'
import {
  Box,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  ThemeProvider,
  createTheme,
  CssBaseline,
  AppBar,
  Toolbar,
  IconButton,
  Typography,
  Avatar,
  Divider,
  InputBase,
  Container,
  Button,
  Collapse
} from '@mui/material'
import {
  DashboardRounded,
  EventRounded,
  PeopleRounded,
  VolunteerActivismRounded,
  ArticleRounded,
  PermMediaRounded,
  MenuRounded,
  SearchRounded,
  NotificationsNoneRounded,
  ExpandLess,
  ExpandMore,
  ChurchRounded
} from '@mui/icons-material'

export default function AdminLayout() {
  const loc = useLocation()
  const navigate = useNavigate()
  const { logout, usuario } = useAuth()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [ecclesialOpen, setEcclesialOpen] = useState(false)
  const drawerWidth = 280

  const theme = createTheme({
    typography: { button: { textTransform: 'none' } },
    shape: { borderRadius: 16 },
    palette: {
      mode: 'light',
      primary: { main: '#4318FF' },
      background: { default: '#F4F7FE', paper: '#FFFFFF' },
      text: { primary: '#2B3674', secondary: '#A3AED0' },
    },
    components: {
      MuiCard: { styleOverrides: { root: { boxShadow: '0px 18px 40px rgba(112, 144, 176, 0.12)', borderRadius: 20 } } },
      MuiPaper: { styleOverrides: { root: { backgroundImage: 'none' } } },
    }
  })

  const items = [
    { to: '/admin', label: 'Dashboard', icon: <DashboardRounded /> },
    { to: '/admin/eventos', label: 'Gestión Eventos', icon: <EventRounded /> },
    { to: '/admin/usuarios', label: 'Gestión Usuarios', icon: <PeopleRounded /> },
    { 
      label: 'Eclesiástico', 
      icon: <ChurchRounded />, 
      children: [
        { to: '/admin/equipo', label: 'Equipo Pastoral' },
        { to: '/admin/servicios', label: 'Servicios' }
      ]
    },
    { to: '/admin/paginas', label: 'Páginas', icon: <ArticleRounded /> },
    { to: '/admin/blogs', label: 'Contenido', icon: <ArticleRounded /> },
    { to: '/admin/donaciones', label: 'Donaciones', icon: <VolunteerActivismRounded /> },
    { to: '/admin/media', label: 'Multimedia', icon: <PermMediaRounded /> },
    { to: '/admin/social', label: 'Redes Sociales', icon: <ArticleRounded /> },
  ]

  const isActive = (to) => loc.pathname === to || (to !== '/admin' && loc.pathname.startsWith(to))

  const drawerContent = (
    <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%', bgcolor: 'white', color: theme.palette.text.primary }}>
      <Toolbar sx={{ minHeight: 80, px: 3 }}>
        <Typography variant="h6" fontWeight={900} sx={{ color: theme.palette.primary.main }}>PANEL AD<span style={{ color: theme.palette.text.primary }}>MIN</span></Typography>
      </Toolbar>
      <Divider sx={{ mx: 2, mb: 2 }} />
      <List sx={{ px: 2, flexGrow: 1 }}>
        {items.map((item) => (
          item.children ? (
            <Box key={item.label}>
                <ListItem disablePadding sx={{ mb: 1 }}>
                    <ListItemButton onClick={() => setEcclesialOpen(!ecclesialOpen)} sx={{ borderRadius: 12, pl: 3 }}>
                        <ListItemIcon sx={{ color: 'inherit', minWidth: 40 }}>{item.icon}</ListItemIcon>
                        <ListItemText primary={item.label} primaryTypographyProps={{ fontWeight: 500 }} />
                        {ecclesialOpen ? <ExpandLess /> : <ExpandMore />}
                    </ListItemButton>
                </ListItem>
                <Collapse in={ecclesialOpen} timeout="auto" unmountOnExit>
                    <List component="div" disablePadding>
                        {item.children.map(child => (
                             <ListItem key={child.to} disablePadding sx={{ mb: 1 }}>
                                <ListItemButton component={Link} to={child.to} sx={{
                                  borderRadius: 12,
                                  position: 'relative',
                                  pl: 5, // Indented
                                  bgcolor: isActive(child.to) ? theme.palette.primary.main : 'transparent',
                                  color: isActive(child.to) ? 'white' : theme.palette.text.secondary,
                                  '&:hover': { bgcolor: isActive(child.to) ? theme.palette.primary.main : '#F4F7FE', color: isActive(child.to) ? 'white' : theme.palette.text.primary },
                                }}>
                                  <ListItemText primary={child.label} primaryTypographyProps={{ fontWeight: isActive(child.to) ? 700 : 500, fontSize: '0.9rem' }} />
                                  {isActive(child.to) && (
                                    <Box sx={{ position: 'absolute', right: 0, width: 4, height: 36, bgcolor: 'white', borderRadius: '4px 0 0 4px' }} />
                                  )}
                                </ListItemButton>
                             </ListItem>
                        ))}
                    </List>
                </Collapse>
            </Box>
          ) : (
            <ListItem key={item.to} disablePadding sx={{ mb: 1 }}>
                <ListItemButton component={Link} to={item.to} sx={{
                borderRadius: 12,
                position: 'relative',
                pl: 3,
                bgcolor: isActive(item.to) ? theme.palette.primary.main : 'transparent',
                color: isActive(item.to) ? 'white' : theme.palette.text.secondary,
                '&:hover': { bgcolor: isActive(item.to) ? theme.palette.primary.main : '#F4F7FE', color: isActive(item.to) ? 'white' : theme.palette.text.primary },
                }}>
                <ListItemIcon sx={{ color: 'inherit', minWidth: 40 }}>{item.icon}</ListItemIcon>
                <ListItemText primary={item.label} primaryTypographyProps={{ fontWeight: isActive(item.to) ? 700 : 500 }} />
                {isActive(item.to) && (
                    <Box sx={{ position: 'absolute', right: 0, width: 4, height: 36, bgcolor: 'white', borderRadius: '4px 0 0 4px' }} />
                )}
                </ListItemButton>
            </ListItem>
          )
        ))}
      </List>
    </Box>
  )

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ display: 'flex', bgcolor: 'background.default', minHeight: '100vh' }}>
        <AppBar position="fixed" sx={{ bgcolor: 'rgba(255,255,255,0.7)', color: 'text.primary', boxShadow: 'none', backdropFilter: 'blur(12px)', zIndex: (t) => t.zIndex.drawer + 1, width: { md: `calc(100% - ${drawerWidth}px)` }, ml: { md: `${drawerWidth}px` } }}>
          <Toolbar sx={{ minHeight: 80 }}>
            <IconButton color="inherit" edge="start" onClick={() => setMobileOpen(!mobileOpen)} sx={{ mr: 2, display: { md: 'none' }, color: 'primary.main' }}>
              <MenuRounded />
            </IconButton>
            <Box display="flex" flexDirection="column">
              <Typography variant="caption" color="text.secondary">Páginas / {items.find(i => isActive(i.to))?.label || 'Panel'}</Typography>
              <Typography variant="h6" fontWeight="bold" color="text.primary">{items.find(i => isActive(i.to))?.label || 'Panel'}</Typography>
            </Box>
            <Box sx={{ flexGrow: 1 }} />
            <Box display="flex" alignItems="center" gap={1} sx={{ bgcolor: 'white', p: 1, borderRadius: '30px', boxShadow: '0px 18px 40px rgba(112, 144, 176, 0.12)' }}>
              <Box sx={{ display: 'flex', alignItems: 'center', px: 1 }}>
                <SearchRounded sx={{ color: 'text.primary', mr: 1 }} />
                <InputBase placeholder="Buscar..." sx={{ width: 120 }} />
              </Box>
              <IconButton size="small" sx={{ color: 'text.secondary' }}>
                <NotificationsNoneRounded />
              </IconButton>
              <Avatar sx={{ bgcolor: '#11047A', width: 35, height: 35, fontSize: '0.9rem', fontWeight: 700 }}>{(usuario?.rol || 'AD').slice(0,2).toUpperCase()}</Avatar>
              <Button variant="contained" color="primary" size="small" onClick={() => { logout(); navigate('/acceso', { replace: true }) }}>
                Cerrar sesión
              </Button>
            </Box>
          </Toolbar>
        </AppBar>

        <Box component="nav" sx={{ width: { md: drawerWidth }, flexShrink: { md: 0 } }}>
          <Drawer
            variant="temporary"
            open={mobileOpen}
            onClose={() => setMobileOpen(false)}
            ModalProps={{ keepMounted: true }}
            sx={{ display: { xs: 'block', md: 'none' }, '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth, border: 'none' } }}
          >
            {drawerContent}
          </Drawer>
          <Drawer
            variant="permanent"
            sx={{ display: { xs: 'none', md: 'block' }, '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth, border: 'none', bgcolor: 'white' } }}
            open
          >
            {drawerContent}
          </Drawer>
        </Box>

        <Box component="main" sx={{ flexGrow: 1, p: 3, width: { md: `calc(100% - ${drawerWidth}px)` }, mt: 8 }}>
          <Container maxWidth="xl" disableGutters>
            <Outlet />
          </Container>
        </Box>
      </Box>
    </ThemeProvider>
  )
}
