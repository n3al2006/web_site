export default function Acerca() {
  return (
    <section className="py-10">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-royal mb-4">Acerca de Nosotros</h2>
        <p className="text-gray-700">Somos una comunidad de fe comprometida con compartir el evangelio, servir y crecer.</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
          <div className="bg-white rounded-lg shadow p-5">
            <h3 className="font-semibold text-lg mb-2">Historia</h3>
            <p className="text-gray-700">Nuestra iglesia nació con el propósito de alcanzar a nuestra ciudad.</p>
          </div>
          <div className="bg-white rounded-lg shadow p-5">
            <h3 className="font-semibold text-lg mb-2">Equipo Pastoral</h3>
            <p className="text-gray-700">Contamos con un equipo pastoral dedicado al cuidado de la congregación.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
