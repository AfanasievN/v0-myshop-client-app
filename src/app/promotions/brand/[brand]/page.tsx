"use client"

import { PercentCircle } from "lucide-react"

import { PageLayout } from "@/widgets/layout/page-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/shadcn/card"

interface PromotionBrandPageProps {
  params: {
    brand: string
  }
}

export default function PromotionBrandPage({ params }: PromotionBrandPageProps) {
  const { brand } = params
  const title = brand
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ")

  return (
    <PageLayout
      title={`Акции бренда: ${title}`}
      breadcrumbs={[
        { label: "Главная", href: "/" },
        { label: "Акции", href: "/promotions" },
        { label: `Бренд ${title}` },
      ]}
    >
      <div className="mx-auto max-w-3xl space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-3xl font-bold flex items-center gap-2">
              <PercentCircle className="h-7 w-7 text-brand-fuchsia" />
              Скидки бренда «{title}»
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-muted-foreground">
            <p>
              Все специальные предложения и скидки бренда доступны в этом разделе. Следите за обновлениями, чтобы не
              пропустить новые акции.
            </p>
          </CardContent>
        </Card>
      </div>
    </PageLayout>
  )
}
