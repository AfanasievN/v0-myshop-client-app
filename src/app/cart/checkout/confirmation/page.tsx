"use client"

import Link from "next/link"
import { CheckCircle2, Receipt, PackageCheck } from "lucide-react"

import { PageLayout } from "@/widgets/layout/page-layout"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/shared/ui/shadcn/card"
import { Button } from "@/shared/ui/shadcn/button"
import { Badge } from "@/shared/ui/shadcn/badge"

export default function CheckoutConfirmationPage() {
  return (
    <PageLayout
      title="Подтверждение заказа"
      breadcrumbs={[
        { label: "Корзина", href: "/cart" },
        { label: "Оформление", href: "/cart/checkout" },
        { label: "Подтверждение" },
      ]}
    >
      <div className="mx-auto max-w-3xl space-y-6">
        <Card>
          <CardHeader className="flex flex-col items-center text-center gap-4">
            <Badge variant="secondary" className="bg-brand-fuchsia/10 text-brand-fuchsia">
              Шаг 4 из 4
            </Badge>
            <CardTitle className="text-3xl font-bold flex items-center gap-2">
              <CheckCircle2 className="h-8 w-8 text-brand-lime" />
              Проверьте детали заказа
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-muted-foreground">
            <p>
              Убедитесь, что информация о доставке и оплате верна. После подтверждения вы получите номер заказа и
              уведомление на почту.
            </p>
            <div className="rounded-lg border border-dashed border-border p-4 space-y-3">
              <div className="flex items-start gap-3">
                <PackageCheck className="h-5 w-5 text-brand-lime mt-1" />
                <div>
                  <p className="text-main font-medium text-foreground">Содержимое заказа</p>
                  <p className="text-caption text-muted-foreground">
                    Проверьте количество и характеристики товаров. Вы всегда сможете посмотреть детали в разделе «Заказы».
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Receipt className="h-5 w-5 text-brand-orange mt-1" />
                <div>
                  <p className="text-main font-medium text-foreground">Итоговая сумма</p>
                  <p className="text-caption text-muted-foreground">
                    После подтверждения мы спишем средства согласно выбранному способу оплаты и вышлем чек.
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
          <CardFooter className="flex flex-wrap justify-center gap-3">
            <Button variant="outline" asChild className="bg-transparent">
              <Link href="/cart/checkout/payment">Вернуться к оплате</Link>
            </Button>
            <Button asChild>
              <Link href="/orders/ORD-12345">Подтвердить заказ</Link>
            </Button>
          </CardFooter>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-xl">Что дальше?</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-muted-foreground">
            <p>После подтверждения заказа вы сможете отслеживать его статус и оформить возврат при необходимости.</p>
            <p className="text-caption">
              Статус заказа доступен в личном кабинете и на странице заказов. Мы уведомим вас о каждом обновлении.
            </p>
          </CardContent>
        </Card>
      </div>
    </PageLayout>
  )
}
