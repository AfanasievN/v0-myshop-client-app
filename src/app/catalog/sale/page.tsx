"use client"

import { Percent } from "lucide-react"

import { PageLayout } from "@/widgets/layout/page-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/shadcn/card"

export default function CatalogSalePage() {
  return (
    <PageLayout
      title="Распродажа"
      breadcrumbs={[
        { label: "Каталог", href: "/catalog" },
        { label: "Распродажа" },
      ]}
    >
      <div className="mx-auto max-w-3xl space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-3xl font-bold flex items-center gap-2">
              <Percent className="h-7 w-7 text-brand-orange" />
              Товары со скидками
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-muted-foreground">
            <p>
              Здесь будут отображаться товары с активными скидками и специальными предложениями. Страница соответствует
              структуре навигации и готова к интеграции с реальными данными.
            </p>
          </CardContent>
        </Card>
      </div>
    </PageLayout>
  )
}
