"use client"

import { useState, useEffect } from "react"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

export default function StoreInfoManagement() {
  const [storeInfo, setStoreInfo] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  const supabase = createClient()

  useEffect(() => {
    fetchStoreInfo()
  }, [])

  const fetchStoreInfo = async () => {
    const { data } = await supabase.from("store_info").select("*").limit(1)
    if (data && data.length > 0) {
      setStoreInfo(data[0])
    } else {
      setStoreInfo({
        store_name: "",
        store_address: "",
        store_phone: "",
        store_email: "",
        description: "",
        logo_url: "",
        banner_images: [],
        banner_promotions: [],
      })
    }
    setLoading(false)
  }

  const handleSave = async () => {
    setSaving(true)
    try {
      if (storeInfo.id) {
        await supabase.from("store_info").update(storeInfo).eq("id", storeInfo.id)
      } else {
        await supabase.from("store_info").insert([storeInfo])
      }
      alert("Informações da loja atualizadas com sucesso!")
    } catch (error) {
      alert("Erro ao salvar informações")
    } finally {
      setSaving(false)
    }
  }

  if (loading) return <div>Carregando...</div>

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Informações da Loja</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="store-name">Nome da Loja</Label>
              <Input
                id="store-name"
                value={storeInfo?.store_name || ""}
                onChange={(e) => setStoreInfo({ ...storeInfo, store_name: e.target.value })}
              />
            </div>

            <div>
              <Label htmlFor="store-phone">Telefone</Label>
              <Input
                id="store-phone"
                value={storeInfo?.store_phone || ""}
                onChange={(e) => setStoreInfo({ ...storeInfo, store_phone: e.target.value })}
              />
            </div>

            <div>
              <Label htmlFor="store-email">Email</Label>
              <Input
                id="store-email"
                type="email"
                value={storeInfo?.store_email || ""}
                onChange={(e) => setStoreInfo({ ...storeInfo, store_email: e.target.value })}
              />
            </div>

            <div>
              <Label htmlFor="store-address">Endereço Físico</Label>
              <Input
                id="store-address"
                value={storeInfo?.store_address || ""}
                onChange={(e) =>
                  setStoreInfo({
                    ...storeInfo,
                    store_address: e.target.value,
                  })
                }
              />
            </div>
          </div>

          <div>
            <Label htmlFor="store-description">Descrição da Loja</Label>
            <Textarea
              id="store-description"
              value={storeInfo?.description || ""}
              onChange={(e) => setStoreInfo({ ...storeInfo, description: e.target.value })}
              rows={4}
            />
          </div>

          <div>
            <Label htmlFor="logo-url">URL do Logo</Label>
            <Input
              id="logo-url"
              value={storeInfo?.logo_url || ""}
              onChange={(e) => setStoreInfo({ ...storeInfo, logo_url: e.target.value })}
            />
          </div>

          <Button onClick={handleSave} disabled={saving} className="w-full">
            {saving ? "Salvando..." : "Salvar Informações"}
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
