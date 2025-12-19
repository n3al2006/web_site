import { useEffect, useState } from 'react'
import { apiGet } from '../lib/api'
import { API_URL, BACKEND_URL } from '../config'

export default function ServiceSchedule() {
  const [servicios, setServicios] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchServicios() {
      try {
        const data = await apiGet('/servicios')
        // Filter active services and sort by date (though API already sorts)
        const activeServices = data.filter(s => s.activo !== false)
        setServicios(activeServices)
      } catch (error) {
        console.error("Error loading services:", error)
      } finally {
        setLoading(false)
      }
    }
    fetchServicios()
  }, [])

  if (loading) return null // Or a loader

  if (servicios.length === 0) return null

  // Helper to chunk the array into groups of 4
  const chunkedServicios = []
  for (let i = 0; i < servicios.length; i += 4) {
    chunkedServicios.push(servicios.slice(i, i + 4))
  }

  return (
    <section className="py-12 bg-obsidian relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-10">
        <div className="absolute top-10 left-10 w-64 h-64 bg-gold rounded-full blur-[100px]"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-blue-900 rounded-full blur-[120px]"></div>
      </div>

      <div className="max-w-[90rem] mx-auto px-6 relative z-10 w-full">
        <div className="text-center mb-12">
          <span className="text-gold text-xs uppercase tracking-[0.2em] font-bold mb-4 block">Nuestros Encuentros</span>
          <h2 className="text-4xl md:text-5xl font-sacred text-white mb-6">Horarios de Culto</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-gold to-transparent mx-auto"></div>
        </div>

        {/* Desktop Horizontal Timeline */}
        <div className="hidden md:block w-full mt-10">
          {chunkedServicios.map((rowServices, rowIndex) => (
            <div key={rowIndex} className="relative w-full mb-[28rem]">
                {/* Main Horizontal Line */}
                <div className="absolute top-2.5 left-0 w-full h-0.5 bg-white/10 -translate-y-1/2 rounded-full"></div>
                
                <div className="grid grid-cols-4 w-full gap-8">
                    {rowServices.map((servicio, index) => {
                        const globalIndex = rowIndex * 4 + index
                        return (
                            <div key={servicio.id} className="relative flex flex-col items-center group">
                            
                            {/* The Dot */}
                            <div className="w-5 h-5 rounded-full bg-obsidian border-2 border-gold z-10 relative transition-all duration-300 group-hover:scale-150 group-hover:bg-gold shadow-[0_0_15px_rgba(212,175,55,0.5)]">
                                <div className="absolute inset-0 m-1 bg-gold rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
                            </div>

                            {/* Content Container */}
                            <div className="absolute w-64 flex flex-col items-center transition-all duration-500 opacity-90 group-hover:opacity-100 group-hover:translate-y-0 top-full mt-8 -translate-y-2">
                                
                                {/* Direction Arrow (Chevron) */}
                                <div className="text-gold text-2xl absolute transition-transform duration-300 -top-8 group-hover:translate-y-1">
                                    <i className="fas fa-chevron-down"></i>
                                </div>

                                {/* Card Content */}
                                <div className="text-center w-full relative">
                                    {/* Number Watermark */}
                                    <span className="text-gold/5 text-6xl font-black absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 select-none pointer-events-none">
                                        {String(globalIndex + 1).padStart(2, '0')}
                                    </span>

                                    <span className="text-gold font-bold text-sm uppercase tracking-widest mb-2 block relative z-10">
                                        {new Date(servicio.fecha_hora).toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
                                    </span>
                                    
                                    <h3 className="text-2xl font-bold text-white mb-2 leading-tight relative z-10">
                                        {servicio.nombre_servicio}
                                    </h3>

                                    <div className="text-gray-400 text-sm mb-3">
                                        <i className="far fa-clock mr-2 text-gold/70"></i>
                                        {new Date(servicio.fecha_hora).toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit', hour12: true })}
                                    </div>

                                    <div className="text-xs text-gray-500 uppercase tracking-wider mb-4 flex items-center justify-center gap-2">
                                        <i className="fas fa-map-marker-alt text-gold"></i>
                                        {servicio.lugar}
                                    </div>

                                    {/* Ministro (Optional) */}
                                    {servicio.ministro && (
                                        <div className="flex flex-col items-center gap-1 mt-2">
                                            <span className="text-[10px] text-gold/70 uppercase tracking-widest">A cargo de:</span>
                                            <div className="flex items-center justify-center gap-3 bg-white/5 py-2 px-4 rounded-full mx-auto w-fit border border-white/5">
                                                {servicio.ministro.foto ? (
                                                    <img 
                                                        src={`${BACKEND_URL}/uploads/${servicio.ministro.foto}`} 
                                                        alt={servicio.ministro.nombre} 
                                                        className="w-8 h-8 rounded-full object-cover border border-gold/30"
                                                    />
                                                ) : (
                                                    <div className="w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center text-xs">
                                                        {servicio.ministro.nombre.charAt(0)}
                                                    </div>
                                                )}
                                                <span className="text-sm text-gray-300 font-medium">{servicio.ministro.nombre}</span>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>

                            </div>
                        )
                    })}
                </div>
            </div>
          ))}
        </div>

        {/* Mobile Vertical Timeline */}
        <div className="md:hidden relative space-y-0">
            {/* Vertical Line */}
            <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-white/10"></div>

            {servicios.map((servicio, index) => (
                <div key={servicio.id} className="relative pl-16 py-6 group">
                    {/* Dot */}
                    <div className="absolute left-6 top-10 w-4 h-4 -translate-x-1/2 rounded-full bg-obsidian border-2 border-gold z-10 group-hover:scale-125 transition-transform duration-300 shadow-[0_0_10px_rgba(212,175,55,0.3)]"></div>
                    
                    {/* Card */}
                    <div className="bg-white/5 backdrop-blur-sm border border-white/5 rounded-xl p-5 hover:border-gold/30 transition-colors">
                        <div className="flex justify-between items-start mb-2">
                            <span className="text-gold font-bold text-xs uppercase tracking-widest">
                                {new Date(servicio.fecha_hora).toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
                            </span>
                            <span className="text-gray-400 text-xs flex items-center">
                                <i className="far fa-clock mr-1"></i>
                                {new Date(servicio.fecha_hora).toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit', hour12: true })}
                            </span>
                        </div>
                        
                        <h3 className="text-xl font-bold text-white mb-1">
                            {servicio.nombre_servicio}
                        </h3>
                        <p className="text-gray-500 text-sm mb-3 flex items-center gap-2">
                            <i className="fas fa-map-marker-alt text-gold text-xs"></i>
                            {servicio.lugar}
                        </p>
                        
                        {servicio.ministro && (
                             <div className="flex flex-col gap-1 mt-3 pt-3 border-t border-white/5">
                                <span className="text-[10px] text-gold/70 uppercase tracking-widest">A cargo de:</span>
                                <div className="flex items-center gap-3">
                                    {servicio.ministro.foto && (
                                        <img 
                                            src={`${BACKEND_URL}/uploads/${servicio.ministro.foto}`} 
                                            alt={servicio.ministro.nombre} 
                                            className="w-8 h-8 rounded-full object-cover"
                                        />
                                    )}
                                    <span className="text-sm text-gray-300">{servicio.ministro.nombre}</span>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            ))}
        </div>

      </div>
    </section>
  )
}
