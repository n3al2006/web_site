import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-black py-12 border-t border-gray-900 text-center">
        <div className="max-w-7xl mx-auto px-6">
            <Link to="/" className="text-gray-600 hover:text-white font-sacred text-2xl transition-colors block mb-8">
                <i className="fas fa-church mr-2"></i> SANTUARIO
            </Link>
            
            <div className="flex justify-center space-x-8 mb-8">
                <a href="#" className="text-gray-600 hover:text-gold text-xl transition-transform hover:-translate-y-1"><i className="fab fa-instagram"></i></a>
                <a href="#" className="text-gray-600 hover:text-gold text-xl transition-transform hover:-translate-y-1"><i className="fab fa-twitter"></i></a>
                <a href="#" className="text-gray-600 hover:text-gold text-xl transition-transform hover:-translate-y-1"><i className="fab fa-youtube"></i></a>
            </div>

            <div className="mb-8 flex flex-wrap justify-center gap-6 text-xs font-bold uppercase tracking-widest text-gray-600">
                <Link to="/blogs" className="hover:text-gold transition-colors">Blogs</Link>
                <Link to="/eventos" className="hover:text-gold transition-colors">Eventos</Link>
                <Link to="/donar" className="hover:text-gold transition-colors">Donar</Link>
                <Link to="/contacto" className="hover:text-gold transition-colors">Contacto</Link>
            </div>

            <p className="text-gray-700 text-xs font-modern uppercase tracking-widest">
                &copy; {new Date().getFullYear()} Iglesia ----. Desarrollado por <span className="text-gold">n3al</span>.
            </p>
        </div>
    </footer>
  );
}
