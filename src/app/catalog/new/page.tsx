"use client"

import { Sparkles } from "lucide-react"

import { PageLayout } from "@/widgets/layout/page-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/shadcn/card"

export default function CatalogNewPage() {
  return (
    <PageLayout
      title="Новинки"
      breadcrumbs={[
        { label: "Каталог", href: "/catalog" },
        { label: "Новинки" },
      ]}
    >
      <div className="mx-auto max-w-3xl space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-3xl font-bold flex items-center gap-2">
              <Sparkles className="h-7 w-7 text-brand-lime" />
              Свежие поступления
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-muted-foreground">
            <p>
              Раздел для новых товаров, недавно добавленных на MyShop. Страница подготовлена для будущей интеграции с
              бэкендом и отображения ассортимента.
            </p>
          </CardContent>
        </Card>
      </div>
    </PageLayout>
  )
}
