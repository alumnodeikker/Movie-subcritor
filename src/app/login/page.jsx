// frontend/app/login/page.tsx
'use client'
import { createClient } from '../utils/supabase'
import { useState } from 'react'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const supabase = createClient()

  const handleSignUp = async () => {
    await supabase.auth.signUp({ email, password })
    alert('¡Revisa tu correo para confirmar tu cuenta!')
  }

  const handleSignIn = async () => {
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) alert('Error: ' + error.message)
    else alert('¡Sesión iniciada con éxito!')
  }

  return (
    <div className="flex flex-col max-w-md mx-auto mt-20 gap-4 p-6 bg-gray-900 text-white rounded">
      <h2 className="text-2xl font-bold">Iniciar Sesión / Registro</h2>
      <input type="email" placeholder="Correo" className="p-2 text-black" onChange={e => setEmail(e.target.value)} />
      <input type="password" placeholder="Contraseña" className="p-2 text-black" onChange={e => setPassword(e.target.value)} />
      <button onClick={handleSignIn} className="bg-blue-600 p-2 rounded">Entrar</button>
      <button onClick={handleSignUp} className="bg-green-600 p-2 rounded">Registrarse</button>
    </div>
  )
}
