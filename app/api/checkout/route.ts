import { stripe } from "@/lib/stripe"
import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  const { orderId, orderTotal, orderNumber } = await request.json()

  try {
    const session = await stripe.checkout.sessions.create({
      ui_mode: "embedded",
      redirect_on_completion: "never",
      line_items: [
        {
          price_data: {
            currency: "brl",
            product_data: {
              name: `Pedido ${orderNumber}`,
              description: `Pagamento do pedido ${orderNumber}`,
            },
            unit_amount: orderTotal,
          },
          quantity: 1,
        },
      ],
      mode: "payment",
      metadata: {
        orderId,
      },
    })

    return NextResponse.json({ clientSecret: session.client_secret })
  } catch (error) {
    console.error("Erro ao criar sessão Stripe:", error)
    return NextResponse.json({ error: "Erro ao processar pagamento" }, { status: 500 })
  }
}
