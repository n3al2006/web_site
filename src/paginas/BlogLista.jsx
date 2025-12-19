import { useEffect, useState } from 'react'
import { } from 'react'
import { apiGet } from '../lib/api'
import { BACKEND_URL } from '../config'
import { Link } from 'react-router-dom'
import Particles from '../components/Particles.jsx'
import WaveFooter from '../components/WaveFooter.jsx'

export default function BlogLista() {
  const [blogs, setBlogs] = useState([])
  const [err, setErr] = useState('')
  useEffect(() => { (async () => {
    try {
      const data = await apiGet('/blogs?estado=publicado')
      setBlogs(data)
    } catch {
      setErr('No se pudo cargar blogs')
    }
  })() }, [])

  return (
    <>
    <style>{`
      @keyframes slowZoom {
        0% { transform: scale(1); }
        100% { transform: scale(1.15); }
      }
      .animate-slow-zoom {
        animation: slowZoom 20s ease-in-out infinite alternate;
      }
      @keyframes borderRotate {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
      }
      .card-border-light {
        background: conic-gradient(transparent 0deg, transparent 270deg, #D4AF37 360deg);
        animation: borderRotate 8s linear infinite;
      }
      .card-border-hover {
        background: conic-gradient(transparent 0deg, transparent 270deg, #03010c9c 360deg);
        animation: borderRotate 4s linear infinite;
      }
    `}</style>

    {/* Hero Section */}
    <section className="relative h-[60vh] flex items-center justify-center bg-obsidian text-white overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1504052434569-70ad5836ab65?q=80&w=2070&auto=format&fit=crop" 
          alt="Blog Hero" 
          className="w-full h-full object-cover opacity-50 animate-slow-zoom"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/40 to-[#fdfbf7]/10"></div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center mt-10">
        <div className="inline-block border border-gold/30 p-1 mb-6 rounded-full opacity-0 animate-fade-in-up" style={{ animationDelay: '0.1s', animationFillMode: 'forwards' }}>
          <div className="bg-black/40 backdrop-blur-sm px-6 py-2 rounded-full border border-gold/10">
            <span className="text-gold text-xs uppercase tracking-widest font-bold">Fe • Esperanza • Caridad</span>
          </div>
        </div>
        <h1 className="text-5xl md:text-7xl font-sacred text-white mb-6 opacity-0 animate-fade-in-up" style={{ animationDelay: '0.3s', animationFillMode: 'forwards' }}>Blog de la Iglesia</h1>
        <p className="text-xl text-gray-200 font-elegant italic max-w-2xl mx-auto opacity-0 animate-fade-in-up" style={{ animationDelay: '0.5s', animationFillMode: 'forwards' }}>"Yo soy la luz del mundo..." — Juan 8:12</p>
      </div>
      
      <div className="absolute bottom-0 left-0 w-full z-20">
        <WaveFooter height={50} bg="#fdfbf7" />
      </div>
    </section>

    <section id="bg_blogs" className="py-12 bg-[#FDFAF6]">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-royal text-black text-center uppercase">Publicaciones Recientes</h2>
        <div className="flex items-center justify-center gap-3 my-4">
          <div className="h-[2px] bg-gold flex-1 max-w-40"></div>
          <span className="text-gold">⚜</span>
          <div className="h-[2px] bg-gold flex-1 max-w-40"></div>
        </div>
        <p className="text-center text-gray-700 mb-12">Explora nuestros últimos escritos sobre fe, esperanza y vida cristiana.</p>
        {err && <div className="bg-yellow-50 text-yellow-700 border border-yellow-200 rounded px-4 py-2 mb-6 text-center">{err}</div>}
        <div className="grid grid-cols-1 md:!grid-cols-3 gap-8">
          {blogs.map(b => {
            const texto = String(b.contenido || '').replace(/<[^>]+>/g, '').trim()
            return (
              <div key={b.id} className="relative group h-full rounded-xl overflow-hidden p-[2px] shadow-md hover:shadow-xl transition-all duration-500 ease-out hover:-translate-y-2">
                {/* Rotating Border Lights (Cross-fade) */}
                <div className="absolute inset-[-50%] card-border-light transition-opacity duration-500 group-hover:opacity-0"></div>
                <div className="absolute inset-[-50%] card-border-hover opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                <Link to={`/blogs/${b.id}`} className="relative block h-full bg-white rounded-xl overflow-hidden flex flex-col z-10">
                  {b.imagen_portada && (
                    <div className="overflow-hidden h-56 relative shrink-0">
                      <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors z-10"></div>
                      <img src={`${BACKEND_URL}/uploads/${b.imagen_portada}`} alt={b.titulo} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                    </div>
                  )}
                  <div className="p-6 flex flex-col flex-grow">
                    <div className="mb-3">
                      {b.categoria?.nombre && <span className="text-xs font-bold border-b-2 border-b-gold text-gold uppercase tracking-wider">{b.categoria.nombre}</span>}
                    </div>
                    <h3 className="font-modern text-2xl font-bold text-gray-600 mb-3 group-hover:text-gold transition-colors">{b.titulo}</h3>
                    <p className="text-gray-700 font-modern text-justify leading-relaxed line-clamp-[5] mb-4 flex-grow">{texto}</p>
                    <div className="pt-4 border-t border-gray-100 mt-auto flex items-center text-gold font-semibold text-sm group-hover:translate-x-2 transition-transform">
                      Leer artículo completo <span className="ml-2 text-gold">→</span>
                    </div>
                  </div>
                </Link>
              </div>
            )})}
        </div>
      </div>
    </section>
    </>
  )
}
import SocialShare from '../components/SocialShare'
