"use client"

import { useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import OrdersList from "./orders-list"
import AddressesList from "./addresses-list"

export default function UserProfile({
  user,
  userData,
}: {
  user: any
  userData: any
}) {
  const [fullName, setFullName] = useState(userData?.full_name || "")
  const [phone, setPhone] = useState(userData?.phone || "")
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState<string | null>(null)

  const supabase = createClient()
  const router = useRouter()

  const handleSaveProfile = async () => {
    setSaving(true)
    try {
      await supabase
        .from("users")
        .update({
          full_name: fullName,
          phone: phone,
        })
        .eq("id", user.id)

      setMessage("Perfil atualizado com sucesso!")
      setTimeout(() => setMessage(null), 3000)
    } catch (error) {
      setMessage("Erro ao atualizar perfil")
    } finally {
      setSaving(false)
    }
  }

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.push("/")
    router.refresh()
  }

  return (
    <div className="container mx-auto py-8 px-4">
      <h1 className="text-3xl font-bold mb-8">Meu Perfil</h1>

      <Tabs defaultValue="profile" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="profile">Perfil</TabsTrigger>
          <TabsTrigger value="addresses">Endereços</TabsTrigger>
          <TabsTrigger value="orders">Pedidos</TabsTrigger>
        </TabsList>

        <TabsContent value="profile" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Informações Pessoais</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" value={user.email} disabled className="mt-1" />
              </div>

              <div>
                <Label htmlFor="fullName">Nome Completo</Label>
                <Input id="fullName" value={fullName} onChange={(e) => setFullName(e.target.value)} className="mt-1" />
              </div>

              <div>
                <Label htmlFor="phone">Telefone</Label>
                <Input
                  id="phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="mt-1"
                />
              </div>

              {message && <div className="p-3 bg-green-100 text-green-800 rounded text-sm">{message}</div>}

              <div className="flex gap-3">
                <Button onClick={handleSaveProfile} disabled={saving}>
                  {saving ? "Salvando..." : "Salvar Alterações"}
                </Button>

                <Button variant="destructive" onClick={handleLogout}>
                  Sair
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="addresses" className="mt-6">
          <AddressesList userId={user.id} />
        </TabsContent>

        <TabsContent value="orders" className="mt-6">
          <OrdersList userId={user.id} />
        </TabsContent>
      </Tabs>
    </div>
  )
}
