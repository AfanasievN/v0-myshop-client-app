"use client"

import { useState } from "react"
import { Button } from "@/shared/ui/shadcn/button"
import { Input } from "@/shared/ui/shadcn/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/shared/ui/shadcn/card"
import { Badge } from "@/shared/ui/shadcn/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/shared/ui/shadcn/select"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/shared/ui/shadcn/dropdown-menu"
import { Search, MoreHorizontal, Eye, Package, Truck, CheckCircle, XCircle } from "lucide-react"
import { mockOrders } from "@/entities/order/mock/orders"

export default function MerchantOrdersPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")

  // Filter orders for current merchant (seller1)
  const merchantOrders = mockOrders.filter((order) => order.sellerId === "seller1")

  const filteredOrders = merchantOrders.filter((order) => {
    const matchesSearch =
      order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.customerName.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = statusFilter === "all" || order.status === statusFilter
    return matchesSearch && matchesStatus
  })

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

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "pending":
        return <Package className="h-4 w-4" />
      case "confirmed":
        return <CheckCircle className="h-4 w-4" />
      case "shipped":
        return <Truck className="h-4 w-4" />
      case "delivered":
        return <CheckCircle className="h-4 w-4" />
      case "cancelled":
        return <XCircle className="h-4 w-4" />
      default:
        return <Package className="h-4 w-4" />
    }
  }

  const orderStats = {
    total: merchantOrders.length,
    pending: merchantOrders.filter((o) => o.status === "pending").length,
    shipped: merchantOrders.filter((o) => o.status === "shipped").length,
    delivered: merchantOrders.filter((o) => o.status === "delivered").length,
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-hero font-bold text-foreground">Заказы</h1>
        <p className="text-subtitle text-muted-foreground">Управляйте заказами ваших товаров</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-title font-medium">Всего заказов</CardTitle>
            <Package className="h-4 w-4 text-brand-lime" />
          </CardHeader>
          <CardContent>
            <div className="text-header-2 font-bold">{orderStats.total}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-title font-medium">Ожидают</CardTitle>
            <Package className="h-4 w-4 text-additional-yellow" />
          </CardHeader>
          <CardContent>
            <div className="text-header-2 font-bold">{orderStats.pending}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-title font-medium">Отправлены</CardTitle>
            <Truck className="h-4 w-4 text-brand-orange" />
          </CardHeader>
          <CardContent>
            <div className="text-header-2 font-bold">{orderStats.shipped}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-title font-medium">Доставлены</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-header-2 font-bold">{orderStats.delivered}</div>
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
                placeholder="Поиск по номеру заказа или имени клиента..."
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
                <SelectItem value="pending">Ожидает</SelectItem>
                <SelectItem value="confirmed">Подтвержден</SelectItem>
                <SelectItem value="shipped">Отправлен</SelectItem>
                <SelectItem value="delivered">Доставлен</SelectItem>
                <SelectItem value="cancelled">Отменен</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Orders List */}
      <Card>
        <CardHeader>
          <CardTitle className="text-header-2">Заказы ({filteredOrders.length})</CardTitle>
          <CardDescription className="text-caption">Список ваших заказов</CardDescription>
        </CardHeader>
        <CardContent>
          {filteredOrders.length === 0 ? (
            <div className="text-center py-8">
              <Package className="mx-auto h-12 w-12 text-muted-foreground" />
              <h3 className="mt-2 text-title font-semibold text-foreground">Заказы не найдены</h3>
              <p className="mt-1 text-caption text-muted-foreground">
                {searchQuery || statusFilter !== "all"
                  ? "Попробуйте изменить фильтры поиска"
                  : "У вас пока нет заказов"}
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredOrders.map((order) => (
                <div
                  key={order.id}
                  className="rounded-lg border border-border p-6 hover:bg-gray-blocks/30 transition-colors"
                >
                  <div className="flex items-start justify-between">
                    <div className="space-y-3">
                      <div className="flex items-center space-x-4">
                        <h3 className="text-main font-semibold">{order.id}</h3>
                        <Badge className={getStatusColor(order.status)}>
                          {getStatusIcon(order.status)}
                          <span className="ml-1">{getStatusText(order.status)}</span>
                        </Badge>
                      </div>

                      <div className="space-y-1">
                        <p className="text-main">
                          <strong>Клиент:</strong> {order.customerName}
                        </p>
                        <p className="text-caption text-muted-foreground">{order.customerEmail}</p>
                        <p className="text-main">
                          <strong>Сумма:</strong> {order.totalAmount.toLocaleString()} лей
                        </p>
                        <p className="text-caption text-muted-foreground">
                          Создан: {order.createdAt.toLocaleDateString()}
                        </p>
                      </div>

                      <div className="space-y-2">
                        <p className="text-main font-medium">Товары:</p>
                        {order.items.map((item) => (
                          <div key={item.id} className="flex items-center space-x-3 text-caption">
                            <img
                              src={item.productImage || "/placeholder.svg"}
                              alt={item.productName}
                              className="h-8 w-8 rounded object-cover"
                            />
                            <span>
                              {item.productName} × {item.quantity}
                            </span>
                            <span className="text-muted-foreground">
                              {(item.price * item.quantity).toLocaleString()} лей
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>
                          <Eye className="mr-2 h-4 w-4" />
                          Просмотреть детали
                        </DropdownMenuItem>
                        {order.status === "pending" && (
                          <DropdownMenuItem>
                            <CheckCircle className="mr-2 h-4 w-4" />
                            Подтвердить заказ
                          </DropdownMenuItem>
                        )}
                        {order.status === "confirmed" && (
                          <DropdownMenuItem>
                            <Truck className="mr-2 h-4 w-4" />
                            Отправить заказ
                          </DropdownMenuItem>
                        )}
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
