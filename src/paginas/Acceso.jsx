import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { apiPost } from '../lib/api'
import { useAuth } from '../context/AuthContext'

export default function Acceso() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '' })
  const [err, setErr] = useState('')
  const [loading, setLoading] = useState(false)

  async function ingresar() {
    setErr('')
    setLoading(true)
    try {
      const res = await apiPost('/auth/login', form)
      login(res.token, res.usuario)
      navigate('/admin', { replace: true })
    } catch {
      setErr('Credenciales inválidas. Por favor verifique.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-obsidian py-20 px-4">
        {/* Background Overlay */}
        <div className="absolute inset-0 z-0 overflow-hidden">
            <div className="absolute inset-0 bg-black/60 z-10"></div>
            <img 
                src="https://images.unsplash.com/photo-1519817914152-22d216bb9170?q=80&w=2072&auto=format&fit=crop" 
                className="w-full h-full object-cover opacity-80" 
                alt="Fondo Santuario"
            />
        </div>

        {/* Login Card */}
        <div className="relative z-10 w-full max-w-md animate-fade-in-up">
            <div className="glass-panel p-8 md:p-12 rounded-2xl shadow-2xl border border-gold/20 bg-black/40 backdrop-blur-md">
                
                {/* Header */}
                <div className="text-center mb-10">
                    <i className="fas fa-church text-4xl text-gold mb-4 animate-pulse"></i>
                    <h2 className="text-3xl font-sacred text-white mb-2">Acceso al Santuario</h2>
                    <p className="text-gray-400 font-elegant italic">"Yo soy la puerta; el que por mí entrare, será salvo."</p>
                </div>

                {/* Error Message */}
                {err && (
                    <div className="mb-6 p-4 rounded bg-red-900/20 border border-red-500/50 text-red-200 text-sm flex items-center gap-3">
                        <i className="fas fa-exclamation-circle"></i>
                        {err}
                    </div>
                )}

                <form className="space-y-6" onSubmit={e => { e.preventDefault(); ingresar() }}>
                    <div>
                        <label className="block text-xs uppercase tracking-widest text-gold mb-2 font-bold ml-1">Email</label>
                        <div className="relative">
                            <i className="fas fa-envelope absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"></i>
                            <input 
                                type="email"
                                className="w-full bg-black/50 border border-gray-700 text-white rounded-lg py-3 pl-12 pr-4 focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-all placeholder-gray-600"
                                placeholder="nombre@ejemplo.com"
                                value={form.email} 
                                onChange={e => setForm({ ...form, email: e.target.value })}
                                required
                            />
                        </div>
                    </div>
                    
                    <div>
                        <label className="block text-xs uppercase tracking-widest text-gold mb-2 font-bold ml-1">Contraseña</label>
                        <div className="relative">
                            <i className="fas fa-lock absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"></i>
                            <input 
                                type="password" 
                                className="w-full bg-black/50 border border-gray-700 text-white rounded-lg py-3 pl-12 pr-4 focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-all placeholder-gray-600"
                                placeholder="••••••••"
                                value={form.password} 
                                onChange={e => setForm({ ...form, password: e.target.value })}
                                required
                            />
                        </div>
                    </div>

                    <button 
                        type="submit" 
                        disabled={loading}
                        className="w-full mt-8 bg-gold text-black font-bold py-3 rounded-lg uppercase tracking-widest hover:bg-white transition-all transform hover:-translate-y-1 shadow-lg shadow-gold/20 disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center gap-2"
                    >
                        {loading ? (
                            <>
                                <i className="fas fa-circle-notch fa-spin"></i> Verificando...
                            </>
                        ) : (
                            <>
                                Ingresar <i className="fas fa-arrow-right"></i>
                            </>
                        )}
                    </button>
                </form>

                <div className="mt-8 text-center">
                    <a href="/" className="text-gray-500 hover:text-gold text-xs uppercase tracking-widest transition-colors border-b border-transparent hover:border-gold pb-1">
                        Volver al inicio
                    </a>
                </div>
            </div>
        </div>
    </div>
  )
}
