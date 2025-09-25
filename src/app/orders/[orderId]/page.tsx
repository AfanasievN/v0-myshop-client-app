"use client"

import Link from "next/link"
import { ChevronLeft, PackageSearch, Truck, RotateCcw } from "lucide-react"

import { PageLayout } from "@/widgets/layout/page-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/shadcn/card"
import { Button } from "@/shared/ui/shadcn/button"
import { Badge } from "@/shared/ui/shadcn/badge"

interface OrderDetailsPageProps {
  params: {
    orderId: string
  }
}

export default function OrderDetailsPage({ params }: OrderDetailsPageProps) {
  const { orderId } = params

  return (
    <PageLayout
      title={`Заказ ${orderId}`}
      breadcrumbs={[
        { label: "Главная", href: "/" },
        { label: "Заказы", href: "/orders" },
        { label: orderId },
      ]}
    >
      <div className="space-y-6">
        <Button variant="ghost" asChild className="px-0 text-muted-foreground hover:text-foreground">
          <Link href="/orders" className="flex items-center gap-2">
            <ChevronLeft className="h-4 w-4" />
            Назад к заказам
          </Link>
        </Button>

        <Card>
          <CardHeader className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <CardTitle className="text-2xl flex items-center gap-2">
              <PackageSearch className="h-6 w-6 text-brand-lime" />
              Детали заказа {orderId}
            </CardTitle>
            <Badge className="bg-brand-orange text-white">В пути</Badge>
          </CardHeader>
          <CardContent className="grid gap-6 md:grid-cols-2 text-muted-foreground">
            <div className="space-y-3">
              <h3 className="text-main font-semibold text-foreground">Доставка</h3>
              <p className="text-caption">Кишинёв, ул. Пушкина 15, кв. 12</p>
              <p className="text-caption">Получатель: Ион Попеску</p>
              <Button variant="link" asChild className="px-0">
                <Link href={`/orders/${orderId}/tracking`} className="flex items-center gap-2">
                  <Truck className="h-4 w-4" />
                  Отследить
                </Link>
              </Button>
            </div>
            <div className="space-y-3">
              <h3 className="text-main font-semibold text-foreground">Оплата</h3>
              <p className="text-caption">Карта Visa •• 1234</p>
              <p className="text-caption">Сумма: 28 999 лей</p>
              <Button variant="link" asChild className="px-0">
                <Link href={`/orders/${orderId}/return`} className="flex items-center gap-2">
                  <RotateCcw className="h-4 w-4" />
                  Оформить возврат
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-xl">Состав заказа</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-muted-foreground">
            <p>iPhone 15 Pro Max 256GB Titanium Blue — 1 шт.</p>
            <p>Чехол силиконовый — 1 шт.</p>
            <p className="text-main font-semibold text-foreground">Итого: 28 999 лей</p>
          </CardContent>
        </Card>
      </div>
    </PageLayout>
  )
}
