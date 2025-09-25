"use client"

import { RotateCcw } from "lucide-react"

import { PageLayout } from "@/widgets/layout/page-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/shadcn/card"
import { Button } from "@/shared/ui/shadcn/button"

export default function ProfileReturnsPage() {
  return (
    <PageLayout
      title="Возвраты"
      breadcrumbs={[
        { label: "Главная", href: "/" },
        { label: "Личный кабинет", href: "/profile" },
        { label: "Возвраты" },
      ]}
    >
      <Card className="max-w-3xl">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-2xl">
            <RotateCcw className="h-5 w-5 text-brand-lime" />
            История возвратов
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-muted-foreground">
          <p>Здесь будут отображаться заявки на возврат товаров и их статус обработки.</p>
          <Button variant="outline" className="bg-transparent">Оформить возврат</Button>
        </CardContent>
      </Card>
    </PageLayout>
  )
}
