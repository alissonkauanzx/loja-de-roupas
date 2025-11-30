import Navigation from "@/components/navigation/navigation"
import { createClient } from "@/lib/supabase/server"
import OrderDetailsWithPayment from "@/components/order/order-details-with-payment"

export default async function OrderPage({ params }: { params: Promise<{ id: string }> }) {
  const supabase = await createClient()
  const { id } = await params

  const { data: order } = await supabase.from("orders").select("*, order_items(*, products(*))").eq("id", id).single()

  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <OrderDetailsWithPayment order={order} />
    </main>
  )
}
