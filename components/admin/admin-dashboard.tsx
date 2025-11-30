"use client"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import ProductsManagement from "./products-management"
import CategoriesManagement from "./categories-management"
import StoreInfoManagement from "./store-info-management"

export default function AdminDashboard({ userId }: { userId: string }) {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto py-8 px-4">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground">Admin Panel</h1>
          <p className="text-muted-foreground mt-2">Gerencie sua loja, produtos e informações</p>
        </div>

        <Tabs defaultValue="products" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="products">Produtos</TabsTrigger>
            <TabsTrigger value="categories">Categorias</TabsTrigger>
            <TabsTrigger value="store">Informações da Loja</TabsTrigger>
          </TabsList>

          <TabsContent value="products" className="mt-6">
            <ProductsManagement />
          </TabsContent>

          <TabsContent value="categories" className="mt-6">
            <CategoriesManagement />
          </TabsContent>

          <TabsContent value="store" className="mt-6">
            <StoreInfoManagement />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
