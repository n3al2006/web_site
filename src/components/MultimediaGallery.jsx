import { useState, useEffect } from 'react'
import { apiGet } from '../lib/api'
import { BACKEND_URL } from '../config'

export default function MultimediaGallery() {
  const [images, setImages] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)

  const handleImageChange = (newIndex) => {
    if (isAnimating) return
    setIsAnimating(true)
    setTimeout(() => {
        setSelectedIndex(newIndex)
        setIsAnimating(false)
    }, 500)
  }

    useEffect(() => {
    const fetchImages = async () => {
      try {
        const data = await apiGet('/media')
        
        // Process Images
        const photos = data.filter(item => item.tipo && item.tipo.startsWith('image/'))
        if (photos.length > 0) {
            setImages(photos)
        } else {
            // Fallback/Demo images
            setImages([
                { id: 1, ruta: 'https://images.unsplash.com/photo-1510936111840-65e151ad71bb?q=80&w=2090&auto=format&fit=crop', nombre: 'Comunidad', external: true },
                { id: 2, ruta: 'https://images.unsplash.com/photo-1543615594-5b72183576d4?q=80&w=1974&auto=format&fit=crop', nombre: 'Fe y Esperanza', external: true },
                { id: 3, ruta: 'https://images.unsplash.com/photo-1438232992991-995b7058bbb3?q=80&w=2073&auto=format&fit=crop', nombre: 'Luz Interior', external: true },
                { id: 4, ruta: 'https://images.unsplash.com/photo-1515162305285-0293e4767cc2?q=80&w=2071&auto=format&fit=crop', nombre: 'Celebración', external: true }
            ])
        }

      } catch (error) {
        console.error("Error loading images:", error)
        // Fallback on error
        setImages([
            { id: 1, ruta: 'https://images.unsplash.com/photo-1510936111840-65e151ad71bb?q=80&w=2090&auto=format&fit=crop', nombre: 'Comunidad', external: true },
            { id: 2, ruta: 'https://images.unsplash.com/photo-1543615594-5b72183576d4?q=80&w=1974&auto=format&fit=crop', nombre: 'Fe y Esperanza', external: true },
            { id: 3, ruta: 'https://images.unsplash.com/photo-1438232992991-995b7058bbb3?q=80&w=2073&auto=format&fit=crop', nombre: 'Luz Interior', external: true },
            { id: 4, ruta: 'https://images.unsplash.com/photo-1515162305285-0293e4767cc2?q=80&w=2071&auto=format&fit=crop', nombre: 'Celebración', external: true }
        ])
      } finally {
        setLoading(false)
      }
    }
    fetchImages()
  }, [])

  useEffect(() => {
    if (images.length === 0) return
    const interval = setInterval(() => {
      handleImageChange((selectedIndex + 1) % images.length)
    }, 8000)
    return () => clearInterval(interval)
  }, [images.length, selectedIndex, isAnimating])

  if (loading) return <div className="text-center py-20 text-gold animate-pulse">Cargando galería...</div>
  if (images.length === 0) return null

  // Helper to get image URL
  const getUrl = (img) => {
      if (!img) return ''
      if (img.external) return img.ruta
      return `${BACKEND_URL}/uploads/${img.ruta}`
  }

  // Determine indices for the grid
  const mainImage = images[selectedIndex]
  const next1 = images[(selectedIndex + 1) % images.length]
  const next2 = images[(selectedIndex + 2) % images.length]
  const next3 = images[(selectedIndex + 3) % images.length]

  return (
    <section className="py-10 bg-obsidian relative overflow-hidden">
        {/* Background Ambient Glow */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-gold/5 to-transparent pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
            <div className="text-center mb-16">
                <i className="fas fa-images text-gold/50 text-3xl mb-4 animate-pulse"></i>
                <h2 className="title-h2 text-4xl font-sacred text-white mb-4">Galería de Vida</h2>
                <p className="text-gray-400 font-elegant text-xl">Momentos capturados de nuestra comunidad.</p>
            </div>

            {/* Bento Grid Layout - Fixed Heights with Strict Constraints */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 h-[500px] md:h-[600px] w-full max-w-full">
                
                {/* Main Large Box (Left - Spans 3 cols) */}
                <div className="md:col-span-3 h-full relative rounded-2xl overflow-hidden group border border-white/5 cursor-pointer shadow-2xl shadow-black/50 bg-black min-h-0 min-w-0">
                    
                    {/* Interactive Transition Loader */}
                    <div className={`absolute inset-0 flex items-center justify-center z-0 transition-opacity duration-300 ${isAnimating ? 'opacity-100' : 'opacity-0'}`}>
                         <div className="relative flex items-center justify-center">
                             <div className="w-20 h-20 border-2 border-gold/10 rounded-full absolute animate-ping"></div>
                             <div className="w-16 h-16 border-2 border-t-gold border-r-transparent border-b-gold border-l-transparent rounded-full animate-spin"></div>
                             <i className="fas fa-eye text-gold/80 text-xl absolute"></i>
                         </div>
                    </div>

                    <img 
                        src={getUrl(mainImage)} 
                        alt={mainImage?.nombre}
                        className={`w-full h-full object-cover transition-all duration-500 relative z-10 group-hover:scale-105 block ${isAnimating ? 'opacity-0 scale-105 blur-sm' : 'opacity-100 scale-100 blur-0'}`}
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-8 z-20">
                        <div>
                            <h3 className="text-white font-sacred text-2xl">{mainImage?.nombre || 'Galería'}</h3>
                            <p className="text-gold text-sm uppercase tracking-widest mt-1">Principal</p>
                        </div>
                    </div>
                </div>

                {/* Right Column (Thumbnails) */}
                <div className="md:col-span-1 grid grid-rows-3 gap-4 h-full min-h-0 min-w-0">
                    {/* Top Right */}
                    <div 
                        className="relative w-full h-full rounded-xl overflow-hidden border border-white/5 cursor-pointer group bg-black min-h-0 min-w-0"
                        onClick={() => handleImageChange((selectedIndex + 1) % images.length)}
                    >
                        {/* Small Loader for Thumbnail */}
                        <div className={`absolute inset-0 flex items-center justify-center z-0 transition-opacity duration-300 ${isAnimating ? 'opacity-100' : 'opacity-0'}`}>
                             <div className="w-8 h-8 border-2 border-t-gold border-r-transparent border-b-gold border-l-transparent rounded-full animate-spin"></div>
                        </div>

                        <img 
                            src={getUrl(next1)} 
                            className={`w-full h-full object-cover transition-all duration-500 relative z-10 group-hover:brightness-110 group-hover:scale-105 block ${isAnimating ? 'opacity-0 blur-sm' : 'opacity-100 blur-0'}`}
                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        />
                        <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-colors z-20"></div>
                    </div>

                    {/* Middle Right */}
                    <div 
                        className="relative w-full h-full rounded-xl overflow-hidden border border-white/5 cursor-pointer group bg-black min-h-0 min-w-0"
                        onClick={() => handleImageChange((selectedIndex + 2) % images.length)}
                    >
                        <img 
                            src={getUrl(next2)} 
                            className="w-full h-full object-cover transition-all duration-500 group-hover:brightness-110 group-hover:scale-105 block"
                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        />
                         <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-colors"></div>
                    </div>

                     {/* Bottom Right */}
                     <div 
                        className="relative w-full h-full rounded-xl overflow-hidden border border-white/5 cursor-pointer group bg-black min-h-0 min-w-0"
                        onClick={() => handleImageChange((selectedIndex + 3) % images.length)}
                    >
                        <img 
                            src={getUrl(next3)} 
                            className="w-full h-full object-cover transition-all duration-500 group-hover:brightness-110 group-hover:scale-105 block"
                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        />
                         <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-colors"></div>
                    </div>
                </div>
            </div>
        </div>
    </section>
  )
}
