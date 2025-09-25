"use client"

import Link from "next/link"
import { ChevronLeft, MapPin, Truck, Clock, CheckCircle2 } from "lucide-react"

import { PageLayout } from "@/widgets/layout/page-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/shadcn/card"
import { Button } from "@/shared/ui/shadcn/button"
import { Progress } from "@/shared/ui/shadcn/progress"

interface OrderTrackingPageProps {
  params: {
    orderId: string
  }
}

const TRACKING_STEPS = [
  { label: "Заказ принят", description: "12 марта, 09:15" },
  { label: "Упакован", description: "12 марта, 11:40" },
  { label: "Передан курьеру", description: "13 марта, 08:20" },
  { label: "Доставляется", description: "Сейчас" },
]

export default function OrderTrackingPage({ params }: OrderTrackingPageProps) {
  const { orderId } = params

  return (
    <PageLayout
      title={`Отслеживание ${orderId}`}
      breadcrumbs={[
        { label: "Главная", href: "/" },
        { label: "Заказы", href: "/orders" },
        { label: orderId, href: `/orders/${orderId}` },
        { label: "Отслеживание" },
      ]}
    >
      <div className="space-y-6">
        <Button variant="ghost" asChild className="px-0 text-muted-foreground hover:text-foreground">
          <Link href={`/orders/${orderId}`} className="flex items-center gap-2">
            <ChevronLeft className="h-4 w-4" />
            Назад к заказу
          </Link>
        </Button>

        <Card>
          <CardHeader className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <CardTitle className="text-2xl flex items-center gap-2">
              <Truck className="h-6 w-6 text-brand-lime" />
              Заказ {orderId} в пути
            </CardTitle>
            <div className="text-right text-caption text-muted-foreground">
              <p>Предварительная доставка: 15 марта</p>
              <p>Кишинёв, ул. Пушкина 15, кв. 12</p>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <Progress value={90} className="h-2" />
            <div className="space-y-4">
              {TRACKING_STEPS.map((step) => (
                <div key={step.label} className="flex items-center gap-4">
                  <CheckCircle2 className="h-5 w-5 text-brand-lime" />
                  <div>
                    <p className="text-main font-medium text-foreground">{step.label}</p>
                    <p className="text-caption text-muted-foreground">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-xl flex items-center gap-2">
              <MapPin className="h-5 w-5 text-brand-orange" />
              Текущее местоположение
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-muted-foreground">
            <p>Заказ доставляется курьером по адресу получателя. Курьер свяжется с вами за час до прибытия.</p>
            <p className="text-caption flex items-center gap-2">
              <Clock className="h-4 w-4 text-brand-fuchsia" />
              Обновление статуса происходит автоматически при изменении этапа доставки.
            </p>
          </CardContent>
        </Card>
      </div>
    </PageLayout>
  )
}
