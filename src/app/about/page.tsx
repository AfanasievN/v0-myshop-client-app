"use client"

import { Users } from "lucide-react"

import { PageLayout } from "@/widgets/layout/page-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/shadcn/card"

export default function AboutPage() {
  return (
    <PageLayout
      title="О нас"
      breadcrumbs={[{ label: "Главная", href: "/" }, { label: "О нас" }]}
    >
      <Card className="max-w-4xl">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-2xl">
            <Users className="h-6 w-6 text-brand-lime" />
            MyShop
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-muted-foreground">
          <p>
            MyShop — современный маркетплейс, который объединяет покупателей и продавцов со всей Молдовы. Мы создаём комфортную
            экосистему для онлайн-покупок с прозрачными условиями и поддержкой на каждом этапе.
          </p>
          <p>
            Наша миссия — предоставить доступ к лучшим товарам и сервисам, сделав процесс покупки простым и безопасным для всех
            участников.
          </p>
        </CardContent>
      </Card>
    </PageLayout>
  )
}
