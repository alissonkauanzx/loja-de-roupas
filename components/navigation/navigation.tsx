"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { createClient } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const [user, setUser] = useState<any>(null)
  const [isAdmin, setIsAdmin] = useState(false)
  const router = useRouter()

  useEffect(() => {
    checkUser()
  }, [])

  const checkUser = async () => {
    try {
      const supabase = createClient()
      if (!supabase) return

      const {
        data: { user: currentUser },
      } = await supabase.auth.getUser()

      setUser(currentUser)

      if (currentUser) {
        const { data } = await supabase.from("users").select("is_admin").eq("id", currentUser.id).single()
        setIsAdmin(data?.is_admin || false)
      }
    } catch (error) {
      console.log("[v0] Error checking user:", error)
    }
  }

  const categories = [
    { name: "Roupas Femininas", slug: "feminino" },
    { name: "Roupas Masculinas", slug: "masculino" },
    { name: "Infantil", slug: "infantil" },
    { name: "Perfumes", slug: "perfumes" },
    { name: "Acessórios", slug: "acessorios" },
  ]

  const handleLogout = async () => {
    try {
      const supabase = createClient()
      if (!supabase) return
      await supabase.auth.signOut()
      setUser(null)
      setIsAdmin(false)
      router.refresh()
      setIsOpen(false)
    } catch (error) {
      console.log("[v0] Error logging out:", error)
    }
  }

  return (
    <nav className="border-b border-border bg-background sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold">LJ</span>
            </div>
            <span className="text-xl font-bold hidden md:inline">Loja</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <NavigationMenu>
              <NavigationMenuList>
                <NavigationMenuItem>
                  <NavigationMenuTrigger>Categorias</NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <ul className="grid w-[300px] gap-2 p-4">
                      {categories.map((cat) => (
                        <li key={cat.slug}>
                          <Link
                            href={`/produtos?category=${cat.slug}`}
                            className="text-sm hover:text-primary transition-colors"
                          >
                            {cat.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>

            <Link href="/produtos" className="text-sm hover:text-primary transition-colors">
              Todos os Produtos
            </Link>

            <Link href="/sobre" className="text-sm hover:text-primary transition-colors">
              Sobre
            </Link>

            <Link href="/contato" className="text-sm hover:text-primary transition-colors">
              Contato
            </Link>
          </div>

          {/* Right Side - Actions */}
          <div className="flex items-center gap-4">
            <Link href="/carrinho">
              <Button variant="outline" size="sm">
                🛒 Carrinho
              </Button>
            </Link>

            {user ? (
              <>
                <Link href="/perfil">
                  <Button variant="outline" size="sm">
                    Perfil
                  </Button>
                </Link>
                {isAdmin && (
                  <Link href="/admin">
                    <Button size="sm">Admin</Button>
                  </Link>
                )}
              </>
            ) : (
              <Link href="/auth/login">
                <Button size="sm">Login</Button>
              </Link>
            )}

            {/* Mobile Menu */}
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild className="md:hidden">
                <Button variant="outline" size="sm">
                  Menu
                </Button>
              </SheetTrigger>
              <SheetContent>
                <div className="space-y-4 mt-8">
                  {categories.map((cat) => (
                    <Link
                      key={cat.slug}
                      href={`/produtos?category=${cat.slug}`}
                      className="block text-sm hover:text-primary transition-colors"
                      onClick={() => setIsOpen(false)}
                    >
                      {cat.name}
                    </Link>
                  ))}
                  <Link
                    href="/produtos"
                    className="block text-sm hover:text-primary transition-colors"
                    onClick={() => setIsOpen(false)}
                  >
                    Todos os Produtos
                  </Link>
                  <Link
                    href="/sobre"
                    className="block text-sm hover:text-primary transition-colors"
                    onClick={() => setIsOpen(false)}
                  >
                    Sobre
                  </Link>
                  <Link
                    href="/contato"
                    className="block text-sm hover:text-primary transition-colors"
                    onClick={() => setIsOpen(false)}
                  >
                    Contato
                  </Link>
                  {user && (
                    <>
                      <button
                        onClick={handleLogout}
                        className="block text-sm text-red-500 hover:text-red-700 transition-colors w-full text-left"
                      >
                        Sair
                      </button>
                    </>
                  )}
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  )
}
