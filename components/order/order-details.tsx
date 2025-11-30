"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function OrderDetails({ order }: { order: any }) {
  if (!order) {
    return (
      <div className="container mx-auto py-12 px-4">
        <p className="text-center">Pedido não encontrado</p>
      </div>
    )
  }

  return (
    <div className="container mx-auto py-8 px-4">
      <Link href="/perfil" className="text-primary hover:underline mb-4 block">
        ← Voltar ao Perfil
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2">
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Pedido {order.order_number}</CardTitle>
              <p className="text-sm text-muted-foreground">
                {new Date(order.created_at).toLocaleDateString("pt-BR", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </p>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Itens do Pedido</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {order.order_items?.map((item: any) => (
                <div key={item.id} className="flex gap-4 pb-4 border-b last:border-b-0">
                  {item.products?.image_urls?.[0] && (
                    <img
                      src={item.products.image_urls[0] || "/placeholder.svg"}
                      alt={item.products.name}
                      className="w-20 h-20 object-cover rounded"
                    />
                  )}
                  <div className="flex-1">
                    <p className="font-bold">{item.products?.name}</p>
                    <p className="text-sm text-muted-foreground">Quantidade: {item.quantity}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold">R${(item.price_cents / 100).toFixed(2)}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        <div>
          <Card>
            <CardHeader>
              <CardTitle>Resumo do Pedido</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span>Status</span>
                  <span className="font-bold capitalize">{order.status}</span>
                </div>
                <div className="flex justify-between">
                  <span>Tipo de Entrega</span>
                  <span className="font-bold capitalize">
                    {order.delivery_type === "pickup" ? "Retirada" : "Entrega"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Método de Pagamento</span>
                  <span className="font-bold capitalize">{order.payment_method || "Não especificado"}</span>
                </div>
              </div>

              <div className="border-t pt-4">
                <div className="flex justify-between font-bold text-lg">
                  <span>Total</span>
                  <span>R${(order.total_cents / 100).toFixed(2)}</span>
                </div>
              </div>

              <Link href="/perfil">
                <Button className="w-full">Voltar ao Perfil</Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
