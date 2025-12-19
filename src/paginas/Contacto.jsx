export default function Contacto() {
  const direccion = 'Av. Principal 123, Ciudad'
  const telefono = '+51 999 999 999'
  const email = 'contacto@iglesia.com'
  const mapaSrc = 'https://www.google.com/maps?q=Av.+Principal+123&output=embed'
  return (
    <section className="py-10">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-royal mb-4">Contacto</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-lg shadow p-5">
            <p><span className="font-semibold">Dirección:</span> {direccion}</p>
            <p className="mt-2"><span className="font-semibold">Teléfono:</span> {telefono}</p>
            <p className="mt-2"><span className="font-semibold">Email:</span> {email}</p>
          </div>
          <div className="md:col-span-2 bg-white rounded-lg shadow p-2">
            <iframe title="mapa" src={mapaSrc} width="100%" height="300" style={{ border: 0 }} allowFullScreen loading="lazy"></iframe>
          </div>
        </div>
      </div>
    </section>
  )
}
