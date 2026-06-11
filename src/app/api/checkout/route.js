import { NextResponse } from 'next/server'
import Stripe from 'stripe'

// Inicializamos Stripe sin tipos de TypeScript ni exclamaciones
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY)

export async function POST(request) {
  try {
    // Leemos los datos enviados desde el frontend
    const { priceId, customerEmail } = await request.json()

    // Creamos la sesión de pago en Stripe
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [
        { 
          price: priceId, 
          quantity: 1 
        }
      ],
      mode: 'subscription',
      success_url: `${request.headers.get('origin')}/success`,
      cancel_url: `${request.headers.get('origin')}/cancel`,
      customer_email: customerEmail,
    })

    // Devolvemos la URL para redirigir al usuario
    return NextResponse.json({ url: session.url })

  } catch (error) {
    // Si algo sale mal, devolvemos un mensaje de error
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
