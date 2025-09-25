"use client"

import Link from "next/link"
import { Store, MapPin, Star, ShoppingBag } from "lucide-react"

import { PageLayout } from "@/widgets/layout/page-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/shadcn/card"
import { Button } from "@/shared/ui/shadcn/button"
import { Badge } from "@/shared/ui/shadcn/badge"

interface StorePageProps {
  params: {
    slug: string
  }
}

export default function StorePage({ params }: StorePageProps) {
  const { slug } = params
  const storeName = slug
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ")

  return (
    <PageLayout
      title={`Магазин ${storeName}`}
      breadcrumbs={[
        { label: "Главная", href: "/" },
        { label: "Магазины", href: "/stores" },
        { label: storeName },
      ]}
    >
      <div className="space-y-6">
        <Card>
          <CardHeader className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <CardTitle className="text-3xl font-bold flex items-center gap-2">
              <Store className="h-7 w-7 text-brand-lime" />
              {storeName}
            </CardTitle>
            <Badge className="bg-brand-orange text-white">Партнёр MyShop</Badge>
          </CardHeader>
          <CardContent className="space-y-4 text-muted-foreground">
            <p>
              Магазин {storeName} предлагает широкий ассортимент товаров и обеспечивает оперативную доставку по всей
              Молдове.
            </p>
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-lg border border-border p-4 space-y-2">
                <MapPin className="h-5 w-5 text-brand-orange" />
                <p className="text-caption text-muted-foreground">Кишинёв, пр-т Штефан чел Маре 80</p>
              </div>
              <div className="rounded-lg border border-border p-4 space-y-2">
                <Star className="h-5 w-5 text-additional-yellow" />
                <p className="text-caption text-muted-foreground">Рейтинг магазина: 4.8 / 5</p>
              </div>
              <div className="rounded-lg border border-border p-4 space-y-2">
                <ShoppingBag className="h-5 w-5 text-brand-fuchsia" />
                <p className="text-caption text-muted-foreground">Более 1500 товаров в наличии</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button asChild>
                <Link href={`/store/${slug}/products`}>Товары магазина</Link>
              </Button>
              <Button variant="outline" asChild className="bg-transparent">
                <Link href={`/store/${slug}/reviews`}>Отзывы покупателей</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </PageLayout>
  )
}
