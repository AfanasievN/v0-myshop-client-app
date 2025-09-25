"use client"

import { BarChart3, ShoppingCart, Users } from "lucide-react"

import { PageLayout } from "@/widgets/layout/page-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/shadcn/card"

export default function MerchantAnalyticsPage() {
  return (
    <PageLayout
      title="Аналитика продавца"
      breadcrumbs={[
        { label: "Кабинет продавца", href: "/merchant" },
        { label: "Аналитика" },
      ]}
    >
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-3xl font-bold flex items-center gap-2">
              <BarChart3 className="h-7 w-7 text-brand-lime" />
              Продажи
            </CardTitle>
          </CardHeader>
          <CardContent className="text-muted-foreground">
            <p>Страница подготовлена для отображения статистики по обороту и динамике заказов продавца.</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-3xl font-bold flex items-center gap-2">
              <ShoppingCart className="h-7 w-7 text-brand-orange" />
              Популярные товары
            </CardTitle>
          </CardHeader>
          <CardContent className="text-muted-foreground">
            <p>Сюда будут добавлены графики по наиболее продаваемым товарам и конверсиям.</p>
          </CardContent>
        </Card>

        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle className="text-3xl font-bold flex items-center gap-2">
              <Users className="h-7 w-7 text-brand-fuchsia" />
              Поведение покупателей
            </CardTitle>
          </CardHeader>
          <CardContent className="text-muted-foreground">
            <p>Планируется отображение источников трафика, повторных заказов и отзывов клиентов.</p>
          </CardContent>
        </Card>
      </div>
    </PageLayout>
  )
}
