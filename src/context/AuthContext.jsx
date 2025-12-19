import { createContext, useContext, useState } from 'react'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [token, setToken] = useState(localStorage.getItem('token') || '')
  const [usuario, setUsuario] = useState(() => {
    const raw = localStorage.getItem('usuario')
    return raw ? JSON.parse(raw) : null
  })

  function login(tokenNuevo, usuarioNuevo) {
    setToken(tokenNuevo)
    setUsuario(usuarioNuevo)
    localStorage.setItem('token', tokenNuevo)
    localStorage.setItem('usuario', JSON.stringify(usuarioNuevo))
  }

  function logout() {
    setToken('')
    setUsuario(null)
    localStorage.removeItem('token')
    localStorage.removeItem('usuario')
  }

  const value = { token, usuario, login, logout }
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() { return useContext(AuthContext) }
