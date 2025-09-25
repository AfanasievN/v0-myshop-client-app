"use client"

import { Gift, Calendar, Percent } from "lucide-react"

import { PageLayout } from "@/widgets/layout/page-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/shadcn/card"

interface PromotionDetailPageProps {
  params: {
    slug: string
  }
}

export default function PromotionDetailPage({ params }: PromotionDetailPageProps) {
  const { slug } = params
  const title = slug
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ")

  return (
    <PageLayout
      title={`Акция: ${title}`}
      breadcrumbs={[
        { label: "Главная", href: "/" },
        { label: "Акции", href: "/promotions" },
        { label: title },
      ]}
    >
      <div className="mx-auto max-w-3xl space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-3xl font-bold flex items-center gap-2">
              <Gift className="h-7 w-7 text-brand-orange" />
              {title}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-muted-foreground">
            <p>
              Специальное предложение маркетплейса MyShop. Участвуйте в акции, чтобы получить дополнительные скидки и
              бонусы на популярные товары.
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-lg border border-border p-4 space-y-2">
                <Calendar className="h-5 w-5 text-brand-lime" />
                <p className="text-caption text-muted-foreground">Период проведения: 1–31 марта 2025</p>
              </div>
              <div className="rounded-lg border border-border p-4 space-y-2">
                <Percent className="h-5 w-5 text-brand-fuchsia" />
                <p className="text-caption text-muted-foreground">
                  Скидки до 50% на электронику, одежду и аксессуары.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </PageLayout>
  )
}
