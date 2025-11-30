"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"

export default function PaymentInfo({
  paymentMethod,
  setPaymentMethod,
  onNext,
  onBack,
}: {
  paymentMethod: string
  setPaymentMethod: (method: string) => void
  onNext: () => void
  onBack: () => void
}) {
  const paymentMethods = [
    { id: "card", label: "Cartão de Crédito/Débito", icon: "💳" },
    { id: "pix", label: "PIX", icon: "📱" },
    { id: "boleto", label: "Boleto Bancário", icon: "📄" },
  ]

  return (
    <Card>
      <CardHeader>
        <CardTitle>Método de Pagamento</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod}>
          <div className="space-y-3">
            {paymentMethods.map((method) => (
              <div
                key={method.id}
                className="flex items-center gap-3 p-4 border rounded-lg hover:bg-muted/50 cursor-pointer"
              >
                <RadioGroupItem value={method.id} id={method.id} />
                <Label htmlFor={method.id} className="flex-1 cursor-pointer">
                  <div className="flex items-center gap-2">
                    <span>{method.icon}</span>
                    <span>{method.label}</span>
                  </div>
                </Label>
              </div>
            ))}
          </div>
        </RadioGroup>

        {paymentMethod === "card" && (
          <div className="p-4 bg-blue-50 border border-blue-200 rounded text-sm text-blue-800">
            Você será redirecionado para pagar com cartão de crédito ou débito de forma segura.
          </div>
        )}

        {paymentMethod === "pix" && (
          <div className="p-4 bg-green-50 border border-green-200 rounded text-sm text-green-800">
            Você receberá um QR Code para pagar via PIX após confirmar o pedido.
          </div>
        )}

        {paymentMethod === "boleto" && (
          <div className="p-4 bg-yellow-50 border border-yellow-200 rounded text-sm text-yellow-800">
            Você receberá o código do boleto para pagar em seu banco.
          </div>
        )}

        <div className="flex gap-3">
          <Button onClick={onBack} variant="outline" className="flex-1 bg-transparent">
            Voltar
          </Button>
          <Button onClick={onNext} className="flex-1">
            Revisão do Pedido
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
