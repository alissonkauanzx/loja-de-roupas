"use client"

import { useState, useEffect } from "react"
import { createClient } from "@/lib/supabase/client"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function OrdersList({ userId }: { userId: string }) {
  const [orders, setOrders] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  const supabase = createClient()

  useEffect(() => {
    fetchOrders()
  }, [])

  const fetchOrders = async () => {
    const { data } = await supabase
      .from("orders")
      .select("*, order_items(*, products(*))")
      .eq("user_id", userId)
      .order("created_at", { ascending: false })

    setOrders(data || [])
    setLoading(false)
  }

  if (loading) {
    return <div className="text-center py-12">Carregando pedidos...</div>
  }

  if (orders.length === 0) {
    return (
      <Card>
        <CardContent className="pt-6 text-center text-muted-foreground">Você ainda não fez nenhum pedido</CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-4">
      {orders.map((order) => (
        <Card key={order.id}>
          <CardHeader>
            <div className="flex justify-between items-start">
              <div>
                <CardTitle className="text-lg">{order.order_number}</CardTitle>
                <p className="text-sm text-muted-foreground">
                  {new Date(order.created_at).toLocaleDateString("pt-BR")}
                </p>
              </div>
              <div className="text-right">
                <p className="font-bold text-lg">R${(order.total_cents / 100).toFixed(2)}</p>
                <p className="text-sm text-muted-foreground">
                  Status: <span className="font-medium">{order.status}</span>
                </p>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            {order.order_items?.map((item: any) => (
              <div key={item.id} className="flex justify-between text-sm">
                <span>{item.products?.name}</span>
                <span>
                  {item.quantity}x R${(item.price_cents / 100).toFixed(2)}
                </span>
              </div>
            ))}
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
