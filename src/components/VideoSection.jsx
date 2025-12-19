import { useState, useEffect, useRef } from 'react'
import { apiGet } from '../lib/api'
import { BACKEND_URL } from '../config'

export default function VideoSection() {
  const [video, setVideo] = useState(null)
  const [poster, setPoster] = useState(null)
  const [loading, setLoading] = useState(true)
  
  // Player State
  const videoRef = useRef(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [progress, setProgress] = useState(0)
  const [isMuted, setIsMuted] = useState(false)

  useEffect(() => {
    const fetchMedia = async () => {
      try {
        const data = await apiGet('/media')
        
        // Find a video
        const videos = data.filter(item => item.tipo && item.tipo.startsWith('video/'))
        if (videos.length > 0) {
            setVideo(videos[0])
        } else {
            // Fallback Video
            setVideo({
                id: 'v-demo',
                ruta: 'https://videos.pexels.com/video-files/3195868/3195868-hd_1920_1080_25fps.mp4',
                nombre: 'Reflexión en la Luz',
                external: true
            })
        }

        // Find an image for poster
        const images = data.filter(item => item.tipo && item.tipo.startsWith('image/'))
        if (images.length > 0) {
            setPoster(images[0])
        } else {
             // Fallback Poster
             setPoster({
                id: 'img-demo',
                ruta: 'https://images.unsplash.com/photo-1510936111840-65e151ad71bb?q=80&w=2090&auto=format&fit=crop', 
                external: true
            })
        }

      } catch (error) {
        console.error("Error loading video:", error)
        // Fallback on error
        setVideo({
            id: 'v-demo-err',
            ruta: 'https://videos.pexels.com/video-files/3195868/3195868-hd_1920_1080_25fps.mp4',
            nombre: 'Reflexión en la Luz',
            external: true
        })
      } finally {
        setLoading(false)
      }
    }
    fetchMedia()
  }, [])

  // Helper to get URL
  const getUrl = (item) => {
      if (!item) return ''
      if (item.external) return item.ruta
      return `${BACKEND_URL}/uploads/${item.ruta}`
  }

  // Player Handlers
  const togglePlay = () => {
      if (videoRef.current) {
          if (isPlaying) {
              videoRef.current.pause()
          } else {
              videoRef.current.play()
          }
          setIsPlaying(!isPlaying)
      }
  }

  const handleTimeUpdate = () => {
      if (videoRef.current) {
          const current = videoRef.current.currentTime
          const duration = videoRef.current.duration
          setProgress((current / duration) * 100)
      }
  }

  const handleProgressChange = (e) => {
      if (videoRef.current) {
          const newTime = (e.target.value / 100) * videoRef.current.duration
          videoRef.current.currentTime = newTime
          setProgress(e.target.value)
      }
  }

  const toggleMute = () => {
      if (videoRef.current) {
          videoRef.current.muted = !isMuted
          setIsMuted(!isMuted)
      }
  }

  const toggleFullscreen = () => {
      if (videoRef.current) {
          if (videoRef.current.requestFullscreen) {
              videoRef.current.requestFullscreen()
          }
      }
  }

  if (loading) return null
  if (!video) return null

  return (
    <section className="py-2 bg-obsidian relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
           <div className="max-w-5xl mx-auto">
                <div className="text-center mb-12">
                     <i className="fas fa-play-circle text-gold/50 text-4xl mb-4 animate-pulse"></i>
                     <h3 className="text-3xl font-sacred text-white mb-2">{video.nombre || 'Nuestra Historia en Video'}</h3>
                     <div className="h-1 w-24 bg-gradient-to-r from-transparent via-gold/50 to-transparent mx-auto"></div>
                </div>
                
                {/* Custom Video Player Container */}
                <div className="relative rounded-2xl overflow-hidden border border-white/5 shadow-2xl shadow-black/50 bg-black group mx-auto">
                    
                    <video 
                        ref={videoRef}
                        className="w-full h-auto object-cover block"
                        // poster={getUrl(poster)}
                        onTimeUpdate={handleTimeUpdate}
                        onEnded={() => setIsPlaying(false)}
                        onClick={togglePlay}
                        playsInline
                        style={{ maxHeight: '600px', width: '100%' }}
                    >
                        <source src={getUrl(video)} type="video/mp4" />
                        Tu navegador no soporta el elemento de video.
                    </video>

                    {/* Overlay: Big Play Button (Visible when paused) */}
                    {!isPlaying && (
                        <div 
                            className="absolute inset-0 flex items-center justify-center bg-black/30 cursor-pointer transition-opacity hover:bg-black/40"
                            onClick={togglePlay}
                        >
                            <div className="w-20 h-20 rounded-full border-2 border-gold/50 bg-black/50 backdrop-blur-sm flex items-center justify-center transform transition-transform hover:scale-110 group-hover:border-gold">
                                <i className="fas fa-play text-gold text-2xl ml-1"></i>
                            </div>
                        </div>
                    )}

                    {/* Custom Controls Bar (Visible on hover or when paused) */}
                    <div className={`absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 to-transparent p-6 transition-opacity duration-300 ${isPlaying ? 'opacity-0 group-hover:opacity-100' : 'opacity-100'}`}>
                        <div className="flex flex-col gap-2">
                            {/* Progress Bar */}
                            <input 
                                type="range" 
                                min="0" 
                                max="100" 
                                value={progress} 
                                onChange={handleProgressChange}
                                className="w-full h-1 bg-gray-600 rounded-lg appearance-none cursor-pointer accent-gold"
                            />
                            
                            {/* Buttons Row */}
                            <div className="flex items-center justify-between mt-2">
                                <div className="flex items-center gap-4">
                                    <button onClick={togglePlay} className="text-white hover:text-gold transition-colors">
                                        <i className={`fas ${isPlaying ? 'fa-pause' : 'fa-play'}`}></i>
                                    </button>
                                    
                                    <button onClick={toggleMute} className="text-white hover:text-gold transition-colors">
                                        <i className={`fas ${isMuted ? 'fa-volume-mute' : 'fa-volume-up'}`}></i>
                                    </button>
                                </div>

                                <button onClick={toggleFullscreen} className="text-white hover:text-gold transition-colors">
                                    <i className="fas fa-expand"></i>
                                </button>
                            </div>
                        </div>
                    </div>
                    
                    {/* Decorative Border Overlay */}
                     <div className="absolute inset-0 border border-white/10 rounded-2xl pointer-events-none"></div>
                </div>
           </div>
        </div>
    </section>
  )
}
