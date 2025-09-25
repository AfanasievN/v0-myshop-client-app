"use client"

import Link from "next/link"
import { ChevronLeft, RotateCcw, FileText, HelpCircle } from "lucide-react"

import { PageLayout } from "@/widgets/layout/page-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/shadcn/card"
import { Button } from "@/shared/ui/shadcn/button"
import { Textarea } from "@/shared/ui/shadcn/textarea"
import { Input } from "@/shared/ui/shadcn/input"

interface OrderReturnPageProps {
  params: {
    orderId: string
  }
}

export default function OrderReturnPage({ params }: OrderReturnPageProps) {
  const { orderId } = params

  return (
    <PageLayout
      title={`Возврат заказа ${orderId}`}
      breadcrumbs={[
        { label: "Главная", href: "/" },
        { label: "Заказы", href: "/orders" },
        { label: orderId, href: `/orders/${orderId}` },
        { label: "Возврат" },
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
          <CardHeader>
            <CardTitle className="text-2xl flex items-center gap-2">
              <RotateCcw className="h-6 w-6 text-brand-fuchsia" />
              Заявка на возврат
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-muted-foreground">
            <p>
              Заполните форму, чтобы создать заявку на возврат. Наш менеджер свяжется с вами в течение рабочего дня и
              уточнит детали.
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <label className="text-caption text-foreground" htmlFor="reason">
                  Причина возврата
                </label>
                <Input id="reason" placeholder="Например, не подошёл размер" />
              </div>
              <div className="space-y-2">
                <label className="text-caption text-foreground" htmlFor="contact">
                  Контактный телефон
                </label>
                <Input id="contact" placeholder="+373 (__) ___-___" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-caption text-foreground" htmlFor="description">
                Дополнительная информация
              </label>
              <Textarea id="description" rows={4} placeholder="Опишите детали возврата" />
            </div>
            <div className="flex flex-wrap gap-3">
              <Button asChild>
                <Link href={`/orders/${orderId}`}>Отправить заявку</Link>
              </Button>
              <Button variant="outline" asChild className="bg-transparent">
                <Link href="/help">Правила возврата</Link>
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-xl flex items-center gap-2">
              <FileText className="h-5 w-5 text-brand-lime" />
              Условия возврата
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-muted-foreground">
            <p>Возврат возможен в течение 14 дней при сохранении товарного вида и упаковки.</p>
            <p className="text-caption flex items-center gap-2">
              <HelpCircle className="h-4 w-4 text-brand-orange" />
              Если у вас остались вопросы, обратитесь в поддержку по телефону или через чат на сайте.
            </p>
          </CardContent>
        </Card>
      </div>
    </PageLayout>
  )
}
