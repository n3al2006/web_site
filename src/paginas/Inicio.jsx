import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import MultimediaGallery from '../components/MultimediaGallery'
import VideoSection from '../components/VideoSection'
import ServiceSchedule from '../components/ServiceSchedule'

export default function Inicio() {
  const [verse, setVerse] = useState({
    text: "Todo lo puedo en Cristo que me fortalece.",
    ref: "Filipenses 4:13"
  })

  const verses = [
    { text: "El Señor es mi pastor, nada me faltará.", ref: "Salmos 23:1" },
    { text: "Porque yo sé los planes que tengo para vosotros...", ref: "Jeremías 29:11" },
    { text: "La paz os dejo, mi paz os doy.", ref: "Juan 14:27" },
    { text: "Todo lo puedo en Cristo que me fortalece.", ref: "Filipenses 4:13" }
  ]

  const newVerse = () => {
    const random = verses[Math.floor(Math.random() * verses.length)]
    setVerse(random)
  }

  return (
    <div className="bg-obsidian text-gray-300 font-modern overflow-x-hidden">
      
      {/* Hero Section (Parallax) */}
      <header className="relative h-screen flex items-center justify-center parallax-bg" style={{ 
        backgroundImage: "url('https://images.unsplash.com/photo-1519817914152-22d216bb9170?q=80&w=2072&auto=format&fit=crop')",
        backgroundAttachment: 'fixed',
        backgroundPosition: 'center',
        backgroundSize: 'cover'
      }}>
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-obsidian/90 via-obsidian/50 to-obsidian"></div>
        
        <div className="relative z-10 text-center px-4">
          <div className="inline-block border border-gold/30 p-1 mb-6 rounded-full opacity-0 animate-fade-in-up" style={{ animationDelay: '0.2s', animationFillMode: 'forwards' }}>
            <div className="bg-black/50 backdrop-blur-sm px-6 py-2 rounded-full border border-gold/10">
              <span className="text-gold text-xs uppercase tracking-widest font-bold">Espacio de Paz Digital</span>
            </div>
          </div>
          
          <h1 className="title-h2 text-5xl md:text-8xl font-sacred text-white mb-6 opacity-0 animate-fade-in-up leading-tight" style={{ animationDelay: '0.5s', animationFillMode: 'forwards' }}>
            Bienvenido a <br/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold via-yellow-200 to-gold">Perú</span>
          </h1>
          
          <p className="max-w-xl mx-auto text-lg text-gray-300 font-elegant italic opacity-0 animate-fade-in-up" style={{ animationDelay: '0.8s', animationFillMode: 'forwards' }}>
            "Donde dos o tres se reúnen en mi nombre, allí estoy yo en medio de ellos."
          </p>

          <div className="mt-12 opacity-0 animate-fade-in-up" style={{ animationDelay: '1.1s', animationFillMode: 'forwards' }}>
            <a href="#velas" className="group relative inline-flex items-center justify-center px-8 py-3 overflow-hidden font-medium tracking-tighter text-white bg-transparent border border-gray-600 rounded-lg cursor-pointer hover:border-gold transition-colors duration-300">
              <span className="absolute w-0 h-0 transition-all duration-500 ease-out bg-gold rounded-full group-hover:w-56 group-hover:h-56 opacity-10"></span>
              <span className="relative flex items-center gap-2 font-modern text-sm uppercase tracking-widest">
                Entrar al Santuario <i className="fas fa-arrow-down group-hover:translate-y-1 transition-transform"></i>
              </span>
            </a>
          </div>
        </div>

        {/* Floating Particles */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
            <div className="absolute top-1/4 left-1/4 w-1 h-1 bg-gold rounded-full opacity-50 animate-float" style={{ animationDuration: '4s' }}></div>
            <div className="absolute top-3/4 left-1/3 w-2 h-2 bg-white rounded-full opacity-20 animate-float" style={{ animationDuration: '7s' }}></div>
            <div className="absolute top-1/2 right-1/4 w-1 h-1 bg-gold rounded-full opacity-60 animate-float" style={{ animationDuration: '5s' }}></div>
        </div>
      </header>

      {/* Service Schedule Section */}
      <ServiceSchedule />

      {/* Multimedia Gallery Section */}
      <MultimediaGallery />

      {/* Video Section */}
      <VideoSection />

      {/* Interactive Prayer Wall */}
      <section id="oraciones" className="py-24 bg-charcoal relative">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-start">
            
            {/* Input Side */}
            <div className="glass-panel p-8 rounded-xl sticky top-24 transform transition-all hover:scale-[1.01] duration-500 shadow-2xl shadow-black/50 border border-white/5 bg-black/40 backdrop-blur-md">
                <h3 className="text-2xl font-sacred text-gold mb-6">Deja tu Petición</h3>
                <p className="text-gray-400 mb-8 text-sm leading-relaxed">
                    Escribe tu oración o agradecimiento. Será colocada anónimamente en nuestro muro comunitario.
                </p>
                
                <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                    <div>
                        <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Tu intención</label>
                        <select className="w-full bg-black/40 border border-gray-700 text-gray-300 rounded p-3 focus:border-gold outline-none transition-colors">
                            <option>Salud</option>
                            <option>Familia</option>
                            <option>Gratitud</option>
                            <option>Paz Interior</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Tu Oración</label>
                        <textarea rows="4" className="w-full bg-black/40 border border-gray-700 text-white rounded p-3 focus:border-gold outline-none transition-colors placeholder-gray-700" placeholder="Escribe aquí..."></textarea>
                    </div>
                    <button type="submit" className="w-full bg-gold/10 border border-gold text-gold py-3 rounded uppercase tracking-widest text-xs font-bold hover:bg-gold hover:text-black transition-all flex justify-center items-center gap-2 group">
                        Enviar Petición <i className="fas fa-paper-plane group-hover:translate-x-1 transition-transform"></i>
                    </button>
                </form>
            </div>

            {/* Wall Side */}
            <div>
                <div className="flex justify-between items-end mb-8 border-b border-gray-800 pb-4">
                    <h3 className="text-2xl font-sacred text-white">Muro de la Comunidad</h3>
                    <span className="text-xs text-gray-500 animate-pulse">● En tiempo real</span>
                </div>
                
                <div className="columns-1 sm:columns-2 gap-4 space-y-4">
                    <div className="break-inside-avoid bg-slate-dark/50 p-6 rounded-lg border border-gray-700 hover:border-gray-500 transition-colors">
                        <span className="text-xs font-bold text-blue-400 uppercase mb-2 block">Salud</span>
                        <p className="text-gray-300 font-elegant text-lg italic">"Por la pronta recuperación de mi madre. Gracias Señor."</p>
                        <div className="mt-4 flex justify-between items-center">
                            <span className="text-xs text-gray-600">Hace 2 min</span>
                            <button className="text-gray-500 hover:text-red-500 transition-colors"><i className="far fa-heart"></i></button>
                        </div>
                    </div>

                    <div className="break-inside-avoid bg-slate-dark/50 p-6 rounded-lg border border-gray-700 hover:border-gray-500 transition-colors">
                        <span className="text-xs font-bold text-green-400 uppercase mb-2 block">Gratitud</span>
                        <p className="text-gray-300 font-elegant text-lg italic">"Gracias por el nuevo trabajo y las bendiciones recibidas."</p>
                        <div className="mt-4 flex justify-between items-center">
                            <span className="text-xs text-gray-600">Hace 15 min</span>
                            <button className="text-gray-500 hover:text-red-500 transition-colors"><i className="far fa-heart"></i></button>
                        </div>
                    </div>
                    
                    <div className="break-inside-avoid bg-slate-dark/50 p-6 rounded-lg border border-gray-700 hover:border-gray-500 transition-colors">
                        <span className="text-xs font-bold text-purple-400 uppercase mb-2 block">Familia</span>
                        <p className="text-gray-300 font-elegant text-lg italic">"Pido unión y entendimiento para mis hermanos."</p>
                        <div className="mt-4 flex justify-between items-center">
                            <span className="text-xs text-gray-600">Hace 1 hora</span>
                            <button className="text-gray-500 hover:text-red-500 transition-colors"><i className="far fa-heart"></i></button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
      </section>

      {/* Daily Verse Generator Section */}
      <section id="lectura" className="py-32 bg-obsidian relative flex items-center justify-center">
        <div className="absolute inset-0 opacity-20">
            <img src="https://images.unsplash.com/photo-1490730141103-6cac27aaab94?q=80&w=2070&auto=format&fit=crop" className="w-full h-full object-cover grayscale" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-obsidian"></div>

        <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
            <div className="glass-panel p-10 md:p-16 rounded-2xl shadow-2xl border border-gold/20 bg-black/40 backdrop-blur-md">
                <i className="fas fa-book-open text-4xl text-gold mb-8"></i>
                <h3 className="text-sm font-bold text-gray-400 uppercase tracking-[0.3em] mb-6">Palabra para ti hoy</h3>
                
                <div className="min-h-[120px] flex items-center justify-center">
                    <p className="text-2xl md:text-3xl font-elegant text-white italic leading-relaxed animate-fade-in-up">
                        "{verse.text}"
                    </p>
                </div>
                <p className="text-gold mt-6 font-sacred text-sm animate-fade-in-up">— {verse.ref}</p>

                <div className="mt-10">
                    <button onClick={newVerse} className="px-8 py-3 bg-white text-black font-bold text-xs uppercase tracking-widest hover:bg-gold hover:text-white transition-all transform hover:scale-105 active:scale-95 rounded-sm">
                        Recibir nueva palabra
                    </button>
                </div>
            </div>
        </div>
      </section>
    </div>
  )
}
