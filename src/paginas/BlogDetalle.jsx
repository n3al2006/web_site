import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { apiGet } from '../lib/api'
import { BACKEND_URL } from '../config'
import SocialShare from '../components/SocialShare'

export default function BlogDetalle() {
  const { id } = useParams()
  const [blog, setBlog] = useState(null)
  const [sugeridos, setSugeridos] = useState([])
  const [err, setErr] = useState('')

  useEffect(() => { (async () => {
    try {
      const data = await apiGet(`/blogs/${id}`)
      setBlog(data)
      // Cargar sugeridos (excluyendo el actual)
      const todos = await apiGet('/blogs?estado=publicado')
      const otros = todos.filter(b => b.id !== Number(id)).slice(0, 3)
      setSugeridos(otros)
    } catch {
      setErr('No se pudo cargar el blog')
    }
  })() }, [id])

  if (err) return <section className="py-12"><div className="max-w-4xl mx-auto px-4 text-center text-red-600">{err}</div></section>
  if (!blog) return <section className="py-12"><div className="max-w-4xl mx-auto px-4 text-center">Cargando…</div></section>

  return (
    <section className="py-12 bg-[#fdfbf7] min-h-screen">
      <div className="max-w-7xl mx-auto px-4">
        
        {/* Header Navigation */}
        <div className="mb-8">
          <Link to="/blogs" className="inline-flex items-center text-royal font-bold hover:text-gold transition-colors">
            <span className="mr-2">←</span> Volver al listado
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Main Content (2/3) */}
          <div className="lg:col-span-2">
            {/* Featured Image */}
            {blog.imagen_portada && (
              <div className="rounded-2xl overflow-hidden shadow-lg mb-8 h-[400px]">
                <img 
                  src={`${BACKEND_URL}/uploads/${blog.imagen_portada}`} 
                  alt={blog.titulo} 
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            {/* Meta Info */}
            <div className="flex items-center gap-4 mb-6">
              {blog.categoria?.nombre && (
                <span className="bg-green-100 text-green-800 text-xs font-bold px-3 py-1 border border-green-300 rounded-full uppercase tracking-wide">
                  {blog.categoria.nombre}
                </span>
              )}
              <span className="text-gray-500 text-sm">
                {blog.createdAt && !isNaN(new Date(blog.createdAt).getTime()) 
                  ? new Date(blog.createdAt).toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' })
                  : ''}
              </span>
              <span className="text-gold text-xl">•</span>
              <span className="text-gray-500 text-sm">5 min de lectura</span>
            </div>

            {/* Title */}
            <h2 className="text-4xl md:text-4xl font-serif font-bold text-gray-600 mb-8 leading-tight">
              {blog.titulo}
            </h2>

            {/* Author (Static for now, can be dynamic later) */}
            <div className="flex items-center gap-4 mb-8 border-b border-gray-200 pb-8">
              <div className="w-12 h-12 bg-royal text-white rounded-full flex items-center justify-center font-bold text-xl font-serif">
                A
              </div>
              <div>
                <p className="font-bold text-royal">Administrador</p>
                <p className="text-xs text-gray-500 uppercase tracking-wide">Editor de Contenido</p>
              </div>
            </div>

            {/* Content Body */}
            <article className="prose prose-lg prose-royal max-w-none text-gray-700 leading-relaxed font-modern">
              <div dangerouslySetInnerHTML={{ __html: blog.contenido }} />
            </article>

            {/* Quote Block (Example decoration) */}
            <div className="my-12 p-8 bg-[#fffaf0] border-l-4 border-gold rounded-r-xl italic text-gray-500 text-lg font-serif shadow-sm">
              "El conocimiento es la herramienta más poderosa para el cambio espiritual."
            </div>

            {/* Share Section */}
            <div className="mt-12 pt-8 border-t border-gray-200">
              <h3 className="font-bold text-royal mb-4">Compartir este artículo:</h3>
              <SocialShare title={blog.titulo} />
            </div>
          </div>

          {/* Sidebar (1/3) */}
          <aside className="lg:col-span-1 space-y-12">
            
            {/* Suggested Posts */}
            <div>
              <div className="flex items-center justify-between border-b-2 border-gold pb-2 mb-6">
                <h3 className="font-bold text-xl text-royal">Te sugerimos</h3>
                <span className="text-gold text-xl">⚡</span>
              </div>
              
              <div className="space-y-6">
                {sugeridos.map(s => (
                  <Link to={`/blogs/${s.id}`} key={s.id} className="flex gap-4 group">
                    <div className="w-24 h-24 rounded-lg overflow-hidden shrink-0">
                      {s.imagen_portada ? (
                        <img 
                          src={`${BACKEND_URL}/uploads/${s.imagen_portada}`} 
                          alt={s.titulo} 
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110" 
                        />
                      ) : (
                        <div className="w-full h-full bg-gray-200 flex items-center justify-center text-gray-400">
                          <i className="fas fa-image"></i>
                        </div>
                      )}
                    </div>
                    <div>
                      <h4 className="font-bold text-royal group-hover:text-gold transition-colors line-clamp-3 leading-snug text-sm">
                        {s.titulo}
                      </h4>
                      <span className="text-xs text-gray-400 mt-2 block uppercase">
                        {s.createdAt && !isNaN(new Date(s.createdAt).getTime())
                          ? new Date(s.createdAt).toLocaleDateString('es-ES', { month: 'short', day: 'numeric' })
                          : ''}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Newsletter / Community Box */}
            <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
              <h3 className="font-bold text-royal mb-2">Únete a la comunidad</h3>
              <p className="text-sm text-gray-600 mb-4">Recibe las últimas noticias y bendiciones en tu correo.</p>
              <form className="space-y-3" onSubmit={e => e.preventDefault()}>
                <input 
                  type="email" 
                  placeholder="tu@email.com" 
                  className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:border-gold text-sm"
                />
                <button className="w-full border text-gold font-bold py-2 hover:bg-gold hover:text-white transition-all duration-200 ease-out">
                  Unirme ahora
                </button>
              </form>
            </div>

          </aside>

        </div>
      </div>
    </section>
  )
}
