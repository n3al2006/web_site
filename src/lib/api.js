import { API_URL } from '../config'

async function parseError(res) {
  let msg = 'Error de red'
  try {
    const ct = res.headers.get('content-type') || ''
    if (ct.includes('application/json')) {
      const j = await res.json()
      msg = String(j?.mensaje || j?.message || j?.error || msg)
    } else {
      const t = await res.text()
      msg = t || msg
    }
  } catch (e) { void e }
  const e = new Error(msg)
  e.status = res.status
  return e
}

export async function apiGet(ruta, token) {
  const auth = token || localStorage.getItem('token')
  const res = await fetch(`${API_URL}${ruta}`, {
    headers: auth ? { Authorization: `Bearer ${auth}` } : undefined,
  })
  if (!res.ok) throw await parseError(res)
  return res.json()
}

export async function apiPost(ruta, datos, token) {
  const res = await fetch(`${API_URL}${ruta}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : (localStorage.getItem('token') ? { Authorization: `Bearer ${localStorage.getItem('token')}` } : {})),
    },
    body: JSON.stringify(datos),
  })
  if (!res.ok) throw await parseError(res)
  return res.json()
}

export async function apiPut(ruta, datos, token) {
  const res = await fetch(`${API_URL}${ruta}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : (localStorage.getItem('token') ? { Authorization: `Bearer ${localStorage.getItem('token')}` } : {})),
    },
    body: JSON.stringify(datos),
  })
  if (!res.ok) throw await parseError(res)
  return res.json()
}

export async function apiDelete(ruta, token) {
  const res = await fetch(`${API_URL}${ruta}`, {
    method: 'DELETE',
    headers: {
      ...(token ? { Authorization: `Bearer ${token}` } : (localStorage.getItem('token') ? { Authorization: `Bearer ${localStorage.getItem('token')}` } : {})),
    },
  })
  if (!res.ok) throw await parseError(res)
  return res.json()
}

export async function apiUpload(ruta, archivo, fields, token) {
  const fd = new FormData()
  if (archivo && archivo.file) {
    fd.append('archivo', archivo.file)
  } else {
    fd.append('archivo', archivo)
  }
  if (fields && typeof fields === 'object') {
    for (const [k, v] of Object.entries(fields)) fd.append(k, v ?? '')
  }
  const headers = token ? { Authorization: `Bearer ${token}` } : (localStorage.getItem('token') ? { Authorization: `Bearer ${localStorage.getItem('token')}` } : {})
  const res = await fetch(`${API_URL}${ruta}`, {
    method: 'POST',
    headers,
    body: fd,
  })
  if (!res.ok) throw await parseError(res)
  return res.json()
}
