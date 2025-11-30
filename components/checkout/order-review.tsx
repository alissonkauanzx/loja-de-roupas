"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useState } from "react"

export default function OrderReview({
  items,
  deliveryType,
  paymentMethod,
  onConfirm,
  onBack,
}: {
  items: any[]
  deliveryType: "pickup" | "delivery"
  paymentMethod: string
  onConfirm: () => void
  onBack: () => void
}) {
  const [confirming, setConfirming] = useState(false)

  const handleConfirm = async () => {
    setConfirming(true)
    await onConfirm()
  }

  const paymentLabels = {
    card: "Cartão de Crédito/Débito",
    pix: "PIX",
    boleto: "Boleto Bancário",
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Revisão do Pedido</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-3">
          <h3 className="font-bold">Informações do Pedido</h3>
          <div className="text-sm space-y-2">
            <div>
              <p className="text-muted-foreground">Tipo de Entrega:</p>
              <p className="font-medium">
                {deliveryType === "pickup" ? "Retirar na Loja Física" : "Entregar em Meu Endereço"}
              </p>
            </div>
            <div>
              <p className="text-muted-foreground">Método de Pagamento:</p>
              <p className="font-medium">{paymentLabels[paymentMethod as keyof typeof paymentLabels]}</p>
            </div>
          </div>
        </div>

        <div className="border-t pt-4">
          <h3 className="font-bold mb-3">Itens do Pedido</h3>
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
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded p-4 text-sm text-blue-800">
          Ao confirmar, você concorda com nossos termos de serviço e política de privacidade.
        </div>

        <div className="flex gap-3">
          <Button onClick={onBack} variant="outline" className="flex-1 bg-transparent">
            Voltar
          </Button>
          <Button onClick={handleConfirm} disabled={confirming} className="flex-1">
            {confirming ? "Processando..." : "Confirmar Pedido"}
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
