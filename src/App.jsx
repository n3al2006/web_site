import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext.jsx'
import Navbar from './components/Navbar.jsx'
import Inicio from './paginas/Inicio.jsx'
import BlogLista from './paginas/BlogLista.jsx'
import Donar from './paginas/Donar.jsx'
import Acceso from './paginas/Acceso.jsx'
import Acerca from './paginas/Acerca.jsx'
import Contacto from './paginas/Contacto.jsx'
import Servicios from './paginas/Servicios.jsx'
import Eventos from './paginas/Eventos.jsx'
import BlogDetalle from './paginas/BlogDetalle.jsx'
import AdminLayout from './admin/AdminLayout.jsx'
import DashboardAdmin from './admin/DashboardAdmin.jsx'
import BlogsAdmin from './admin/BlogsAdmin.jsx'
import UsersAdmin from './admin/UsersAdmin.jsx'
import DonacionesAdmin from './admin/DonacionesAdmin.jsx'
import MediaAdmin from './admin/MediaAdmin.jsx'
import PaginasAdmin from './admin/PaginasAdmin.jsx'
import EventosAdmin from './admin/EventosAdmin.jsx'
import SocialAdmin from './admin/SocialAdmin.jsx'
import EquipoAdmin from './admin/EquipoAdmin.jsx'
import ServiciosAdmin from './admin/ServiciosAdmin.jsx'
import Footer from './components/Footer.jsx'

function App() {
  function RequireRole({ roles, children }) {
    const { usuario } = useAuth()
    if (!usuario) return <Navigate to="/acceso" replace />
    if (roles && roles.length && !roles.includes(usuario.rol)) return <Navigate to="/" replace />
    return children
  }
  
  function Shell() {
    const loc = useLocation()
    const esAdmin = loc.pathname.startsWith('/admin')
    return (
      <>
        {!esAdmin && <Navbar />}
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/blogs" element={<BlogLista />} />
          <Route path="/blogs/:id" element={<BlogDetalle />} />
          <Route path="/eventos" element={<Eventos />} />
          <Route path="/donar" element={<Donar />} />
          <Route path="/acceso" element={<Acceso />} />
          <Route path="/acerca" element={<Acerca />} />
          <Route path="/contacto" element={<Contacto />} />
          <Route path="/servicios" element={<Servicios />} />
          <Route path="/admin" element={<RequireRole roles={['admin','editor']}><AdminLayout /></RequireRole>}>
            <Route index element={<DashboardAdmin />} />
            <Route path="blogs" element={<BlogsAdmin />} />
            <Route path="usuarios" element={<UsersAdmin />} />
            <Route path="donaciones" element={<DonacionesAdmin />} />
            <Route path="paginas" element={<PaginasAdmin />} />
            <Route path="eventos" element={<EventosAdmin />} />
            <Route path="media" element={<MediaAdmin />} />
            <Route path="social" element={<SocialAdmin />} />
            <Route path="equipo" element={<EquipoAdmin />} />
            <Route path="servicios" element={<ServiciosAdmin />} />
          </Route>
        </Routes>
        {!esAdmin && <Footer />}
      </>
    )
  }
  return (
    <AuthProvider>
      <BrowserRouter>
        <Shell />
      </BrowserRouter>
    </AuthProvider>
  )
}

export default App
