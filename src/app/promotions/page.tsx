"use client"

import { Gift, Percent } from "lucide-react"

import { PageLayout } from "@/widgets/layout/page-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/shadcn/card"
import { Badge } from "@/shared/ui/shadcn/badge"

const PROMOTIONS = [
  {
    title: "Черная пятница",
    description: "Скидки до 70% на электронику и бытовую технику",
    badge: "-70%",
  },
  {
    title: "Новогодние предложения",
    description: "Подарки для всей семьи по специальным ценам",
    badge: "Подарки",
  },
  {
    title: "Скидки по категориям",
    description: "Специальные цены на одежду и товары для дома",
    badge: "Категории",
  },
]

export default function PromotionsPage() {
  return (
    <PageLayout
      title="Акции"
      breadcrumbs={[{ label: "Главная", href: "/" }, { label: "Акции" }]}
    >
      <div className="space-y-6">
        <p className="text-muted-foreground">
          Следите за актуальными предложениями и экономьте на покупках в маркетплейсе MyShop.
        </p>

        <div className="grid gap-6 lg:grid-cols-3">
          {PROMOTIONS.map((promotion) => (
            <Card key={promotion.title} className="h-full border border-dashed border-brand-orange/40 bg-card/60">
              <CardHeader>
                <Badge variant="secondary" className="w-fit bg-brand-orange/10 text-brand-orange">
                  <Percent className="mr-1 h-3 w-3" />
                  {promotion.badge}
                </Badge>
              </CardHeader>
              <CardContent className="space-y-3">
                <CardTitle className="flex items-center gap-2 text-xl">
                  <Gift className="h-5 w-5 text-brand-orange" />
                  {promotion.title}
                </CardTitle>
                <p className="text-sm text-muted-foreground">{promotion.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </PageLayout>
  )
}
