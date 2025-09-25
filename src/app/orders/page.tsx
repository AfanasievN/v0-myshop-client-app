"use client"

import Link from "next/link"
import { Package, Truck, Clock } from "lucide-react"

import { PageLayout } from "@/widgets/layout/page-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/shadcn/card"
import { Button } from "@/shared/ui/shadcn/button"
import { Badge } from "@/shared/ui/shadcn/badge"

const mockOrders = [
  {
    id: "ORD-12345",
    status: "В пути",
    total: 28999,
    createdAt: "12 марта 2025",
  },
  {
    id: "ORD-12346",
    status: "Доставлен",
    total: 1599,
    createdAt: "2 марта 2025",
  },
]

export default function OrdersPage() {
  return (
    <PageLayout
      title="Мои заказы"
      breadcrumbs={[
        { label: "Главная", href: "/" },
        { label: "Заказы" },
      ]}
    >
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl flex items-center gap-2">
              <Package className="h-6 w-6 text-brand-lime" />
              История заказов
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-muted-foreground">
            <p>Здесь собраны все ваши заказы. Вы можете отслеживать их статус и оформлять возвраты.</p>
            <p className="text-caption">
              Подробная информация доступна для каждого заказа: товары, оплата, доставка и история обновлений.
            </p>
          </CardContent>
        </Card>

        <div className="space-y-4">
          {mockOrders.map((order) => (
            <Card key={order.id} className="border border-border">
              <CardContent className="flex flex-col gap-4 py-6 md:flex-row md:items-center md:justify-between">
                <div className="space-y-1">
                  <p className="text-main font-semibold text-foreground">Заказ {order.id}</p>
                  <p className="text-caption text-muted-foreground">Оформлен {order.createdAt}</p>
                  <p className="text-caption text-muted-foreground">Сумма: {order.total.toLocaleString()} лей</p>
                </div>
                <div className="flex flex-col gap-3 md:items-end">
                  <Badge className="w-fit bg-brand-orange text-white">{order.status}</Badge>
                  <div className="flex flex-wrap gap-3">
                    <Button variant="outline" asChild className="bg-transparent">
                      <Link href={`/orders/${order.id}`}>Подробнее</Link>
                    </Button>
                    <Button variant="outline" asChild className="bg-transparent">
                      <Link href={`/orders/${order.id}/tracking`} className="flex items-center gap-2">
                        <Truck className="h-4 w-4" />
                        Отследить
                      </Link>
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card>
          <CardContent className="flex items-center gap-3 text-muted-foreground">
            <Clock className="h-5 w-5 text-brand-fuchsia" />
            <p className="text-caption">
              Информация о заказах хранится в личном кабинете. Вы можете повторить заказ или связаться с поддержкой по
              вопросам доставки.
            </p>
          </CardContent>
        </Card>
      </div>
    </PageLayout>
  )
}
