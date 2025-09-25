"use client"

import { Tag } from "lucide-react"

import { PageLayout } from "@/widgets/layout/page-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/shadcn/card"

interface PromotionCategoryPageProps {
  params: {
    category: string
  }
}

export default function PromotionCategoryPage({ params }: PromotionCategoryPageProps) {
  const { category } = params
  const title = category
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ")

  return (
    <PageLayout
      title={`Акции категории: ${title}`}
      breadcrumbs={[
        { label: "Главная", href: "/" },
        { label: "Акции", href: "/promotions" },
        { label: `Категория ${title}` },
      ]}
    >
      <div className="mx-auto max-w-3xl space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-3xl font-bold flex items-center gap-2">
              <Tag className="h-7 w-7 text-brand-lime" />
              Скидки в категории «{title}»
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-muted-foreground">
            <p>
              Здесь собраны предложения брендов и продавцов, относящиеся к выбранной категории. Используйте фильтры
              каталога, чтобы подобрать товары со скидкой.
            </p>
          </CardContent>
        </Card>
      </div>
    </PageLayout>
  )
}
