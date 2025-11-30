import { stripe } from "@/lib/stripe"
import { type NextRequest, NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"

export async function POST(request: NextRequest) {
  const { clientSecret } = await request.json()

  try {
    const paymentIntent = await stripe.paymentIntents.retrieve(clientSecret.split("_secret_")[0])

    if (paymentIntent.status === "succeeded") {
      // Update order status in database
      const supabase = await createClient()
      const { data: order } = await supabase
        .from("orders")
        .select("id")
        .eq("stripe_session_id", paymentIntent.metadata.orderId)
        .single()

      if (order) {
        await supabase.from("orders").update({ status: "paid" }).eq("id", order.id)
      }
    }

    return NextResponse.json({
      status: paymentIntent.status,
      clientSecret,
    })
  } catch (error) {
    console.error("Erro ao verificar status:", error)
    return NextResponse.json({ error: "Erro ao verificar pagamento" }, { status: 500 })
  }
}
