"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export default function ProductsList({
  products,
  onEdit,
  onDelete,
}: {
  products: any[]
  onEdit: (product: any) => void
  onDelete: (productId: string) => void
}) {
  return (
    <div className="grid gap-4">
      {products.map((product) => (
        <Card key={product.id}>
          <CardContent className="pt-6">
            <div className="flex gap-4">
              {product.image_urls && product.image_urls.length > 0 && (
                <img
                  src={product.image_urls[0] || "/placeholder.svg"}
                  alt={product.name}
                  className="w-24 h-24 object-cover rounded"
                />
              )}

              <div className="flex-1">
                <h3 className="font-bold text-lg">{product.name}</h3>
                <p className="text-sm text-muted-foreground mb-2">{product.description}</p>

                <div className="flex gap-4 text-sm">
                  <span>Preço: R${(product.price_cents / 100).toFixed(2)}</span>
                  {product.sale_price_cents > 0 && (
                    <span className="text-green-600">Promoção: R${(product.sale_price_cents / 100).toFixed(2)}</span>
                  )}
                  <span>Estoque: {product.stock}</span>
                </div>
              </div>

              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={() => onEdit(product)}>
                  Editar
                </Button>
                <Button variant="destructive" size="sm" onClick={() => onDelete(product.id)}>
                  Deletar
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}

      {products.length === 0 && (
        <Card>
          <CardContent className="pt-6 text-center text-muted-foreground">Nenhum produto encontrado</CardContent>
        </Card>
      )}
    </div>
  )
}
