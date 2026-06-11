'use client'
import { useEffect, useState } from 'react'
import { createClient } from '../utils/supabase'







export default function MoviesPage() {
  const supabase = createClient()
  const [tier, setTier] = useState('basic')
  const [movies, setMovies] = useState([])
  const [userEmail, setUserEmail] = useState('')

  // 1. Verificar el nivel de suscripción del usuario al cargar la página
  useEffect(() => {
    const checkUserTier = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      if (user) {
        setUserEmail(user.email)
        const { data } = await supabase
          .from('profiles')
          .select('subscription_tier')
          .eq('id', user.id)
          .single()
        
        if (data) setTier(data.subscription_tier)
      }
    }
    checkUserTier()
  }, [])

  // 2. Buscar películas usando la API real de TMDB (Usando películas populares)
   const searchMovies = async () => {
    if (tier === 'basic') {
      alert('¡Alerta! Solo puedes hacer 5 búsquedas al día en la versión básica.')
    }

    // 1. Coloca aquí tu Clave de la API corta de TMDB entre las comillas
    const apiKey = 'c392d82817155e95c9c2a35d40723935' 

    try {
      // 2. Hacemos la llamada real usando la clave de forma correcta
      const res = await fetch(`https://themoviedb.org{apiKey}&language=es-ES&page=1`)
      const data = await res.json()
      setMovies(data.results || [])
    } catch (error) {
      alert('Error al conectar con la API de películas')
    }
  }


  // 3. Función para procesar el pago con Stripe al mejorar el plan
  const handleUpgrade = async (priceId) => {
    if (!userEmail) {
      alert('Debes iniciar sesión para suscribirte')
      return
    }

    try {
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          priceId: priceId, // El ID de precio que creas en tu panel de Stripe
          customerEmail: userEmail
        })
      })

      const data = await response.json()
      if (data.url) {
        window.location.href = data.url // Redirige al usuario a la pasarela de Stripe
      } else {
        alert('No se pudo crear la sesión de pago')
      }
    } catch (error) {
      alert('Error al conectar con Stripe')
    }
  }

  return (
    <div className="p-8 bg-black text-white min-h-screen">
      <h1 className="text-3xl font-bold mb-2">Tu catálogo de películas</h1>
      <p className="mb-6">Tu nivel actual es: <span className="font-bold text-yellow-400">{tier.toUpperCase()}</span></p>

      {/* Zona de mejora de plan visible para usuarios Básicos */}
      {tier === 'basic' && (
        <div className="bg-gray-900 p-4 rounded mb-6 border border-yellow-500 flex gap-4 items-center">
          <p className="text-sm">🔥 ¡Mejora tu plan para desbloquear tráilers y descargas 4K!</p>
          <button onClick={() => handleUpgrade('ID_PRECIO_ESTANDAR')} className="bg-blue-600 px-3 py-1 rounded text-xs font-bold">Plan Estándar</button>
          <button onClick={() => handleUpgrade('ID_PRECIO_PREMIUM')} className="bg-purple-600 px-3 py-1 rounded text-xs font-bold">Plan Premium</button>
        </div>
      )}

      <button onClick={searchMovies} className="bg-red-600 px-4 py-2 rounded mb-6 font-bold">
        Buscar Películas Populares
      </button>

      {/* Lista de películas */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {movies.map((movie) => (
          <div key={movie.id} className="border border-gray-700 p-4 rounded bg-gray-800 flex flex-col justify-between">
            <div>
              <h3 className="font-bold text-lg mb-2">{movie.title}</h3>
              <p className="text-sm text-gray-400">{movie.overview ? movie.overview.substring(0, 100) + '...' : 'Sin descripción disponible.'}</p>
            </div>

            {/* Bloqueo y control de funciones por niveles */}
            <div className="mt-4 pt-4 border-t border-gray-700">
              {tier === 'basic' && (
                <p className="text-xs text-red-400 font-semibold">🔒 Sube a Estándar para ver tráilers</p>
              )}
              {tier !== 'basic' && (
                <button className="text-xs bg-blue-500 px-3 py-1 rounded font-bold mr-2">▶️ Ver Tráiler</button>
              )}
              {tier === 'premium' && (
                <button className="text-xs bg-purple-500 px-3 py-1 rounded font-bold">📥 Descargar 4K</button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
