"use client"

import { BarChart3, PieChart, LineChart } from "lucide-react"

import { PageLayout } from "@/widgets/layout/page-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/shadcn/card"

export default function AdminAnalyticsPage() {
  return (
    <PageLayout
      title="Аналитика"
      breadcrumbs={[
        { label: "Админ", href: "/admin" },
        { label: "Аналитика" },
      ]}
    >
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-3xl font-bold flex items-center gap-2">
              <BarChart3 className="h-7 w-7 text-brand-lime" />
              Продажи
            </CardTitle>
          </CardHeader>
          <CardContent className="text-muted-foreground">
            <p>В этом разделе появятся графики по обороту, среднему чеку и динамике заказов.</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-3xl font-bold flex items-center gap-2">
              <PieChart className="h-7 w-7 text-brand-fuchsia" />
              Категории
            </CardTitle>
          </CardHeader>
          <CardContent className="text-muted-foreground">
            <p>Анализ распределения продаж по категориям и вклад продавцов в общий оборот.</p>
          </CardContent>
        </Card>

        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle className="text-3xl font-bold flex items-center gap-2">
              <LineChart className="h-7 w-7 text-brand-orange" />
              Активность пользователей
            </CardTitle>
          </CardHeader>
          <CardContent className="text-muted-foreground">
            <p>Визуализация посещаемости, регистрации и взаимодействия с разделами платформы.</p>
          </CardContent>
        </Card>
      </div>
    </PageLayout>
  )
}
