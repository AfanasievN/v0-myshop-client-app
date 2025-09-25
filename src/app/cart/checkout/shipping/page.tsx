"use client"

import Link from "next/link"
import { Truck, MapPin, Clock } from "lucide-react"

import { PageLayout } from "@/widgets/layout/page-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/shadcn/card"
import { Button } from "@/shared/ui/shadcn/button"
import { Badge } from "@/shared/ui/shadcn/badge"

export default function CheckoutShippingPage() {
  return (
    <PageLayout
      title="Способ доставки"
      breadcrumbs={[
        { label: "Корзина", href: "/cart" },
        { label: "Оформление", href: "/cart/checkout" },
        { label: "Доставка" },
      ]}
    >
      <div className="grid gap-6 lg:grid-cols-[2fr,1fr]">
        <div className="space-y-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-2xl flex items-center gap-2">
                <Truck className="h-6 w-6 text-brand-lime" />
                Выберите доставку
              </CardTitle>
              <Badge variant="secondary" className="bg-brand-lime/10 text-brand-lime">
                Шаг 2 из 4
              </Badge>
            </CardHeader>
            <CardContent className="space-y-4 text-muted-foreground">
              <p>
                Укажите предпочтительный способ доставки. Мы сотрудничаем с ведущими службами доставки и
                предлагаем самовывоз из магазинов партнеров.
              </p>
              <div className="space-y-4 rounded-lg border border-dashed border-border p-4">
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-brand-orange mt-1" />
                  <div>
                    <p className="text-main font-medium text-foreground">Адрес доставки</p>
                    <p className="text-caption text-muted-foreground">
                      Заполните адрес или выберите сохранённый вариант, чтобы рассчитать стоимость и сроки.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="h-5 w-5 text-brand-fuchsia mt-1" />
                  <div>
                    <p className="text-main font-medium text-foreground">Примерные сроки</p>
                    <p className="text-caption text-muted-foreground">
                      В зависимости от региона доставка занимает от 1 до 5 рабочих дней.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="flex flex-wrap items-center gap-3">
            <Button variant="outline" asChild className="bg-transparent">
              <Link href="/cart/checkout">Назад к корзине</Link>
            </Button>
            <Button asChild>
              <Link href="/cart/checkout/payment">Перейти к оплате</Link>
            </Button>
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-xl">Итог по заказу</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-muted-foreground">
            <p>Добавьте адрес и способ доставки, чтобы увидеть стоимость доставки и обновлённую сумму заказа.</p>
            <p className="text-caption">
              На следующем шаге вы сможете выбрать удобный способ оплаты и подтвердить заказ.
            </p>
          </CardContent>
        </Card>
      </div>
    </PageLayout>
  )
}
