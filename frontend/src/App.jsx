import { useEffect, useState } from 'react'

export default function App() {
  const [mensaje, setMensaje] = useState('Conectando...')

  useEffect(() => {
    fetch('/api/salud')
      .then(r => {
        if (!r.ok) throw new Error()
        return r.json()
      })
      .then(d => setMensaje(`${d.negocio}: ${d.estado}`))
      .catch(() => setMensaje('No hay conexión con el backend'))
  }, [])

  return <h1>{mensaje}</h1>
}