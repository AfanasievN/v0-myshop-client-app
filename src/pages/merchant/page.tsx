"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/shared/ui/shadcn/card"
import { Badge } from "@/shared/ui/shadcn/badge"
import { Button } from "@/shared/ui/shadcn/button"
import { TrendingUp, Package, ShoppingCart, Star, Clock, Eye, ArrowUpRight } from "lucide-react"
import { mockMerchantStats, mockOrders } from "@/entities/order/mock/orders"
import { mockProducts } from "@/entities/product/mock/products"
import Link from "next/link"

export default function MerchantDashboard() {
  const stats = mockMerchantStats
  const recentOrders = mockOrders.slice(0, 3)
  const merchantProducts = mockProducts.filter((p) => p.seller.id === "seller1").slice(0, 3)

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "bg-additional-yellow text-brand-night"
      case "confirmed":
        return "bg-brand-lime text-brand-night"
      case "shipped":
        return "bg-brand-orange text-basic-white"
      case "delivered":
        return "bg-green-600 text-basic-white"
      case "cancelled":
        return "bg-brand-fuchsia text-basic-white"
      default:
        return "bg-gray-blocks text-foreground"
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case "pending":
        return "Ожидает"
      case "confirmed":
        return "Подтвержден"
      case "shipped":
        return "Отправлен"
      case "delivered":
        return "Доставлен"
      case "cancelled":
        return "Отменен"
      default:
        return status
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-hero font-bold text-foreground">Обзор магазина</h1>
        <p className="text-subtitle text-muted-foreground">Добро пожаловать в панель управления вашим магазином</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-title font-medium">Общая выручка</CardTitle>
            <TrendingUp className="h-4 w-4 text-brand-lime" />
          </CardHeader>
          <CardContent>
            <div className="text-header-2 font-bold">{stats.totalRevenue.toLocaleString()} лей</div>
            <p className="text-caption text-brand-lime">+12.5% от прошлого месяца</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-title font-medium">Заказы</CardTitle>
            <ShoppingCart className="h-4 w-4 text-brand-orange" />
          </CardHeader>
          <CardContent>
            <div className="text-header-2 font-bold">{stats.totalOrders}</div>
            <p className="text-caption text-brand-orange">+2 новых заказа</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-title font-medium">Товары</CardTitle>
            <Package className="h-4 w-4 text-brand-fuchsia" />
          </CardHeader>
          <CardContent>
            <div className="text-header-2 font-bold">{stats.totalProducts}</div>
            <p className="text-caption text-muted-foreground">Активных товаров</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-title font-medium">Рейтинг</CardTitle>
            <Star className="h-4 w-4 text-additional-yellow" />
          </CardHeader>
          <CardContent>
            <div className="text-header-2 font-bold">{stats.averageRating}</div>
            <p className="text-caption text-additional-yellow">Средний рейтинг</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Recent Orders */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-header-2">Последние заказы</CardTitle>
                <CardDescription className="text-caption">Ваши недавние заказы</CardDescription>
              </div>
              <Button variant="outline" size="sm" asChild>
                <Link href="/merchant/orders">
                  Все заказы
                  <ArrowUpRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentOrders.map((order) => (
                <div key={order.id} className="flex items-center justify-between p-4 border border-border rounded-lg">
                  <div className="space-y-1">
                    <p className="text-main font-medium">{order.id}</p>
                    <p className="text-caption text-muted-foreground">{order.customerName}</p>
                    <p className="text-main font-semibold">{order.totalAmount.toLocaleString()} лей</p>
                  </div>
                  <div className="text-right space-y-1">
                    <Badge className={getStatusColor(order.status)}>{getStatusText(order.status)}</Badge>
                    <p className="text-caption text-muted-foreground">{order.createdAt.toLocaleDateString()}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Top Products */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-header-2">Популярные товары</CardTitle>
                <CardDescription className="text-caption">Ваши лучшие товары</CardDescription>
              </div>
              <Button variant="outline" size="sm" asChild>
                <Link href="/merchant/products">
                  Все товары
                  <ArrowUpRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {merchantProducts.map((product) => (
                <div key={product.id} className="flex items-center space-x-4 p-4 border border-border rounded-lg">
                  <img
                    src={product.imageUrl || "/placeholder.svg"}
                    alt={product.name}
                    className="w-12 h-12 rounded-lg object-cover"
                  />
                  <div className="flex-1 space-y-1">
                    <p className="text-main font-medium line-clamp-1">{product.name}</p>
                    <p className="text-header-2 font-bold text-brand-lime">{product.price.toLocaleString()} лей</p>
                  </div>
                  <div className="text-right space-y-1">
                    <div className="flex items-center text-caption text-muted-foreground">
                      <Eye className="w-3 h-3 mr-1" />
                      {product.reviewCount}
                    </div>
                    <div className="flex items-center text-caption text-additional-yellow">
                      <Star className="w-3 h-3 mr-1 fill-current" />
                      {product.rating}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle className="text-header-2">Быстрые действия</CardTitle>
          <CardDescription className="text-caption">Часто используемые функции</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Button variant="outline" className="h-20 flex-col space-y-2 bg-transparent" asChild>
              <Link href="/merchant/products/new">
                <Package className="h-6 w-6" />
                <span className="text-button">Добавить товар</span>
              </Link>
            </Button>
            <Button variant="outline" className="h-20 flex-col space-y-2 bg-transparent" asChild>
              <Link href="/merchant/orders">
                <Clock className="h-6 w-6" />
                <span className="text-button">Обработать заказы</span>
              </Link>
            </Button>
            <Button variant="outline" className="h-20 flex-col space-y-2 bg-transparent" asChild>
              <Link href="/merchant/analytics">
                <TrendingUp className="h-6 w-6" />
                <span className="text-button">Посмотреть аналитику</span>
              </Link>
            </Button>
            <Button variant="outline" className="h-20 flex-col space-y-2 bg-transparent" asChild>
              <Link href="/merchant/settings">
                <Star className="h-6 w-6" />
                <span className="text-button">Настройки магазина</span>
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
