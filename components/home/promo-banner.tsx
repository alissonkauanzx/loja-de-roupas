"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function PromoBanner({ products }: { products: any[] }) {
  const [currentSlide, setCurrentSlide] = useState(0)

  useEffect(() => {
    if (products.length === 0) return
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % products.length)
    }, 4000)
    return () => clearInterval(timer)
  }, [products.length])

  if (products.length === 0) {
    return (
      <div className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground py-16 text-center">
        <h1 className="text-3xl md:text-4xl font-bold">Bem-vindo à Loja</h1>
        <p className="mt-2 text-sm md:text-base">Descubra nossas melhores ofertas em roupas, perfumes e acessórios</p>
      </div>
    )
  }

  const current = products[currentSlide]

  return (
    <div className="relative w-full h-96 overflow-hidden bg-muted">
      <div className="absolute inset-0 flex items-center">
        {current.image_urls && current.image_urls.length > 0 && (
          <img
            src={current.image_urls[0] || "/placeholder.svg"}
            alt={current.name}
            className="w-full h-full object-cover"
          />
        )}
        <div className="absolute inset-0 bg-black/40 flex flex-col justify-center p-8">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">{current.name}</h2>
          <p className="text-white mb-6 max-w-xl">{current.description}</p>
          <div className="flex gap-4">
            <Link href={`/produto/${current.id}`}>
              <Button size="lg" variant="default">
                Ver Detalhes
              </Button>
            </Link>
            <Link href="/produtos">
              <Button size="lg" variant="outline">
                Ver Mais
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Navigation dots */}
      {products.length > 1 && (
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
          {products.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-all ${
                index === currentSlide ? "bg-white w-8" : "bg-white/50"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  )
}
