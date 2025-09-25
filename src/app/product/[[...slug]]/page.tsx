"use client"

import { Package, Star, ShieldCheck, AlertCircle } from "lucide-react"

import { PageLayout } from "@/widgets/layout/page-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/shadcn/card"
import { Button } from "@/shared/ui/shadcn/button"
import { mockProducts } from "@/entities/product/mock/products"

interface ProductPageProps {
  params: {
    slug?: string[]
  }
}

export default function ProductPage({ params }: ProductPageProps) {
  const segments = params.slug ?? []

  if (segments.length === 0) {
    return (
      <PageLayout
        title="Товар"
        breadcrumbs={[
          { label: "Главная", href: "/" },
          { label: "Каталог", href: "/catalog" },
          { label: "Товар" },
        ]}
      >
        <div className="mx-auto max-w-2xl">
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl flex items-center gap-2">
                <AlertCircle className="h-6 w-6 text-brand-orange" />
                Товар не выбран
              </CardTitle>
            </CardHeader>
            <CardContent className="text-muted-foreground">
              <p>Выберите товар в каталоге, чтобы открыть его страницу.</p>
            </CardContent>
          </Card>
        </div>
      </PageLayout>
    )
  }

  const productSlug = segments[segments.length - 1]
  const normalizedSlug = productSlug.toLowerCase()
  const product = mockProducts.find(
    (item) => item.id === productSlug || item.name.toLowerCase().includes(normalizedSlug),
  )

  const title = product?.name ??
    productSlug
      .split("-")
      .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
      .join(" ")

  const breadcrumbs = [
    { label: "Главная", href: "/" },
    { label: "Каталог", href: "/catalog" },
    { label: "Товар", href: product ? `/product/${product.id}` : undefined },
    { label: title },
  ]

  return (
    <PageLayout title={title} breadcrumbs={breadcrumbs}>
      <div className="grid gap-6 lg:grid-cols-[2fr,1fr]">
        <Card>
          <CardHeader>
            <CardTitle className="text-3xl font-bold flex items-center gap-2">
              <Package className="h-7 w-7 text-brand-lime" />
              {title}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-muted-foreground">
            {product ? (
              <>
                <p>{product.description}</p>
                <p className="text-main text-foreground font-semibold">Цена: {product.price.toLocaleString()} лей</p>
                <div className="flex items-center gap-3">
                  <Star className="h-5 w-5 text-additional-yellow" />
                  <span className="text-caption text-muted-foreground">
                    Рейтинг {product.rating} ({product.reviewCount} отзывов)
                  </span>
                </div>
              </>
            ) : (
              <p>
                Товар в разработке. Страница отображает структуру, соответствующую навигационной диаграмме. Данные будут
                загружены из API после интеграции.
              </p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-xl flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-brand-fuchsia" />
              Гарантии MyShop
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-muted-foreground">
            <p>14 дней на возврат и обмен товара при сохранении товарного вида.</p>
            <p>Поддержка 24/7 через онлайн-чат и телефон горячей линии.</p>
            <Button className="w-full">Добавить в корзину</Button>
          </CardContent>
        </Card>
      </div>
    </PageLayout>
  )
}
