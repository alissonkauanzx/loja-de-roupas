"use client"

import { useState, useEffect } from "react"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import ProductForm from "./product-form"
import ProductsList from "./products-list"

export default function ProductsManagement() {
  const [isOpen, setIsOpen] = useState(false)
  const [products, setProducts] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [editingProduct, setEditingProduct] = useState<any>(null)

  const supabase = createClient()

  useEffect(() => {
    fetchProducts()
  }, [])

  const fetchProducts = async () => {
    setLoading(true)
    try {
      const { data, error } = await supabase
        .from("products")
        .select("*, categories(name)")
        .order("created_at", { ascending: false })

      if (error) throw error
      setProducts(data || [])
    } catch (error) {
      console.error("Erro ao buscar produtos:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (productId: string) => {
    if (!confirm("Tem certeza que deseja deletar este produto?")) return

    try {
      const { error } = await supabase.from("products").delete().eq("id", productId)

      if (error) throw error
      setProducts(products.filter((p) => p.id !== productId))
    } catch (error) {
      console.error("Erro ao deletar produto:", error)
    }
  }

  const handleEdit = (product: any) => {
    setEditingProduct(product)
    setIsOpen(true)
  }

  const handleClose = () => {
    setIsOpen(false)
    setEditingProduct(null)
  }

  const handleSave = async () => {
    handleClose()
    await fetchProducts()
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Produtos</h2>
        <Button
          onClick={() => {
            setEditingProduct(null)
            setIsOpen(true)
          }}
        >
          Adicionar Produto
        </Button>
      </div>

      {isOpen && <ProductForm product={editingProduct} onSave={handleSave} onClose={handleClose} />}

      {loading ? (
        <div className="text-center py-12">
          <p className="text-muted-foreground">Carregando produtos...</p>
        </div>
      ) : (
        <ProductsList products={products} onEdit={handleEdit} onDelete={handleDelete} />
      )}
    </div>
  )
}
