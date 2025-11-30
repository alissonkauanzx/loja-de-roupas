"use client"

import { useState, useEffect } from "react"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function AddressesList({ userId }: { userId: string }) {
  const [addresses, setAddresses] = useState<any[]>([])
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [formData, setFormData] = useState({
    street: "",
    city: "",
    state: "",
    postal_code: "",
  })

  const supabase = createClient()

  useEffect(() => {
    fetchAddresses()
  }, [])

  const fetchAddresses = async () => {
    const { data } = await supabase.from("addresses").select("*").eq("user_id", userId)
    setAddresses(data || [])
  }

  const handleAdd = async () => {
    const { error } = await supabase.from("addresses").insert([
      {
        ...formData,
        user_id: userId,
      },
    ])

    if (!error) {
      setFormData({
        street: "",
        city: "",
        state: "",
        postal_code: "",
      })
      setShowForm(false)
      await fetchAddresses()
    }
  }

  const handleUpdate = async (id: string) => {
    const { error } = await supabase.from("addresses").update(formData).eq("id", id)

    if (!error) {
      setEditingId(null)
      setFormData({
        street: "",
        city: "",
        state: "",
        postal_code: "",
      })
      await fetchAddresses()
    }
  }

  const handleDelete = async (id: string) => {
    if (confirm("Tem certeza que deseja deletar este endereço?")) {
      await supabase.from("addresses").delete().eq("id", id)
      await fetchAddresses()
    }
  }

  return (
    <div className="space-y-6">
      <Button onClick={() => setShowForm(!showForm)}>{showForm ? "Cancelar" : "+ Novo Endereço"}</Button>

      {showForm && (
        <Card>
          <CardContent className="pt-6 space-y-4">
            <div>
              <Label htmlFor="street">Rua</Label>
              <Input
                id="street"
                value={formData.street}
                onChange={(e) => setFormData({ ...formData, street: e.target.value })}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="city">Cidade</Label>
                <Input
                  id="city"
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="state">Estado</Label>
                <Input
                  id="state"
                  value={formData.state}
                  onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                />
              </div>
            </div>

            <div>
              <Label htmlFor="postal_code">CEP</Label>
              <Input
                id="postal_code"
                value={formData.postal_code}
                onChange={(e) => setFormData({ ...formData, postal_code: e.target.value })}
              />
            </div>

            <Button onClick={handleAdd} className="w-full">
              Salvar Endereço
            </Button>
          </CardContent>
        </Card>
      )}

      <div className="space-y-4">
        {addresses.map((addr) => (
          <Card key={addr.id}>
            <CardContent className="pt-6">
              {editingId === addr.id ? (
                <div className="space-y-4">
                  <div>
                    <Label>Rua</Label>
                    <Input
                      value={formData.street}
                      onChange={(e) => setFormData({ ...formData, street: e.target.value })}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label>Cidade</Label>
                      <Input
                        value={formData.city}
                        onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      />
                    </div>
                    <div>
                      <Label>Estado</Label>
                      <Input
                        value={formData.state}
                        onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                      />
                    </div>
                  </div>

                  <div>
                    <Label>CEP</Label>
                    <Input
                      value={formData.postal_code}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          postal_code: e.target.value,
                        })
                      }
                    />
                  </div>

                  <div className="flex gap-2">
                    <Button onClick={() => handleUpdate(addr.id)} size="sm">
                      Salvar
                    </Button>
                    <Button onClick={() => setEditingId(null)} size="sm" variant="outline">
                      Cancelar
                    </Button>
                  </div>
                </div>
              ) : (
                <div>
                  <p className="font-bold">{addr.street}</p>
                  <p className="text-sm text-muted-foreground">
                    {addr.city} - {addr.state} - {addr.postal_code}
                  </p>

                  <div className="flex gap-2 mt-4">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => {
                        setEditingId(addr.id)
                        setFormData({
                          street: addr.street,
                          city: addr.city,
                          state: addr.state,
                          postal_code: addr.postal_code,
                        })
                      }}
                    >
                      Editar
                    </Button>
                    <Button size="sm" variant="destructive" onClick={() => handleDelete(addr.id)}>
                      Deletar
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
