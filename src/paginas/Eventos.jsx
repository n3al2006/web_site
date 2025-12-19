import { useEffect, useState } from 'react'
import { apiGet, apiPost } from '../lib/api'
import { BACKEND_URL } from '../config'

export default function Eventos() {
  const [items, setItems] = useState([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [focusMode, setFocusMode] = useState(false) // true = full screen (no thumbnails), false = browse mode
  const [expansion, setExpansion] = useState(null) // { rect, image, expanded } for FLIP animation
  const [msg, setMsg] = useState('')
  const [err, setErr] = useState('')

  useEffect(() => {
    apiGet('/eventos?estado=publicado').then(data => {
      setItems(data)
    }).catch(() => {})
  }, [])

  async function registrar(e) {
    e.preventDefault()
    const form = e.target
    const nombre = form.nombre.value
    const email = form.email.value
    const id = items[currentIndex].id
    
    setMsg(''); setErr('')
    try {
      await apiPost(`/eventos/${id}/registrar`, { nombre, email })
      setMsg('Registro enviado exitosamente. Te esperamos.')
      form.reset()
    } catch { setErr('No se pudo registrar. Intenta nuevamente.') }
  }

  const currentEvent = items[currentIndex]

  // If no events, show placeholder
  if (!items.length) {
    return (
      <div className="h-screen bg-black flex items-center justify-center text-white">
        <p className="text-xl font-serif">Cargando eventos...</p>
      </div>
    )
  }

  return (
    <div className="relative h-screen w-full bg-black overflow-hidden font-sans">
      {/* EXPANSION OVERLAY (FLIP Animation) */}
      {expansion && (
        <div 
          className="fixed z-50 transition-all duration-700 ease-in-out bg-black overflow-hidden"
          style={{
            top: expansion.expanded ? 0 : expansion.rect.top,
            left: expansion.expanded ? 0 : expansion.rect.left,
            width: expansion.expanded ? '100vw' : expansion.rect.width,
            height: expansion.expanded ? '100vh' : expansion.rect.height,
            borderRadius: expansion.expanded ? 0 : '0.75rem',
          }}
        >
          {expansion.image ? (
            <div className="relative w-full h-full">
              <img 
                src={`${BACKEND_URL}/uploads/${expansion.image}`} 
                className={`w-full h-full object-cover transition-opacity duration-700 ${expansion.expanded ? 'opacity-60' : 'opacity-100'}`} 
                alt="Expanding event"
              />
              {/* Overlay Gradients - Fading in during expansion */}
              <div className={`absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent transition-opacity duration-700 ${expansion.expanded ? 'opacity-100' : 'opacity-0'}`}></div>
              <div className={`absolute inset-0 bg-gradient-to-r from-black/90 via-black/20 to-transparent transition-opacity duration-700 ${expansion.expanded ? 'opacity-100' : 'opacity-0'}`}></div>
              <div className={`absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black/90 to-transparent z-10 transition-opacity duration-700 ${expansion.expanded ? 'opacity-100' : 'opacity-0'}`}></div>
            </div>
          ) : (
             <div className="w-full h-full bg-royal/40 flex items-center justify-center">
                <i className="fas fa-calendar-alt text-9xl text-white/10"></i>
             </div>
          )}
        </div>
      )}

      {/* BACKGROUND IMAGE (The "Main Event" Banner) */}
      <div className="absolute inset-0 z-0 transition-opacity duration-1000 ease-in-out">
        {/* We map all images but only show current to allow smooth crossfade if we wanted, 
            but for now a single img with key update is simpler for React key-based transition */}
        <div key={currentEvent.id} className="absolute inset-0 animate-fade-in">
           {currentEvent.imagen ? (
             <img 
               src={`${BACKEND_URL}/uploads/${currentEvent.imagen}`} 
               alt={currentEvent.titulo} 
               className="w-full h-full object-cover opacity-60"
             />
           ) : (
             <div className="w-full h-full bg-royal/40 flex items-center justify-center">
                <i className="fas fa-calendar-alt text-9xl text-white/10"></i>
             </div>
           )}
           <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>
           <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/20 to-transparent"></div>
           <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black/90 to-transparent z-10"></div>
        </div>
      </div>

      {/* MAIN CONTENT (Details of selected event) */}
      <div className={`absolute inset-0 z-10 flex flex-col justify-center px-8 md:px-20 pt-32 transition-all duration-700 ${focusMode ? 'pb-20' : 'pb-64'}`}>
        <div className="max-w-4xl animate-slide-in-right">
          {/* Date - Top Label */}
          {currentEvent.fecha_inicio && (
            <div className="mb-2">
              <span className="text-gold font-bold uppercase tracking-widest text-sm md:text-base">
                {new Date(currentEvent.fecha_inicio).toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
              </span>
            </div>
          )}

          {/* Title */}
          <h1 className="text-6xl md:text-7xl font-modern font-bold text-white mb-6 leading-tight drop-shadow-lg">
            {currentEvent.titulo}
          </h1>

          {/* Meta Info - Vertical List (Time & Location) */}
          <div className="flex flex-col gap-3 mb-8 border-l-2 border-gold/50 pl-6">
            {currentEvent.fecha_inicio && (
              <div className="flex items-center gap-3 text-white/90 text-lg">
                <div className="w-8 flex justify-center"><i className="far fa-clock text-gold text-xl"></i></div>
                <span className="font-light tracking-wide capitalize">
                  {new Date(currentEvent.fecha_inicio).toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit', hour12: true })}
                </span>
              </div>
            )}
            
            {currentEvent.lugar && (
              <div className="flex items-center gap-3 text-white/90 text-lg">
                <div className="w-8 flex justify-center"><i className="fas fa-map-marker-alt text-gold text-xl"></i></div>
                <span className="font-light tracking-wide">
                  {currentEvent.lugar}
                </span>
              </div>
            )}
          </div>

          <div className="text-xl font-modern md:text-xl text-gray-200 max-w-2xl mb-8 leading-relaxed drop-shadow-md">
            <div dangerouslySetInnerHTML={{ __html: currentEvent.descripcion || '' }} />
          </div>
        </div>
      </div>

      {/* THUMBNAILS STRIP (Visible only if NOT in focus mode) */}
      <div className={`absolute bottom-0 left-0 w-full z-20 p-8 transition-transform duration-700 ease-in-out ${focusMode ? 'translate-y-full opacity-0' : 'translate-y-0 opacity-100'}`}>
        <h3 className="text-white/80 font-serif text-lg mb-4 ml-2">Más Eventos</h3>
        <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
          {items.map((ev, idx) => {
            if (idx === currentIndex) return null // Hide current from list? Or keep it? Usually nice to keep or mark active. Let's keep but mark active.
            return (
              <button 
                key={ev.id} 
                onClick={(e) => {
                  // FLIP Animation Logic
                  const rect = e.currentTarget.getBoundingClientRect()
                  setExpansion({ rect, image: ev.imagen, expanded: false })
                  
                  // Trigger expansion next tick
                  setTimeout(() => {
                    setExpansion(prev => ({ ...prev, expanded: true }))
                  }, 20)

                  // After animation, switch state
                  setTimeout(() => {
                    setCurrentIndex(idx)
                    setFocusMode(true)
                    setExpansion(null)
                    setMsg('')
                    setErr('')
                  }, 700)
                }}
                className="group relative flex-shrink-0 w-64 h-36 rounded-xl overflow-hidden border border-white/10 hover:border-gold transition-all duration-300 hover:scale-105"
              >
                {ev.imagen ? (
                  <img src={`${BACKEND_URL}/uploads/${ev.imagen}`} alt={ev.titulo} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                ) : (
                  <div className="w-full h-full bg-gray-800 flex items-center justify-center"><i className="fas fa-church text-white/20"></i></div>
                )}
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/10 transition-colors"></div>
                <div className="absolute bottom-0 left-0 w-full p-3 bg-gradient-to-t from-black via-black/80 to-transparent">
                  <p className="text-white font-bold text-sm truncate">{ev.titulo}</p>
                  <p className="text-gold text-xs">{new Date(ev.fecha_inicio).toLocaleDateString()}</p>
                </div>
              </button>
            )
          })}
        </div>
      </div>

      {/* CLOSE / EXIT FOCUS BUTTON */}
      {focusMode && (
        <button 
          onClick={() => setFocusMode(false)}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-30 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white rounded-full w-12 h-12 flex items-center justify-center transition-all duration-300 animate-bounce-slow"
          title="Ver más eventos"
        >
          <i className="fas fa-times text-xl hover:text-gold"></i>
        </button>
      )}

      {/* Global Styles for Animations */}
      <style>{`
        .scrollbar-hide::-webkit-scrollbar {
            display: none;
        }
        .scrollbar-hide {
            -ms-overflow-style: none;
            scrollbar-width: none;
        }
        @keyframes slideInRight {
          from { opacity: 0; transform: translateX(-50px); }
          to { opacity: 1; transform: translateX(0); }
        }
        .animate-slide-in-right {
          animation: slideInRight 0.8s ease-out forwards;
        }
        @keyframes zoomEffect {
          from { opacity: 0; transform: scale(0.85); filter: blur(10px); }
          to { opacity: 1; transform: scale(1); filter: blur(0); }
        }
        .animate-zoom-in {
          animation: zoomEffect 0.8s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        @keyframes bounceSlow {
          0%, 100% { transform: translate(-50%, 0); }
          50% { transform: translate(-50%, -10px); }
        }
        .animate-bounce-slow {
          animation: bounceSlow 2s infinite;
        }
      `}</style>
    </div>
  )
}
