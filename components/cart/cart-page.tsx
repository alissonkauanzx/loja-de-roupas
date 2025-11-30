"use client"

import { useState, useEffect } from "react"
import { createClient } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"
import CartItems from "./cart-items"
import CartSummary from "./cart-summary"

export default function CartPage() {
  const [cart, setCart] = useState<any>(null)
  const [items, setItems] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [user, setUser] = useState<any>(null)

  const supabase = createClient()
  const router = useRouter()

  useEffect(() => {
    fetchCart()
    checkUser()
  }, [])

  const checkUser = async () => {
    const {
      data: { user },
    } = await supabase.auth.getUser()
    setUser(user)
  }

  const fetchCart = async () => {
    try {
      const {
        data: { user },
      } = await supabase.auth.getUser()

      if (!user) {
        setLoading(false)
        return
      }

      // Get or create cart
      let { data: cartData } = await supabase.from("carts").select("*").eq("user_id", user.id).single()

      if (!cartData) {
        const { data: newCart } = await supabase
          .from("carts")
          .insert([{ user_id: user.id }])
          .select()
          .single()
        cartData = newCart
      }

      setCart(cartData)

      // Get cart items with product details
      const { data: cartItems } = await supabase.from("cart_items").select("*, products(*)").eq("cart_id", cartData.id)

      setItems(cartItems || [])
    } catch (error) {
      console.error("Erro ao buscar carrinho:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleUpdateQuantity = async (cartItemId: string, quantity: number) => {
    if (quantity <= 0) {
      await handleRemoveItem(cartItemId)
      return
    }

    await supabase.from("cart_items").update({ quantity }).eq("id", cartItemId)

    await fetchCart()
  }

  const handleRemoveItem = async (cartItemId: string) => {
    await supabase.from("cart_items").delete().eq("id", cartItemId)
    await fetchCart()
  }

  const handleCheckout = () => {
    if (!user) {
      router.push("/auth/login")
      return
    }
    router.push("/checkout")
  }

  if (loading) {
    return (
      <div className="container mx-auto py-12 px-4">
        <p className="text-center text-muted-foreground">Carregando carrinho...</p>
      </div>
    )
  }

  if (!user) {
    return (
      <div className="container mx-auto py-12 px-4">
        <Card>
          <CardContent className="pt-6 text-center">
            <p className="mb-4">Você precisa estar logado para acessar o carrinho</p>
            <Link href="/auth/login">
              <Button>Fazer Login</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="container mx-auto py-8 px-4">
      <h1 className="text-3xl font-bold mb-8">Carrinho de Compras</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <CartItems items={items} onUpdateQuantity={handleUpdateQuantity} onRemoveItem={handleRemoveItem} />
        </div>

        <div>
          <CartSummary items={items} onCheckout={handleCheckout} />
        </div>
      </div>
    </div>
  )
}
