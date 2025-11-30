"use client"

import { useState, useEffect } from "react"
import { createClient } from "@/lib/supabase/client"
import Navigation from "@/components/navigation/navigation"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import Link from "next/link"

export default function ProdutosPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; search?: string }>
}) {
  const [products, setProducts] = useState<any[]>([])
  const [categories, setCategories] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedCategory, setSelectedCategory] = useState<string>("all")
  const [searchTerm, setSearchTerm] = useState<string>("")
  const [priceRange, setPriceRange] = useState<string>("all")

  const supabase = createClient()

  useEffect(() => {
    const loadData = async () => {
      const params = await searchParams
      setSelectedCategory(params.category || "all")
      setSearchTerm(params.search || "")
      await fetchProducts(params.category, params.search)
      await fetchCategories()
    }
    loadData()
  }, [searchParams])

  const fetchCategories = async () => {
    const { data } = await supabase.from("categories").select("*")
    setCategories(data || [])
  }

  const fetchProducts = async (category?: string, search?: string) => {
    setLoading(true)
    let query = supabase.from("products").select("*")

    if (category) {
      const { data: cat } = await supabase.from("categories").select("id").eq("slug", category).single()
      if (cat) {
        query = query.eq("category_id", cat.id)
      }
    }

    const { data } = await query.order("created_at", { ascending: false })
    let filtered = data || []

    if (search) {
      filtered = filtered.filter(
        (p) =>
          p.name.toLowerCase().includes(search.toLowerCase()) ||
          p.description.toLowerCase().includes(search.toLowerCase()),
      )
    }

    setProducts(filtered)
    setLoading(false)
  }

  return (
    <main className="min-h-screen bg-background">
      <Navigation />

      <div className="container mx-auto py-8 px-4">
        <h1 className="text-3xl font-bold mb-8">Produtos</h1>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div>
            <label className="text-sm font-medium mb-2 block">Buscar</label>
            <Input
              placeholder="Buscar produtos..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value)
                fetchProducts(selectedCategory, e.target.value)
              }}
            />
          </div>

          <div>
            <label className="text-sm font-medium mb-2 block">Categoria</label>
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger>
                <SelectValue placeholder="Todas as categorias" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todas as categorias</SelectItem>
                {categories.map((cat) => (
                  <SelectItem key={cat.id} value={cat.slug}>
                    {cat.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <label className="text-sm font-medium mb-2 block">Faixa de Preço</label>
            <Select value={priceRange} onValueChange={setPriceRange}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos os preços</SelectItem>
                <SelectItem value="0-50">Até R$ 50</SelectItem>
                <SelectItem value="50-100">R$ 50 - R$ 100</SelectItem>
                <SelectItem value="100-500">R$ 100 - R$ 500</SelectItem>
                <SelectItem value="500+">Acima de R$ 500</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <label className="text-sm font-medium mb-2 block">Ordenar</label>
            <Select defaultValue="newest">
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="newest">Mais novo</SelectItem>
                <SelectItem value="price-low">Menor preço</SelectItem>
                <SelectItem value="price-high">Maior preço</SelectItem>
                <SelectItem value="name">Nome A-Z</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">Carregando produtos...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {products.map((product) => (
              <Card key={product.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <CardContent className="p-0">
                  <Link href={`/produto/${product.id}`}>
                    <div className="relative h-48 bg-muted overflow-hidden">
                      {product.image_urls && product.image_urls.length > 0 && (
                        <img
                          src={product.image_urls[0] || "/placeholder.svg"}
                          alt={product.name}
                          className="w-full h-full object-cover hover:scale-110 transition-transform"
                        />
                      )}
                      {product.sale_price_cents && (
                        <div className="absolute top-2 right-2 bg-red-500 text-white px-3 py-1 rounded-full text-xs font-bold">
                          Promoção
                        </div>
                      )}
                    </div>
                  </Link>

                  <div className="p-4">
                    <Link href={`/produto/${product.id}`}>
                      <h3 className="font-bold text-sm mb-2 line-clamp-2 hover:text-primary">{product.name}</h3>
                    </Link>

                    <div className="flex items-center gap-2 mb-4">
                      {product.sale_price_cents ? (
                        <>
                          <span className="text-lg font-bold text-primary">
                            R${(product.sale_price_cents / 100).toFixed(2)}
                          </span>
                          <span className="text-sm line-through text-muted-foreground">
                            R${(product.price_cents / 100).toFixed(2)}
                          </span>
                        </>
                      ) : (
                        <span className="text-lg font-bold text-primary">
                          R${(product.price_cents / 100).toFixed(2)}
                        </span>
                      )}
                    </div>

                    <Link href={`/produto/${product.id}`} className="w-full">
                      <Button size="sm" className="w-full">
                        Ver Produto
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {!loading && products.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground mb-4">Nenhum produto encontrado</p>
            <Link href="/">
              <Button>Voltar à Home</Button>
            </Link>
          </div>
        )}
      </div>
    </main>
  )
}
