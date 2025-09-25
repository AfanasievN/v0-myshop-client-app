"use client"

import Link from "next/link"
import { CreditCard, ShieldCheck, WalletCards } from "lucide-react"

import { PageLayout } from "@/widgets/layout/page-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/shadcn/card"
import { Button } from "@/shared/ui/shadcn/button"
import { Badge } from "@/shared/ui/shadcn/badge"

export default function CheckoutPaymentPage() {
  return (
    <PageLayout
      title="Оплата заказа"
      breadcrumbs={[
        { label: "Корзина", href: "/cart" },
        { label: "Оформление", href: "/cart/checkout" },
        { label: "Оплата" },
      ]}
    >
      <div className="grid gap-6 lg:grid-cols-[2fr,1fr]">
        <div className="space-y-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-2xl flex items-center gap-2">
                <CreditCard className="h-6 w-6 text-brand-orange" />
                Выберите способ оплаты
              </CardTitle>
              <Badge variant="secondary" className="bg-brand-orange/10 text-brand-orange">
                Шаг 3 из 4
              </Badge>
            </CardHeader>
            <CardContent className="space-y-4 text-muted-foreground">
              <p>
                Мы поддерживаем оплату банковскими картами, онлайн-кошельками и оплату при получении. Данные
                защищены согласно стандарту PCI DSS.
              </p>
              <div className="space-y-4 rounded-lg border border-dashed border-border p-4">
                <div className="flex items-start gap-3">
                  <WalletCards className="h-5 w-5 text-brand-lime mt-1" />
                  <div>
                    <p className="text-main font-medium text-foreground">Банковская карта</p>
                    <p className="text-caption text-muted-foreground">
                      Оплата Visa, MasterCard и Maestro с моментальным подтверждением заказа.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <ShieldCheck className="h-5 w-5 text-brand-fuchsia mt-1" />
                  <div>
                    <p className="text-main font-medium text-foreground">Безопасность</p>
                    <p className="text-caption text-muted-foreground">
                      Платёжные данные передаются в зашифрованном виде. Мы не сохраняем данные карт.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="flex flex-wrap items-center gap-3">
            <Button variant="outline" asChild className="bg-transparent">
              <Link href="/cart/checkout/shipping">Назад к доставке</Link>
            </Button>
            <Button asChild>
              <Link href="/cart/checkout/confirmation">Перейти к подтверждению</Link>
            </Button>
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-xl">Итог по заказу</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-muted-foreground">
            <p>
              После выбора способа оплаты проверьте данные заказа. На следующем шаге вы сможете подтвердить покупку и
              получить чек.
            </p>
            <p className="text-caption">
              При оплате онлайн чек будет доступен в личном кабинете в разделе «Заказы».
            </p>
          </CardContent>
        </Card>
      </div>
    </PageLayout>
  )
}
