"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export default function ProductForm({
  product,
  onSave,
  onClose,
}: {
  product?: any
  onSave: () => void
  onClose: () => void
}) {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price_cents: 0,
    sale_price_cents: 0,
    category_id: "",
    stock: 0,
    sku: "",
    is_featured: false,
  })

  const [categories, setCategories] = useState<any[]>([])
  const [imageUrls, setImageUrls] = useState<string[]>([])
  const [newImageUrl, setNewImageUrl] = useState("")
  const [loading, setLoading] = useState(false)

  const supabase = createClient()

  useEffect(() => {
    fetchCategories()
    if (product) {
      setFormData({
        name: product.name,
        description: product.description,
        price_cents: product.price_cents,
        sale_price_cents: product.sale_price_cents || 0,
        category_id: product.category_id,
        stock: product.stock,
        sku: product.sku,
        is_featured: product.is_featured,
      })
      setImageUrls(product.image_urls || [])
    }
  }, [product])

  const fetchCategories = async () => {
    const { data } = await supabase.from("categories").select("*")
    setCategories(data || [])
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const dataToSave = {
        ...formData,
        image_urls: imageUrls,
      }

      if (product) {
        const { error } = await supabase.from("products").update(dataToSave).eq("id", product.id)
        if (error) throw error
      } else {
        const { error } = await supabase.from("products").insert([dataToSave])
        if (error) throw error
      }

      onSave()
    } catch (error) {
      console.error("Erro ao salvar produto:", error)
    } finally {
      setLoading(false)
    }
  }

  const addImageUrl = () => {
    if (newImageUrl && !imageUrls.includes(newImageUrl)) {
      setImageUrls([...imageUrls, newImageUrl])
      setNewImageUrl("")
    }
  }

  const removeImageUrl = (index: number) => {
    setImageUrls(imageUrls.filter((_, i) => i !== index))
  }

  return (
    <Card className="mb-6">
      <CardHeader>
        <CardTitle>{product ? "Editar Produto" : "Adicionar Novo Produto"}</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="name">Nome do Produto</Label>
              <Input
                id="name"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>

            <div>
              <Label htmlFor="sku">SKU</Label>
              <Input
                id="sku"
                value={formData.sku}
                onChange={(e) => setFormData({ ...formData, sku: e.target.value })}
              />
            </div>

            <div>
              <Label htmlFor="category">Categoria</Label>
              <Select
                value={formData.category_id}
                onValueChange={(value) => setFormData({ ...formData, category_id: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Selecione uma categoria" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((cat) => (
                    <SelectItem key={cat.id} value={cat.id}>
                      {cat.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="price">Preço (em centavos)</Label>
              <Input
                id="price"
                type="number"
                required
                value={formData.price_cents}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    price_cents: Number.parseInt(e.target.value),
                  })
                }
              />
            </div>

            <div>
              <Label htmlFor="sale_price">Preço de Promoção (em centavos)</Label>
              <Input
                id="sale_price"
                type="number"
                value={formData.sale_price_cents}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    sale_price_cents: Number.parseInt(e.target.value),
                  })
                }
              />
            </div>

            <div>
              <Label htmlFor="stock">Estoque</Label>
              <Input
                id="stock"
                type="number"
                required
                value={formData.stock}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    stock: Number.parseInt(e.target.value),
                  })
                }
              />
            </div>
          </div>

          <div>
            <Label htmlFor="description">Descrição</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows={4}
            />
          </div>

          <div>
            <Label>Fotos do Produto</Label>
            <div className="space-y-3">
              <div className="flex gap-2">
                <Input placeholder="URL da foto" value={newImageUrl} onChange={(e) => setNewImageUrl(e.target.value)} />
                <Button type="button" onClick={addImageUrl} variant="outline">
                  Adicionar
                </Button>
              </div>

              {imageUrls.length > 0 && (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {imageUrls.map((url, index) => (
                    <div key={index} className="relative">
                      <img
                        src={url || "/placeholder.svg"}
                        alt={`Foto ${index + 1}`}
                        className="w-full h-24 object-cover rounded border"
                      />
                      <button
                        type="button"
                        onClick={() => removeImageUrl(index)}
                        className="absolute top-1 right-1 bg-red-500 text-white px-2 py-1 text-xs rounded"
                      >
                        ✕
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="flex gap-2">
            <Button type="submit" disabled={loading} className="flex-1">
              {loading ? "Salvando..." : product ? "Atualizar Produto" : "Criar Produto"}
            </Button>
            <Button type="button" variant="outline" onClick={onClose}>
              Cancelar
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
