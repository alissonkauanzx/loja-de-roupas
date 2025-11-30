"use client"

import { useState, useEffect } from "react"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

export default function DeliveryInfo({
  deliveryType,
  setDeliveryType,
  selectedAddress,
  setSelectedAddress,
  onNext,
}: {
  deliveryType: "pickup" | "delivery"
  setDeliveryType: (type: "pickup" | "delivery") => void
  selectedAddress: string
  setSelectedAddress: (id: string) => void
  onNext: () => void
}) {
  const [addresses, setAddresses] = useState<any[]>([])
  const [user, setUser] = useState<any>(null)
  const [showForm, setShowForm] = useState(false)
  const [newAddress, setNewAddress] = useState({
    street: "",
    city: "",
    state: "",
    postal_code: "",
  })

  const supabase = createClient()

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    const {
      data: { user },
    } = await supabase.auth.getUser()
    setUser(user)

    if (user) {
      const { data } = await supabase.from("addresses").select("*").eq("user_id", user.id)
      setAddresses(data || [])
    }
  }

  const handleAddAddress = async () => {
    if (!user) return

    const { data } = await supabase
      .from("addresses")
      .insert([
        {
          ...newAddress,
          user_id: user.id,
          is_default: addresses.length === 0,
        },
      ])
      .select()
      .single()

    if (data) {
      setAddresses([...addresses, data])
      setSelectedAddress(data.id)
      setShowForm(false)
      setNewAddress({
        street: "",
        city: "",
        state: "",
        postal_code: "",
      })
    }
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Tipo de Entrega</CardTitle>
        </CardHeader>
        <CardContent>
          <RadioGroup value={deliveryType} onValueChange={(v) => setDeliveryType(v as any)}>
            <div className="flex items-center gap-3">
              <RadioGroupItem value="pickup" id="pickup" />
              <Label htmlFor="pickup" className="cursor-pointer">
                Retirar na Loja Física
              </Label>
            </div>
            <div className="flex items-center gap-3 mt-3">
              <RadioGroupItem value="delivery" id="delivery" />
              <Label htmlFor="delivery" className="cursor-pointer">
                Entregar em Meu Endereço
              </Label>
            </div>
          </RadioGroup>
        </CardContent>
      </Card>

      {deliveryType === "delivery" && (
        <Card>
          <CardHeader>
            <CardTitle>Endereço de Entrega</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {addresses.length > 0 && (
              <div className="space-y-3">
                {addresses.map((addr) => (
                  <div key={addr.id} className="flex items-start gap-3 p-3 border rounded">
                    <input
                      type="radio"
                      name="address"
                      id={addr.id}
                      checked={selectedAddress === addr.id}
                      onChange={() => setSelectedAddress(addr.id)}
                      className="mt-1"
                    />
                    <label htmlFor={addr.id} className="flex-1 cursor-pointer">
                      <p className="font-medium">
                        {addr.street}, {addr.city} - {addr.state}
                      </p>
                      <p className="text-sm text-muted-foreground">CEP: {addr.postal_code}</p>
                    </label>
                  </div>
                ))}
              </div>
            )}

            {showForm ? (
              <div className="space-y-3 p-4 bg-muted rounded">
                <div>
                  <Label htmlFor="street">Rua</Label>
                  <Input
                    id="street"
                    value={newAddress.street}
                    onChange={(e) => setNewAddress({ ...newAddress, street: e.target.value })}
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label htmlFor="city">Cidade</Label>
                    <Input
                      id="city"
                      value={newAddress.city}
                      onChange={(e) => setNewAddress({ ...newAddress, city: e.target.value })}
                    />
                  </div>
                  <div>
                    <Label htmlFor="state">Estado</Label>
                    <Input
                      id="state"
                      value={newAddress.state}
                      onChange={(e) => setNewAddress({ ...newAddress, state: e.target.value })}
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="postal_code">CEP</Label>
                  <Input
                    id="postal_code"
                    value={newAddress.postal_code}
                    onChange={(e) =>
                      setNewAddress({
                        ...newAddress,
                        postal_code: e.target.value,
                      })
                    }
                  />
                </div>
                <div className="flex gap-2">
                  <Button onClick={handleAddAddress} size="sm">
                    Salvar Endereço
                  </Button>
                  <Button onClick={() => setShowForm(false)} size="sm" variant="outline">
                    Cancelar
                  </Button>
                </div>
              </div>
            ) : (
              <Button onClick={() => setShowForm(true)} variant="outline" className="w-full">
                + Adicionar Novo Endereço
              </Button>
            )}
          </CardContent>
        </Card>
      )}

      <Button onClick={onNext} disabled={deliveryType === "delivery" && !selectedAddress} className="w-full">
        Continuar para Pagamento
      </Button>
    </div>
  )
}
