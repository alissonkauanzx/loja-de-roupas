"use client"

import Link from "next/link"

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="border-b border-gray-200 sticky top-0 z-50 bg-white">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="text-2xl font-bold text-blue-600">
              Loja
            </Link>

            <div className="flex items-center gap-4">
              <Link href="/produtos" className="text-sm hover:text-blue-600">
                Produtos
              </Link>
              <Link href="/carrinho" className="text-sm hover:text-blue-600">
                Carrinho
              </Link>
              <Link href="/auth/login" className="px-4 py-2 bg-blue-600 text-white rounded text-sm hover:bg-blue-700">
                Login
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Banner */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20 text-center">
        <h1 className="text-5xl font-bold mb-4">Bem-vindo à Loja</h1>
        <p className="text-xl mb-8">Roupas, perfumes e acessórios de qualidade</p>
        <Link
          href="/produtos"
          className="inline-block px-8 py-3 bg-white text-blue-600 rounded font-bold hover:bg-gray-100 transition"
        >
          Explorar Produtos
        </Link>
      </div>

      {/* Featured Section */}
      <section className="max-w-7xl mx-auto py-20 px-4">
        <h2 className="text-4xl font-bold mb-12">Bem-vindo à Nossa Loja</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="border border-gray-200 p-8 rounded-lg text-center hover:shadow-lg transition">
            <h3 className="text-xl font-bold mb-2">Qualidade Garantida</h3>
            <p className="text-gray-600">Todos os nossos produtos são selecionados com cuidado</p>
          </div>
          <div className="border border-gray-200 p-8 rounded-lg text-center hover:shadow-lg transition">
            <h3 className="text-xl font-bold mb-2">Entrega Rápida</h3>
            <p className="text-gray-600">Receba em casa ou retire na nossa loja física</p>
          </div>
          <div className="border border-gray-200 p-8 rounded-lg text-center hover:shadow-lg transition">
            <h3 className="text-xl font-bold mb-2">Suporte 24/7</h3>
            <p className="text-gray-600">Estamos aqui para ajudar sempre</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 mt-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p>&copy; 2025 Loja. Todos os direitos reservados.</p>
        </div>
      </footer>
    </div>
  )
}
