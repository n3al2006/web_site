import { useState } from 'react'
import { } from 'react'
import { apiPost } from '../lib/api'

const metodos = ['tarjeta','yape','plin','paypal','efectivo','transferencia']

export default function Donar() {
  const [form, setForm] = useState({ monto: '', moneda: 'PEN', metodo: 'yape', donante_nombre: '', donante_email: '', mensaje: '' })
  const [ok, setOk] = useState('')
  const [err, setErr] = useState('')

  async function enviar() {
    setOk(''); setErr('')
    try {
      const res = await apiPost('/donaciones', { ...form, monto: Number(form.monto) })
      setOk(`Donación registrada (#${res.id})`)
      setForm({ monto: '', moneda: 'PEN', metodo: 'yape', donante_nombre: '', donante_email: '', mensaje: '' })
    } catch {
      setErr('No se pudo registrar la donación')
    }
  }

  return (
    <section className="py-10">
      <div className="max-w-3xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-royal mb-6">Donar</h2>
        {ok && <div className="bg-green-50 text-green-700 border border-green-200 rounded px-4 py-2 mb-4">{ok}</div>}
        {err && <div className="bg-red-50 text-red-700 border border-red-200 rounded px-4 py-2 mb-4">{err}</div>}
        <form className="bg-white rounded-lg shadow p-5 grid grid-cols-1 md:grid-cols-2 gap-4" onSubmit={e => { e.preventDefault(); enviar() }}>
          <div>
            <label className="block text-sm text-gray-600">Monto</label>
            <input type="number" className="mt-1 w-full rounded border px-3 py-2" value={form.monto} onChange={e => setForm({ ...form, monto: e.target.value })} />
          </div>
          <div>
            <label className="block text-sm text-gray-600">Moneda</label>
            <input className="mt-1 w-full rounded border px-3 py-2" value={form.moneda} onChange={e => setForm({ ...form, moneda: e.target.value })} />
          </div>
          <div>
            <label className="block text-sm text-gray-600">Método</label>
            <select className="mt-1 w-full rounded border px-3 py-2" value={form.metodo} onChange={e => setForm({ ...form, metodo: e.target.value })}>
              {metodos.map(m => <option key={m} value={m}>{m}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm text-gray-600">Nombre</label>
            <input className="mt-1 w-full rounded border px-3 py-2" value={form.donante_nombre} onChange={e => setForm({ ...form, donante_nombre: e.target.value })} />
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm text-gray-600">Email</label>
            <input className="mt-1 w-full rounded border px-3 py-2" value={form.donante_email} onChange={e => setForm({ ...form, donante_email: e.target.value })} />
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm text-gray-600">Mensaje</label>
            <textarea className="mt-1 w-full rounded border px-3 py-2 min-h-24" value={form.mensaje} onChange={e => setForm({ ...form, mensaje: e.target.value })} />
          </div>
          <div className="md:col-span-2 flex justify-end">
            <button className="btn primary" type="submit">Enviar Donación</button>
          </div>
        </form>
      </div>
    </section>
  )
}

