"use client"

import Link from "next/link"
import { ShoppingCart, Plus, Minus, X, ArrowLeft } from "lucide-react"

import { PageLayout } from "@/shared/ui/layout/page-layout"
import { Button } from "@/shared/ui/shadcn/button"
import { Card, CardContent } from "@/shared/ui/shadcn/card"
import { Badge } from "@/shared/ui/shadcn/badge"
import { useCart } from "@/shared/hooks/useCart"

export default function CartPage() {
  const { items, totalItems, totalPrice, totalDiscount, updateQuantity, removeItem, clearCart } = useCart()

  const shippingCost = totalPrice > 1000 ? 0 : 50
  const finalTotal = totalPrice + shippingCost

  const breadcrumbs = [{ label: "Корзина" }]

  if (items.length === 0) {
    return (
      <PageLayout title="Корзина" breadcrumbs={breadcrumbs}>
        <div className="mx-auto flex max-w-2xl flex-col items-center space-y-6 text-center">
          <ShoppingCart className="h-24 w-24 text-muted-foreground" />
          <div className="space-y-2">
            <h1 className="text-3xl font-bold text-foreground">Корзина пуста</h1>
            <p className="text-muted-foreground">Добавьте товары, чтобы начать покупки</p>
          </div>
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
    <PageLayout title="Корзина" breadcrumbs={breadcrumbs}>
      <div className="mx-auto flex max-w-6xl flex-col gap-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground md:text-3xl">Корзина</h1>
            <p className="text-muted-foreground">{totalItems} товаров</p>
          </div>
          <Button variant="outline" onClick={clearCart} className="bg-transparent">
            Очистить корзину
          </Button>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="space-y-4 lg:col-span-2">
            {items.map((item) => (
              <Card key={item.id}>
                <CardContent className="p-6">
                  <div className="flex flex-col gap-4 sm:flex-row">
                    <img
                      src={item.imageUrl || "/placeholder.svg"}
                      alt={item.name}
                      className="h-32 w-full rounded-lg object-cover sm:w-32"
                    />

                    <div className="flex-1 space-y-4">
                      <div className="flex items-start justify-between">
                        <div className="space-y-1">
                          <h3 className="line-clamp-2 font-semibold text-foreground">{item.name}</h3>
                          <p className="text-sm text-muted-foreground">от {item.seller.name}</p>
                          {!item.inStock && (
                            <Badge variant="destructive" className="text-xs">
                              Нет в наличии
                            </Badge>
                          )}
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removeItem(item.productId)}
                          className="text-destructive hover:text-destructive"
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      </div>

                      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                        <div className="flex items-center space-x-3">
                          <span className="text-sm text-muted-foreground">Количество:</span>
                          <div className="flex items-center space-x-2">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                              className="h-8 w-8 p-0"
                            >
                              <Minus className="h-3 w-3" />
                            </Button>
                            <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                              className="h-8 w-8 p-0"
                            >
                              <Plus className="h-3 w-3" />
                            </Button>
                          </div>
                        </div>

                        <div className="text-right">
                          <div className="font-semibold text-foreground">
                            {(item.price * item.quantity).toLocaleString()} лей
                          </div>
                          {item.originalPrice && (
                            <div className="text-sm text-muted-foreground line-through">
                              {(item.originalPrice * item.quantity).toLocaleString()} лей
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="space-y-6">
            <Card>
              <CardContent className="space-y-4 p-6">
                <h3 className="text-lg font-semibold text-foreground">Итого по заказу</h3>

                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Товары ({totalItems})</span>
                    <span className="text-foreground">{totalPrice.toLocaleString()} лей</span>
                  </div>

                  {totalDiscount > 0 && (
                    <div className="flex justify-between text-green-600">
                      <span>Скидка</span>
                      <span>-{totalDiscount.toLocaleString()} лей</span>
                    </div>
                  )}

                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Доставка</span>
                    <span className="text-foreground">{shippingCost === 0 ? "Бесплатно" : `${shippingCost} лей`}</span>
                  </div>

                  {totalPrice < 1000 && (
                    <p className="text-xs text-muted-foreground">
                      Добавьте товаров на {(1000 - totalPrice).toLocaleString()} лей для бесплатной доставки
                    </p>
                  )}

                  <div className="border-t border-border pt-3">
                    <div className="flex justify-between text-lg font-semibold">
                      <span>К оплате</span>
                      <span>{finalTotal.toLocaleString()} лей</span>
                    </div>
                  </div>
                </div>

                <Button asChild className="w-full" size="lg">
                  <Link href="/checkout">Оформить заказ</Link>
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
      </div>
    </PageLayout>
  )
}
