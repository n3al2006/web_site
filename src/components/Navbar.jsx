import { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { usuario, logout } = useAuth();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinkClass = ({ isActive }) => 
    `hover:text-gold transition-colors ${isActive ? 'text-gold' : 'text-gray-400'}`;

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-obsidian/90 backdrop-blur-md shadow-lg py-2' : 'py-4'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <Link to="/" className="title-h2 text-gold text-xl tracking-[0.2em] hover:text-white transition-colors">
          Iglesia
        </Link>
        
        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-8 text-xs font-bold uppercase tracking-widest text-gray-400 items-center">
          <NavLink to="/" className={navLinkClass}>Inicio</NavLink>
          <NavLink to="/blogs" className={navLinkClass}>Blogs</NavLink>
          <NavLink to="/eventos" className={navLinkClass}>Eventos</NavLink>
          <NavLink to="/donar" className="border border-gold text-gold px-4 py-1 hover:bg-gold hover:text-black transition-all">Donar</NavLink>
          
          {usuario && (usuario.rol === 'admin' || usuario.rol === 'editor') && (
            <NavLink to="/admin" className={navLinkClass}>Admin</NavLink>
          )}
          
          {usuario ? (
            <button onClick={logout} className="hover:text-gold transition-colors">Salir</button>
          ) : (
            <NavLink to="/acceso" className={navLinkClass}>Acceso</NavLink>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button className="md:hidden text-white" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          <i className={`fas ${mobileMenuOpen ? 'fa-times' : 'fa-bars'}`}></i>
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-charcoal border-b border-gray-800 p-4 text-center">
          <NavLink to="/" className="block py-2 text-gray-400 hover:text-gold" onClick={() => setMobileMenuOpen(false)}>Inicio</NavLink>
          <NavLink to="/blogs" className="block py-2 text-gray-400 hover:text-gold" onClick={() => setMobileMenuOpen(false)}>Blogs</NavLink>
          <NavLink to="/eventos" className="block py-2 text-gray-400 hover:text-gold" onClick={() => setMobileMenuOpen(false)}>Eventos</NavLink>
          <NavLink to="/donar" className="block py-2 text-gray-400 hover:text-gold" onClick={() => setMobileMenuOpen(false)}>Donar</NavLink>
          {usuario ? (
             <button onClick={() => { logout(); setMobileMenuOpen(false); }} className="block py-2 w-full text-gray-400 hover:text-gold">Salir</button>
          ) : (
             <NavLink to="/acceso" className="block py-2 text-gray-400 hover:text-gold" onClick={() => setMobileMenuOpen(false)}>Acceso</NavLink>
          )}
        </div>
      )}
    </nav>
  );
}
