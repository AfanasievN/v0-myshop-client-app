"use client"

import { Tag } from "lucide-react"

import { PageLayout } from "@/widgets/layout/page-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/shadcn/card"

interface CatalogBrandPageProps {
  params: {
    brand: string
  }
}

export default function CatalogBrandPage({ params }: CatalogBrandPageProps) {
  const { brand } = params
  const brandTitle = brand
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ")

  return (
    <PageLayout
      title={`Товары бренда ${brandTitle}`}
      breadcrumbs={[
        { label: "Каталог", href: "/catalog" },
        { label: `Бренд ${brandTitle}` },
      ]}
    >
      <div className="mx-auto max-w-3xl space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-3xl font-bold flex items-center gap-2">
              <Tag className="h-7 w-7 text-brand-fuchsia" />
              Подборка бренда «{brandTitle}»
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-muted-foreground">
            <p>
              Здесь будут отображаться товары выбранного бренда. Страница подготовлена согласно схеме навигации и готова к
              подключению данных каталога.
            </p>
          </CardContent>
        </Card>
      </div>
    </PageLayout>
  )
}
