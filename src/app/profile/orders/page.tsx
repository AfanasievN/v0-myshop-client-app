"use client"

import { PackageSearch } from "lucide-react"

import { PageLayout } from "@/widgets/layout/page-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/shadcn/card"
import { Button } from "@/shared/ui/shadcn/button"

const ORDERS = [
  {
    id: "ORD-12345",
    status: "Доставлен",
    total: "3 499 лей",
    date: "12 октября 2024",
  },
  {
    id: "ORD-12346",
    status: "В обработке",
    total: "1 299 лей",
    date: "5 октября 2024",
  },
]

export default function ProfileOrdersPage() {
  return (
    <PageLayout
      title="Мои заказы"
      breadcrumbs={[
        { label: "Главная", href: "/" },
        { label: "Личный кабинет", href: "/profile" },
        { label: "Мои заказы" },
      ]}
    >
      <div className="space-y-6">
        {ORDERS.map((order) => (
          <Card key={order.id}>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-xl">Заказ {order.id}</CardTitle>
              <Button variant="outline" className="bg-transparent">Подробнее</Button>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-4 text-sm text-muted-foreground">
              <span>Статус: {order.status}</span>
              <span>Сумма: {order.total}</span>
              <span>Дата оформления: {order.date}</span>
            </CardContent>
          </Card>
        ))}

        <Card className="bg-card/60">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <PackageSearch className="h-5 w-5 text-brand-lime" />
              Отслеживайте заказы
            </CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            Детализация заказов доступна в разделе <strong>Мои заказы</strong>. Выберите заказ, чтобы просмотреть трек-номер и историю движения.
          </CardContent>
        </Card>
      </div>
    </PageLayout>
  )
}
