"use client"

import { Truck, CreditCard } from "lucide-react"

import { PageLayout } from "@/widgets/layout/page-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/shadcn/card"

export default function DeliveryPaymentPage() {
  return (
    <PageLayout
      title="Доставка и оплата"
      breadcrumbs={[{ label: "Главная", href: "/" }, { label: "Доставка и оплата" }]}
    >
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-xl">
              <Truck className="h-5 w-5 text-brand-lime" />
              Способы доставки
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm text-muted-foreground">
            <p>• Курьерская доставка по Кишинёву в течение 1-2 дней.</p>
            <p>• Самовывоз из пунктов выдачи партнёров.</p>
            <p>• Доставка по Молдове через транспортные компании.</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-xl">
              <CreditCard className="h-5 w-5 text-brand-lime" />
              Способы оплаты
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm text-muted-foreground">
            <p>• Оплата банковскими картами Visa и Mastercard.</p>
            <p>• Онлайн-оплата через Apple Pay и Google Pay.</p>
            <p>• Наложенный платеж при получении заказа.</p>
          </CardContent>
        </Card>
      </div>
    </PageLayout>
  )
}
