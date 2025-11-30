"use client"

import { useState, useEffect } from "react"
import { createClient } from "@/lib/supabase/client"
import Navigation from "@/components/navigation/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import Link from "next/link"

export default function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const [product, setProduct] = useState<any>(null)
  const [quantity, setQuantity] = useState(1)
  const [loading, setLoading] = useState(true)
  const [user, setUser] = useState<any>(null)
  const [addedToCart, setAddedToCart] = useState(false)

  const supabase = createClient()

  useEffect(() => {
    const loadData = async () => {
      const { id } = await params
      const {
        data: { user },
      } = await supabase.auth.getUser()
      setUser(user)

      const { data } = await supabase.from("products").select("*, categories(name)").eq("id", id).single()

      setProduct(data)
      setLoading(false)
    }
    loadData()
  }, [params])

  const handleAddToCart = async () => {
    if (!user) {
      window.location.href = "/auth/login"
      return
    }

    try {
      let { data: cart } = await supabase.from("carts").select("id").eq("user_id", user.id).single()

      if (!cart) {
        const { data: newCart } = await supabase
          .from("carts")
          .insert([{ user_id: user.id }])
          .select()
          .single()
        cart = newCart
      }

      await supabase.from("cart_items").insert([
        {
          cart_id: cart.id,
          product_id: product.id,
          quantity,
        },
      ])

      setAddedToCart(true)
      setTimeout(() => setAddedToCart(false), 2000)
    } catch (error) {
      console.error("Erro ao adicionar ao carrinho:", error)
    }
  }

  if (loading) {
    return (
      <main className="min-h-screen bg-background">
        <Navigation />
        <div className="container mx-auto py-12">
          <p className="text-center">Carregando...</p>
        </div>
      </main>
    )
  }

  if (!product) {
    return (
      <main className="min-h-screen bg-background">
        <Navigation />
        <div className="container mx-auto py-12">
          <p className="text-center">Produto não encontrado</p>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-background">
      <Navigation />

      <div className="container mx-auto py-8 px-4">
        <Link href="/produtos" className="text-primary hover:underline mb-4 block">
          ← Voltar aos Produtos
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            {product.image_urls && product.image_urls.length > 0 && (
              <img
                src={product.image_urls[0] || "/placeholder.svg"}
                alt={product.name}
                className="w-full h-96 object-cover rounded-lg"
              />
            )}
          </div>

          <div className="space-y-6">
            <div>
              <p className="text-muted-foreground">{product.categories?.name}</p>
              <h1 className="text-3xl font-bold mt-2">{product.name}</h1>
            </div>

            <p className="text-muted-foreground">{product.description}</p>

            <div className="space-y-2">
              {product.sale_price_cents ? (
                <>
                  <p className="text-4xl font-bold text-primary">R${(product.sale_price_cents / 100).toFixed(2)}</p>
                  <p className="text-lg line-through text-muted-foreground">
                    R${(product.price_cents / 100).toFixed(2)}
                  </p>
                </>
              ) : (
                <p className="text-4xl font-bold text-primary">R${(product.price_cents / 100).toFixed(2)}</p>
              )}
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium">Quantidade</label>
                <Input
                  type="number"
                  min="1"
                  value={quantity}
                  onChange={(e) => setQuantity(Number.parseInt(e.target.value))}
                  className="w-20 mt-1"
                />
              </div>

              <Button onClick={handleAddToCart} size="lg" className="w-full">
                {addedToCart ? "✓ Adicionado ao Carrinho" : "Adicionar ao Carrinho"}
              </Button>

              <Link href="/carrinho" className="w-full">
                <Button variant="outline" size="lg" className="w-full bg-transparent">
                  Ir para o Carrinho
                </Button>
              </Link>
            </div>

            <Card>
              <CardContent className="pt-6">
                <p className="text-sm text-muted-foreground">
                  Estoque: <span className="font-bold text-foreground">{product.stock}</span>
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </main>
  )
}
