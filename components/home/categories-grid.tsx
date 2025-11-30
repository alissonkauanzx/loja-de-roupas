"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { createClient } from "@/lib/supabase/client"
import { Card, CardContent } from "@/components/ui/card"

export default function CategoriesGrid() {
  const [categories, setCategories] = useState<any[]>([])

  useEffect(() => {
    fetchCategories()
  }, [])

  const fetchCategories = async () => {
    try {
      const supabase = createClient()
      if (!supabase) return

      const { data } = await supabase.from("categories").select("*")
      setCategories(data || [])
    } catch (error) {
      console.error("[v0] Erro ao buscar categorias:", error)
      setCategories([])
    }
  }

  if (categories.length === 0) return null

  return (
    <section className="container mx-auto py-12 px-4 border-t border-border">
      <div className="mb-8">
        <h2 className="text-3xl font-bold mb-2">Categorias</h2>
        <p className="text-muted-foreground">Explore nossas principais categorias de produtos</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {categories.map((cat) => (
          <Link key={cat.id} href={`/produtos?category=${cat.slug}`}>
            <Card className="hover:shadow-lg transition-shadow cursor-pointer">
              <CardContent className="p-6 text-center">
                {cat.image_url && (
                  <img
                    src={cat.image_url || "/placeholder.svg"}
                    alt={cat.name}
                    className="w-full h-20 object-cover rounded mb-3"
                  />
                )}
                <p className="font-bold text-sm text-balance">{cat.name}</p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </section>
  )
}
