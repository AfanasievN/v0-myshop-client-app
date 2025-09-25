"use client"

import { useState } from "react"
import { Button } from "@/shared/ui/shadcn/button"
import { Input } from "@/shared/ui/shadcn/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/shared/ui/shadcn/card"
import { Badge } from "@/shared/ui/shadcn/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/shared/ui/shadcn/select"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/shared/ui/shadcn/dropdown-menu"
import { Plus, Search, MoreHorizontal, Edit, Trash2, Eye, Package } from "lucide-react"
import { mockProducts } from "@/entities/product/mock/products"
import Link from "next/link"

export default function MerchantProductsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [categoryFilter, setCategoryFilter] = useState("all")

  // Filter products for current merchant (seller1)
  const merchantProducts = mockProducts.filter((product) => product.seller.id === "seller1")

  const filteredProducts = merchantProducts.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = statusFilter === "all" || (statusFilter === "in-stock" ? product.inStock : !product.inStock)
    const matchesCategory = categoryFilter === "all" || product.category === categoryFilter
    return matchesSearch && matchesStatus && matchesCategory
  })

  const getStockStatus = (inStock: boolean) => {
    return inStock ? (
      <Badge className="bg-brand-lime text-brand-night">В наличии</Badge>
    ) : (
      <Badge variant="secondary">Нет в наличии</Badge>
    )
  }

  const getCategoryName = (category: string) => {
    const categories: Record<string, string> = {
      electronics: "Электроника",
      clothing: "Одежда",
      "home-garden": "Дом и сад",
      sports: "Спорт",
      beauty: "Красота",
    }
    return categories[category] || category
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-hero font-bold text-foreground">Мои товары</h1>
          <p className="text-subtitle text-muted-foreground">Управляйте вашими товарами</p>
        </div>
        <Button className="bg-brand-lime text-brand-night hover:bg-brand-lime-dark" asChild>
          <Link href="/merchant/products/new">
            <Plus className="mr-2 h-4 w-4" />
            Добавить товар
          </Link>
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-title font-medium">Всего товаров</CardTitle>
            <Package className="h-4 w-4 text-brand-lime" />
          </CardHeader>
          <CardContent>
            <div className="text-header-2 font-bold">{merchantProducts.length}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-title font-medium">В наличии</CardTitle>
            <Package className="h-4 w-4 text-brand-orange" />
          </CardHeader>
          <CardContent>
            <div className="text-header-2 font-bold">{merchantProducts.filter((p) => p.inStock).length}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-title font-medium">Нет в наличии</CardTitle>
            <Package className="h-4 w-4 text-brand-fuchsia" />
          </CardHeader>
          <CardContent>
            <div className="text-header-2 font-bold">{merchantProducts.filter((p) => !p.inStock).length}</div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="text-header-2">Фильтры</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Поиск товаров..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full sm:w-[180px]">
                <SelectValue placeholder="Статус" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Все статусы</SelectItem>
                <SelectItem value="in-stock">В наличии</SelectItem>
                <SelectItem value="out-of-stock">Нет в наличии</SelectItem>
              </SelectContent>
            </Select>
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger className="w-full sm:w-[180px]">
                <SelectValue placeholder="Категория" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Все категории</SelectItem>
                <SelectItem value="electronics">Электроника</SelectItem>
                <SelectItem value="clothing">Одежда</SelectItem>
                <SelectItem value="home-garden">Дом и сад</SelectItem>
                <SelectItem value="sports">Спорт</SelectItem>
                <SelectItem value="beauty">Красота</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Products List */}
      <Card>
        <CardHeader>
          <CardTitle className="text-header-2">Товары ({filteredProducts.length})</CardTitle>
          <CardDescription className="text-caption">Список ваших товаров</CardDescription>
        </CardHeader>
        <CardContent>
          {filteredProducts.length === 0 ? (
            <div className="text-center py-8">
              <Package className="mx-auto h-12 w-12 text-muted-foreground" />
              <h3 className="mt-2 text-title font-semibold text-foreground">Товары не найдены</h3>
              <p className="mt-1 text-caption text-muted-foreground">
                {searchQuery || statusFilter !== "all" || categoryFilter !== "all"
                  ? "Попробуйте изменить фильтры поиска"
                  : "Начните с добавления вашего первого товара"}
              </p>
              {!searchQuery && statusFilter === "all" && categoryFilter === "all" && (
                <div className="mt-6">
                  <Button className="bg-brand-lime text-brand-night hover:bg-brand-lime-dark" asChild>
                    <Link href="/merchant/products/new">
                      <Plus className="mr-2 h-4 w-4" />
                      Добавить товар
                    </Link>
                  </Button>
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-4">
              {filteredProducts.map((product) => (
                <div
                  key={product.id}
                  className="flex items-center space-x-4 rounded-lg border border-border p-4 hover:bg-gray-blocks/30 transition-colors"
                >
                  <img
                    src={product.imageUrl || "/placeholder.svg"}
                    alt={product.name}
                    className="h-16 w-16 rounded-lg object-cover"
                  />
                  <div className="flex-1 space-y-1">
                    <h3 className="text-main font-semibold line-clamp-1">{product.name}</h3>
                    <p className="text-caption text-muted-foreground line-clamp-2">{product.description}</p>
                    <div className="flex items-center space-x-4">
                      <span className="text-header-2 font-bold text-brand-lime">
                        {product.price.toLocaleString()} лей
                      </span>
                      {product.originalPrice && (
                        <span className="text-caption text-muted-foreground line-through">
                          {product.originalPrice.toLocaleString()} лей
                        </span>
                      )}
                      <Badge variant="outline">{getCategoryName(product.category)}</Badge>
                      {getStockStatus(product.inStock)}
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="text-right space-y-1">
                      <p className="text-caption text-muted-foreground">Рейтинг: {product.rating}</p>
                      <p className="text-caption text-muted-foreground">Отзывы: {product.reviewCount}</p>
                    </div>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem asChild>
                          <Link href={`/products/${product.id}`}>
                            <Eye className="mr-2 h-4 w-4" />
                            Просмотреть
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                          <Link href={`/merchant/products/${product.id}/edit`}>
                            <Edit className="mr-2 h-4 w-4" />
                            Редактировать
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive">
                          <Trash2 className="mr-2 h-4 w-4" />
                          Удалить
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
