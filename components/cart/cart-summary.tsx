"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function CartSummary({
  items,
  onCheckout,
}: {
  items: any[]
  onCheckout: () => void
}) {
  const subtotal = items.reduce((acc, item) => acc + (item.products.price_cents / 100) * item.quantity, 0)

  const shipping = 10
  const total = subtotal + shipping

  return (
    <Card>
      <CardHeader>
        <CardTitle>Resumo do Pedido</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <div className="flex justify-between">
            <span>Subtotal</span>
            <span>R${subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between">
            <span>Frete</span>
            <span>R${shipping.toFixed(2)}</span>
          </div>
          <div className="border-t pt-2 flex justify-between font-bold text-lg">
            <span>Total</span>
            <span>R${total.toFixed(2)}</span>
          </div>
        </div>

        <Button onClick={onCheckout} size="lg" className="w-full" disabled={items.length === 0}>
          Ir para o Checkout
        </Button>
      </CardContent>
    </Card>
  )
}
