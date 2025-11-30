"use client"

import { useState, useEffect } from "react"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function CategoriesManagement() {
  const [categories, setCategories] = useState<any[]>([])
  const [newCategory, setNewCategory] = useState({ name: "", slug: "" })
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editingData, setEditingData] = useState({ name: "", slug: "" })

  const supabase = createClient()

  useEffect(() => {
    fetchCategories()
  }, [])

  const fetchCategories = async () => {
    const { data } = await supabase.from("categories").select("*").order("name")
    setCategories(data || [])
  }

  const handleAdd = async () => {
    if (!newCategory.name || !newCategory.slug) {
      alert("Preencha todos os campos")
      return
    }

    const { error } = await supabase.from("categories").insert([newCategory])

    if (error) {
      alert("Erro ao adicionar categoria")
      return
    }

    setNewCategory({ name: "", slug: "" })
    await fetchCategories()
  }

  const handleUpdate = async (id: string) => {
    const { error } = await supabase.from("categories").update(editingData).eq("id", id)

    if (error) {
      alert("Erro ao atualizar categoria")
      return
    }

    setEditingId(null)
    await fetchCategories()
  }

  const handleDelete = async (id: string) => {
    if (!confirm("Tem certeza que deseja deletar esta categoria?")) return

    const { error } = await supabase.from("categories").delete().eq("id", id)

    if (error) {
      alert("Erro ao deletar categoria")
      return
    }

    await fetchCategories()
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Adicionar Nova Categoria</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="cat-name">Nome da Categoria</Label>
              <Input
                id="cat-name"
                value={newCategory.name}
                onChange={(e) => setNewCategory({ ...newCategory, name: e.target.value })}
              />
            </div>
            <div>
              <Label htmlFor="cat-slug">Slug (URL)</Label>
              <Input
                id="cat-slug"
                value={newCategory.slug}
                onChange={(e) => setNewCategory({ ...newCategory, slug: e.target.value })}
              />
            </div>
          </div>
          <Button onClick={handleAdd}>Adicionar Categoria</Button>
        </CardContent>
      </Card>

      <div className="space-y-4">
        <h3 className="text-lg font-bold">Categorias Existentes</h3>
        {categories.map((cat) => (
          <Card key={cat.id}>
            <CardContent className="pt-6">
              {editingId === cat.id ? (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input
                      value={editingData.name}
                      onChange={(e) => setEditingData({ ...editingData, name: e.target.value })}
                    />
                    <Input
                      value={editingData.slug}
                      onChange={(e) => setEditingData({ ...editingData, slug: e.target.value })}
                    />
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" onClick={() => handleUpdate(cat.id)}>
                      Salvar
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => setEditingId(null)}>
                      Cancelar
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="flex justify-between items-center">
                  <div>
                    <p className="font-bold">{cat.name}</p>
                    <p className="text-sm text-muted-foreground">{cat.slug}</p>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => {
                        setEditingId(cat.id)
                        setEditingData({
                          name: cat.name,
                          slug: cat.slug,
                        })
                      }}
                    >
                      Editar
                    </Button>
                    <Button size="sm" variant="destructive" onClick={() => handleDelete(cat.id)}>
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
