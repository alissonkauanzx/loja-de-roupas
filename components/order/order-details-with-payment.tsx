"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { useState, useEffect, useCallback } from "react"
import { EmbeddedCheckout, EmbeddedCheckoutProvider } from "@stripe/react-stripe-js"
import { loadStripe } from "@stripe/stripe-js"

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!)

export default function OrderDetailsWithPayment({ order }: { order: any }) {
  const [paymentMethodType, setPaymentMethodType] = useState("card")

  if (!order) {
    return (
      <div className="container mx-auto py-12 px-4">
        <p className="text-center">Pedido não encontrado</p>
      </div>
    )
  }

  // Only show payment if order is not paid
  if (order.status === "paid") {
    return (
      <div className="container mx-auto py-8 px-4">
        <Link href="/perfil" className="text-primary hover:underline mb-4 block">
          ← Voltar ao Perfil
        </Link>

        <Card className="mb-6 bg-green-50 border-green-200">
          <CardHeader>
            <CardTitle className="text-green-800">Pagamento Recebido!</CardTitle>
            <p className="text-sm text-green-700">
              Obrigado por sua compra. Seu pedido foi confirmado e será processado em breve.
            </p>
          </CardHeader>
        </Card>

        <OrderDetailsCard order={order} />
      </div>
    )
  }

  return (
    <div className="container mx-auto py-8 px-4">
      <Link href="/perfil" className="text-primary hover:underline mb-4 block">
        ← Voltar ao Perfil
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Método de Pagamento</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="mb-6">
                <label className="flex items-center gap-3 p-3 border rounded-lg hover:bg-muted/50 cursor-pointer">
                  <input
                    type="radio"
                    name="payment"
                    value="card"
                    checked={paymentMethodType === "card"}
                    onChange={(e) => setPaymentMethodType(e.target.value)}
                  />
                  <span>💳 Cartão de Crédito/Débito (Stripe)</span>
                </label>
              </div>

              {paymentMethodType === "card" && <PaymentCheckout order={order} />}
            </CardContent>
          </Card>
        </div>

        <div>
          <OrderSummaryCard order={order} />
        </div>
      </div>
    </div>
  )
}

function PaymentCheckout({ order }: { order: any }) {
  const [clientSecret, setClientSecret] = useState("")
  const [loading, setLoading] = useState(true)

  const fetchClientSecret = useCallback(async () => {
    setLoading(true)
    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          orderId: order.id,
          orderTotal: order.total_cents,
          orderNumber: order.order_number,
        }),
      })

      if (!response.ok) throw new Error("Failed to create payment session")

      const { clientSecret } = await response.json()
      setClientSecret(clientSecret)
    } catch (error) {
      console.error("Erro ao criar sessão de pagamento:", error)
    } finally {
      setLoading(false)
    }
  }, [order])

  useEffect(() => {
    fetchClientSecret()
  }, [fetchClientSecret])

  if (loading) {
    return <div className="text-center py-8">Preparando pagamento...</div>
  }

  if (!clientSecret) {
    return <div className="text-center py-8 text-red-500">Erro ao preparar pagamento. Tente novamente.</div>
  }

  return (
    <EmbeddedCheckoutProvider stripe={stripePromise} options={{ fetchClientSecret }}>
      <EmbeddedCheckout />
    </EmbeddedCheckoutProvider>
  )
}

function OrderDetailsCard({ order }: { order: any }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Detalhes do Pedido</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <p className="text-sm text-muted-foreground">Número do Pedido</p>
          <p className="font-bold">{order.order_number}</p>
        </div>

        <div>
          <p className="text-sm text-muted-foreground">Data</p>
          <p className="font-bold">{new Date(order.created_at).toLocaleDateString("pt-BR")}</p>
        </div>

        <div>
          <p className="text-sm text-muted-foreground">Status</p>
          <p className="font-bold capitalize">{order.status}</p>
        </div>

        <div className="border-t pt-4">
          <h3 className="font-bold mb-3">Itens</h3>
          <div className="space-y-2">
            {order.order_items?.map((item: any) => (
              <div key={item.id} className="flex justify-between text-sm">
                <span>{item.products?.name}</span>
                <span>R${(item.price_cents / 100).toFixed(2)}</span>
              </div>
            ))}
          </div>
        </div>

        <Link href="/perfil">
          <Button className="w-full">Voltar ao Perfil</Button>
        </Link>
      </CardContent>
    </Card>
  )
}

function OrderSummaryCard({ order }: { order: any }) {
  const subtotal = order.order_items?.reduce((acc: number, item: any) => acc + item.price_cents * item.quantity, 0) || 0

  const total = order.total_cents
  const shipping = total - subtotal

  return (
    <Card>
      <CardHeader>
        <CardTitle>Resumo</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span>Subtotal</span>
            <span>R${(subtotal / 100).toFixed(2)}</span>
          </div>
          <div className="flex justify-between">
            <span>Frete</span>
            <span>R${(shipping / 100).toFixed(2)}</span>
          </div>
        </div>

        <div className="border-t pt-4">
          <div className="flex justify-between font-bold text-lg">
            <span>Total</span>
            <span>R${(total / 100).toFixed(2)}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
