"use client"

import { Flame } from "lucide-react"

import { PageLayout } from "@/widgets/layout/page-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/shadcn/card"

export default function CatalogPopularPage() {
  return (
    <PageLayout
      title="Популярные товары"
      breadcrumbs={[
        { label: "Каталог", href: "/catalog" },
        { label: "Популярные" },
      ]}
    >
      <div className="mx-auto max-w-3xl space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-3xl font-bold flex items-center gap-2">
              <Flame className="h-7 w-7 text-brand-orange" />
              Лучшие предложения
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-muted-foreground">
            <p>
              Здесь будут отображены товары с наибольшей популярностью и высоким рейтингом. Блок соответствует маршруту
              из навигационной схемы и готов к наполнению данными.
            </p>
          </CardContent>
        </Card>
      </div>
    </PageLayout>
  )
}
