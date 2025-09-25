"use client"

import Link from "next/link"
import { MessageSquare, ArrowLeftRight, Star } from "lucide-react"

import { PageLayout } from "@/widgets/layout/page-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/shadcn/card"
import { Button } from "@/shared/ui/shadcn/button"

interface StoreReviewsPageProps {
  params: {
    slug: string
  }
}

export default function StoreReviewsPage({ params }: StoreReviewsPageProps) {
  const { slug } = params
  const storeName = slug
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ")

  return (
    <PageLayout
      title={`Отзывы о магазине ${storeName}`}
      breadcrumbs={[
        { label: "Главная", href: "/" },
        { label: "Магазины", href: "/stores" },
        { label: storeName, href: `/store/${slug}` },
        { label: "Отзывы" },
      ]}
    >
      <div className="space-y-6">
        <Button variant="ghost" asChild className="px-0 text-muted-foreground hover:text-foreground">
          <Link href={`/store/${slug}`} className="flex items-center gap-2">
            <ArrowLeftRight className="h-4 w-4" />
            Вернуться в магазин
          </Link>
        </Button>

        <Card>
          <CardHeader>
            <CardTitle className="text-3xl font-bold flex items-center gap-2">
              <MessageSquare className="h-7 w-7 text-brand-orange" />
              Отзывы покупателей
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-muted-foreground">
            <p>Отзывы клиентов помогут вам оценить качество обслуживания и товаров магазина {storeName}.</p>
            <div className="rounded-lg border border-border p-4 space-y-2">
              <div className="flex items-center gap-2 text-main text-foreground">
                <Star className="h-5 w-5 text-additional-yellow" />
                Средняя оценка: 4.8 / 5
              </div>
              <p className="text-caption text-muted-foreground">
                Количество отзывов: 256. Оставьте свой отзыв, чтобы помочь другим покупателям.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </PageLayout>
  )
}
