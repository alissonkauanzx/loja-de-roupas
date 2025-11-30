"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { createClient } from "@/lib/supabase/client"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export default function ProductShowcase() {
  const [products, setProducts] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchProducts()
  }, [])

  const fetchProducts = async () => {
    try {
      const supabase = createClient()
      if (!supabase) {
        setLoading(false)
        return
      }

      const { data } = await supabase.from("products").select("*").eq("is_featured", true).limit(8)

      setProducts(data || [])
    } catch (error) {
      console.error("[v0] Erro ao buscar produtos:", error)
      setProducts([])
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="container mx-auto py-12 px-4">
        <p className="text-center text-muted-foreground">Carregando produtos...</p>
      </div>
    )
  }

  if (products.length === 0) {
    return (
      <div className="container mx-auto py-12 px-4">
        <p className="text-center text-muted-foreground">Nenhum produto em destaque no momento</p>
      </div>
    )
  }

  return (
    <section className="container mx-auto py-12 px-4">
      <div className="mb-8">
        <h2 className="text-3xl font-bold mb-2">Produtos em Destaque</h2>
        <p className="text-muted-foreground">Confira nossas melhores seleções</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {products.map((product) => (
          <Card key={product.id} className="overflow-hidden hover:shadow-lg transition-shadow">
            <CardContent className="p-0">
              <Link href={`/produto/${product.id}`}>
                <div className="relative h-48 bg-muted overflow-hidden">
                  {product.image_urls && product.image_urls.length > 0 && (
                    <img
                      src={product.image_urls[0] || "/placeholder.svg"}
                      alt={product.name}
                      className="w-full h-full object-cover hover:scale-110 transition-transform"
                    />
                  )}
                </div>
              </Link>

              <div className="p-4">
                <h3 className="font-bold text-sm mb-2 line-clamp-2">{product.name}</h3>

                <div className="flex items-center gap-2 mb-4">
                  {product.sale_price_cents ? (
                    <>
                      <span className="text-lg font-bold text-primary">
                        R${(product.sale_price_cents / 100).toFixed(2)}
                      </span>
                      <span className="text-sm line-through text-muted-foreground">
                        R${(product.price_cents / 100).toFixed(2)}
                      </span>
                    </>
                  ) : (
                    <span className="text-lg font-bold text-primary">R${(product.price_cents / 100).toFixed(2)}</span>
                  )}
                </div>

                <Link href={`/produto/${product.id}`} className="w-full">
                  <Button size="sm" className="w-full">
                    Ver Produto
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  )
}
