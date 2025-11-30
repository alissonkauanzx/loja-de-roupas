"use client"

import { useState, useEffect } from "react"
import { createClient } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import DeliveryInfo from "./delivery-info"
import PaymentInfo from "./payment-info"
import OrderReview from "./order-review"

export default function CheckoutPage() {
  const [step, setStep] = useState<"delivery" | "payment" | "review">("delivery")
  const [cart, setCart] = useState<any>(null)
  const [items, setItems] = useState<any[]>([])
  const [user, setUser] = useState<any>(null)
  const [deliveryType, setDeliveryType] = useState<"pickup" | "delivery">("delivery")
  const [selectedAddress, setSelectedAddress] = useState<string>("")
  const [paymentMethod, setPaymentMethod] = useState<string>("card")
  const [loading, setLoading] = useState(true)

  const supabase = createClient()
  const router = useRouter()

  useEffect(() => {
    fetchCheckoutData()
  }, [])

  const fetchCheckoutData = async () => {
    try {
      const {
        data: { user },
      } = await supabase.auth.getUser()

      if (!user) {
        router.push("/auth/login")
        return
      }

      setUser(user)

      // Get cart
      const { data: cartData } = await supabase.from("carts").select("*").eq("user_id", user.id).single()

      if (cartData) {
        setCart(cartData)

        // Get cart items
        const { data: cartItems } = await supabase
          .from("cart_items")
          .select("*, products(*)")
          .eq("cart_id", cartData.id)

        setItems(cartItems || [])
      }
    } catch (error) {
      console.error("Erro ao buscar dados do checkout:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleCreateOrder = async () => {
    try {
      const orderNumber = `ORD-${Date.now()}`
      const total = items.reduce((acc, item) => acc + item.products.price_cents * item.quantity, 0) + 1000 // Adding 10 reais for shipping

      const { data: orderData } = await supabase
        .from("orders")
        .insert([
          {
            user_id: user.id,
            order_number: orderNumber,
            total_cents: total,
            status: paymentMethod === "card" ? "pending" : "pending_payment",
            payment_method: paymentMethod,
            delivery_type: deliveryType,
            delivery_address_id: deliveryType === "delivery" ? selectedAddress : null,
          },
        ])
        .select()
        .single()

      if (orderData) {
        // Create order items
        for (const item of items) {
          await supabase.from("order_items").insert([
            {
              order_id: orderData.id,
              product_id: item.product_id,
              quantity: item.quantity,
              price_cents: item.products.price_cents,
            },
          ])
        }

        // Clear cart
        await supabase.from("cart_items").delete().eq("cart_id", cart.id)

        if (paymentMethod === "card") {
          router.push(`/pedido/${orderData.id}`)
        } else {
          router.push(`/pedido/${orderData.id}`)
        }
      }
    } catch (error) {
      console.error("Erro ao criar pedido:", error)
      alert("Erro ao criar pedido")
    }
  }

  if (loading) {
    return (
      <div className="container mx-auto py-12 px-4">
        <p className="text-center">Carregando dados do checkout...</p>
      </div>
    )
  }

  if (!user || items.length === 0) {
    return (
      <div className="container mx-auto py-12 px-4">
        <Card>
          <CardContent className="pt-6 text-center">
            <p>Nenhum item no carrinho</p>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="container mx-auto py-8 px-4">
      <h1 className="text-3xl font-bold mb-8">Checkout</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <Tabs value={step} onValueChange={(v) => setStep(v as any)}>
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="delivery">Entrega</TabsTrigger>
              <TabsTrigger value="payment">Pagamento</TabsTrigger>
              <TabsTrigger value="review">Revisão</TabsTrigger>
            </TabsList>

            <TabsContent value="delivery" className="mt-6">
              <DeliveryInfo
                deliveryType={deliveryType}
                setDeliveryType={setDeliveryType}
                selectedAddress={selectedAddress}
                setSelectedAddress={setSelectedAddress}
                onNext={() => setStep("payment")}
              />
            </TabsContent>

            <TabsContent value="payment" className="mt-6">
              <PaymentInfo
                paymentMethod={paymentMethod}
                setPaymentMethod={setPaymentMethod}
                onNext={() => setStep("review")}
                onBack={() => setStep("delivery")}
              />
            </TabsContent>

            <TabsContent value="review" className="mt-6">
              <OrderReview
                items={items}
                deliveryType={deliveryType}
                paymentMethod={paymentMethod}
                onConfirm={handleCreateOrder}
                onBack={() => setStep("payment")}
              />
            </TabsContent>
          </Tabs>
        </div>

        <div>
          <OrderSummary items={items} />
        </div>
      </div>
    </div>
  )
}

function OrderSummary({ items }: { items: any[] }) {
  const subtotal = items.reduce((acc, item) => acc + (item.products.price_cents / 100) * item.quantity, 0)
  const shipping = 10
  const total = subtotal + shipping

  return (
    <Card>
      <CardHeader>
        <CardTitle>Resumo do Pedido</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2 max-h-64 overflow-y-auto">
          {items.map((item) => (
            <div key={item.id} className="flex justify-between text-sm">
              <span>
                {item.products.name} x{item.quantity}
              </span>
              <span>
                R$
                {((item.products.price_cents / 100) * item.quantity).toFixed(2)}
              </span>
            </div>
          ))}
        </div>

        <div className="border-t pt-4 space-y-2">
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
      </CardContent>
    </Card>
  )
}
