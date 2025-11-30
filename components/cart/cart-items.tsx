"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import Link from "next/link"

export default function CartItems({
  items,
  onUpdateQuantity,
  onRemoveItem,
}: {
  items: any[]
  onUpdateQuantity: (id: string, quantity: number) => void
  onRemoveItem: (id: string) => void
}) {
  if (items.length === 0) {
    return (
      <Card>
        <CardContent className="pt-6 text-center">
          <p className="text-muted-foreground mb-4">Seu carrinho está vazio</p>
          <Link href="/produtos">
            <Button>Continuar Comprando</Button>
          </Link>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-4">
      {items.map((item) => (
        <Card key={item.id}>
          <CardContent className="pt-6">
            <div className="flex gap-4">
              {item.products?.image_urls && item.products.image_urls.length > 0 && (
                <img
                  src={item.products.image_urls[0] || "/placeholder.svg"}
                  alt={item.products.name}
                  className="w-24 h-24 object-cover rounded"
                />
              )}

              <div className="flex-1">
                <Link href={`/produto/${item.products.id}`}>
                  <h3 className="font-bold hover:text-primary">{item.products.name}</h3>
                </Link>

                <p className="text-sm text-muted-foreground mb-2">{item.products.description}</p>

                <div className="flex items-center gap-2 mb-3">
                  <span className="font-bold">R${(item.products.price_cents / 100).toFixed(2)}</span>
                </div>

                <div className="flex items-center gap-2">
                  <Input
                    type="number"
                    min="1"
                    value={item.quantity}
                    onChange={(e) => onUpdateQuantity(item.id, Number.parseInt(e.target.value))}
                    className="w-16"
                  />
                  <span className="text-sm text-muted-foreground">
                    R$
                    {((item.products.price_cents / 100) * item.quantity).toFixed(2)}
                  </span>
                  <Button variant="destructive" size="sm" onClick={() => onRemoveItem(item.id)}>
                    Remover
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
