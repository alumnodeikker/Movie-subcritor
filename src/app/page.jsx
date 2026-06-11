import Link from 'next/link'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-black text-white flex flex-col justify-center items-center p-6 text-center">
      {/* Contenedor Principal */}
      <div className="max-w-2xl space-y-6">
        <h1 className="text-5xl font-extrabold tracking-tight bg-gradient-to-r from-red-600 to-amber-500 bg-clip-text text-transparent">
          NextMovies App
        </h1>
        
        <p className="text-xl text-gray-300">
          Disfruta de las mejores películas y series del momento. 
          Elige el plan que mejor se adapte a ti y desbloquea funciones exclusivas.
        </p>

        {/* Tarjetas de Planes Informativas */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 text-left">
          <div className="bg-gray-950 p-4 rounded border border-gray-800">
            <h3 className="font-bold text-lg text-white">Gratis</h3>
            <p className="text-xs text-gray-400 mt-1">5 búsquedas al día. Información básica.</p>
          </div>
          <div className="bg-gray-950 p-4 rounded border border-blue-900">
            <h3 className="font-bold text-lg text-blue-400">Estándar</h3>
            <p className="text-xs text-gray-400 mt-1">Búsquedas ilimitadas y reproducción de Tráilers.</p>
          </div>
          <div className="bg-gray-950 p-4 rounded border border-purple-900">
            <h3 className="font-bold text-lg text-purple-400">Premium</h3>
            <p className="text-xs text-gray-400 mt-1">Acceso total, descargas simuladas en 4K y soporte VIP.</p>
          </div>
        </div>

        {/* Botones de Navegación */}
        <div className="flex gap-4 justify-center pt-8">
          <Link 
            href="/login" 
            className="bg-red-600 hover:bg-red-700 text-white font-bold px-6 py-3 rounded transition-colors"
          >
            Comenzar Ahora / Login
          </Link>
          <Link 
            href="/movies" 
            className="bg-gray-800 hover:bg-gray-700 text-white font-bold px-6 py-3 rounded transition-colors"
          >
            Ver Catálogo
          </Link>
        </div>
      </div>
    </div>
  )
}
