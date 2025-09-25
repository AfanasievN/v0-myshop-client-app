"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { ArrowLeft, CreditCard, Truck, MapPin } from "lucide-react"

import { PageLayout } from "@/shared/ui/layout/page-layout"
import { Button } from "@/shared/ui/shadcn/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/shadcn/card"
import { Input } from "@/shared/ui/shadcn/input"
import { Label } from "@/shared/ui/shadcn/label"
import { RadioGroup, RadioGroupItem } from "@/shared/ui/shadcn/radio-group"
import { Separator } from "@/shared/ui/shadcn/separator"
import { useCart } from "@/shared/hooks/useCart"
import type { ShippingAddress, PaymentMethod } from "@/shared/types/cart"

export default function CheckoutPage() {
  const router = useRouter()
  const { items, totalItems, totalPrice, clearCart } = useCart()
  const [isLoading, setIsLoading] = useState(false)

  const [shippingAddress, setShippingAddress] = useState<ShippingAddress>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    postalCode: "",
    country: "Moldova",
  })

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>({
    type: "card",
  })

  const shippingCost = totalPrice > 1000 ? 0 : 50
  const tax = Math.round(totalPrice * 0.2)
  const finalTotal = totalPrice + shippingCost + tax

  const breadcrumbs = [
    { label: "Корзина", href: "/cart" },
    { label: "Оформление заказа" },
  ]

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    await new Promise((resolve) => setTimeout(resolve, 2000))

    clearCart()
    router.push("/orders/success")
  }

  if (items.length === 0) {
    return (
      <PageLayout title="Оформление заказа" breadcrumbs={breadcrumbs}>
        <div className="mx-auto flex max-w-2xl flex-col items-center space-y-6 text-center">
          <h1 className="text-3xl font-bold text-foreground">Корзина пуста</h1>
          <p className="text-muted-foreground">Добавьте товары перед оформлением заказа</p>
          <Button asChild size="lg">
            <Link href="/products">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Перейти к покупкам
            </Link>
          </Button>
        </div>
      </PageLayout>
    )
  }

  return (
    <PageLayout
      title="Оформление заказа"
      breadcrumbs={breadcrumbs}
      showBack
      onBack={() => router.push("/cart")}
    >
      <div className="mx-auto max-w-6xl">
        <form onSubmit={handleSubmit}>
          <div className="mb-8 flex items-center gap-4">
            <Button variant="ghost" size="sm" asChild>
              <Link href="/cart">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Назад в корзину
              </Link>
            </Button>
            <div>
              <h1 className="text-2xl font-bold text-foreground md:text-3xl">Оформление заказа</h1>
              <p className="text-muted-foreground">{totalItems} товаров</p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            <div className="space-y-6 lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MapPin className="h-5 w-5" />
                    Адрес доставки
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="firstName">Имя *</Label>
                      <Input
                        id="firstName"
                        value={shippingAddress.firstName}
                        onChange={(e) => setShippingAddress({ ...shippingAddress, firstName: e.target.value })}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lastName">Фамилия *</Label>
                      <Input
                        id="lastName"
                        value={shippingAddress.lastName}
                        onChange={(e) => setShippingAddress({ ...shippingAddress, lastName: e.target.value })}
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="email">Email *</Label>
                      <Input
                        id="email"
                        type="email"
                        value={shippingAddress.email}
                        onChange={(e) => setShippingAddress({ ...shippingAddress, email: e.target.value })}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Телефон *</Label>
                      <Input
                        id="phone"
                        type="tel"
                        value={shippingAddress.phone}
                        onChange={(e) => setShippingAddress({ ...shippingAddress, phone: e.target.value })}
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="address">Адрес *</Label>
                    <Input
                      id="address"
                      value={shippingAddress.address}
                      onChange={(e) => setShippingAddress({ ...shippingAddress, address: e.target.value })}
                      required
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div className="space-y-2">
                      <Label htmlFor="city">Город *</Label>
                      <Input
                        id="city"
                        value={shippingAddress.city}
                        onChange={(e) => setShippingAddress({ ...shippingAddress, city: e.target.value })}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="postalCode">Почтовый индекс</Label>
                      <Input
                        id="postalCode"
                        value={shippingAddress.postalCode}
                        onChange={(e) => setShippingAddress({ ...shippingAddress, postalCode: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="country">Страна</Label>
                      <Input id="country" value="Moldova" disabled />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CreditCard className="h-5 w-5" />
                    Способ оплаты
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <RadioGroup
                    value={paymentMethod.type}
                    onValueChange={(value) => setPaymentMethod({ type: value as PaymentMethod["type"] })}
                  >
                    <div className="flex items-center space-x-3 rounded-lg border border-border p-4">
                      <RadioGroupItem value="card" id="card" />
                      <div className="space-y-1">
                        <Label htmlFor="card">Банковская карта</Label>
                        <p className="text-sm text-muted-foreground">Visa, MasterCard, Maestro</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3 rounded-lg border border-border p-4">
                      <RadioGroupItem value="cash" id="cash" />
                      <div className="space-y-1">
                        <Label htmlFor="cash">Оплата наличными</Label>
                        <p className="text-sm text-muted-foreground">При получении заказа</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3 rounded-lg border border-border p-4">
                      <RadioGroupItem value="transfer" id="transfer" />
                      <div className="space-y-1">
                        <Label htmlFor="transfer">Банковский перевод</Label>
                        <p className="text-sm text-muted-foreground">Для юридических лиц</p>
                      </div>
                    </div>
                  </RadioGroup>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Truck className="h-5 w-5" />
                    Доставка
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label>Тип доставки</Label>
                    <RadioGroup defaultValue="courier">
                      <div className="flex items-center space-x-3 rounded-lg border border-border p-4">
                        <RadioGroupItem value="courier" id="courier" />
                        <div className="space-y-1">
                          <Label htmlFor="courier">Курьерская доставка</Label>
                          <p className="text-sm text-muted-foreground">1-3 дня по всей Молдове</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3 rounded-lg border border-border p-4">
                        <RadioGroupItem value="pickup" id="pickup" />
                        <div className="space-y-1">
                          <Label htmlFor="pickup">Самовывоз</Label>
                          <p className="text-sm text-muted-foreground">Бесплатно из пунктов выдачи</p>
                        </div>
                      </div>
                    </RadioGroup>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Сводка заказа</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Товары ({totalItems})</span>
                      <span className="text-foreground">{totalPrice.toLocaleString()} лей</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Доставка</span>
                      <span className="text-foreground">{shippingCost === 0 ? "Бесплатно" : `${shippingCost} лей`}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">НДС (20%)</span>
                      <span className="text-foreground">{tax.toLocaleString()} лей</span>
                    </div>
                  </div>

                  <Separator />

                  <div className="flex justify-between text-lg font-semibold">
                    <span>К оплате</span>
                    <span>{finalTotal.toLocaleString()} лей</span>
                  </div>

                  <Button type="submit" className="w-full" size="lg" disabled={isLoading}>
                    {isLoading ? "Оформляем заказ..." : "Подтвердить заказ"}
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="space-y-3 p-6">
                  <h4 className="font-semibold text-foreground">Преимущества покупки</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>✓ Бесплатная доставка от 1000 лей</li>
                    <li>✓ Возврат в течение 14 дней</li>
                    <li>✓ Гарантия качества</li>
                    <li>✓ Поддержка 24/7</li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </form>
      </div>
    </PageLayout>
  )
}
