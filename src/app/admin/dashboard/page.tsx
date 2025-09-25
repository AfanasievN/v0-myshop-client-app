"use client"

import { TrendingUp, Users, ShoppingBag, BarChart3 } from "lucide-react"

import { PageLayout } from "@/widgets/layout/page-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/shadcn/card"

export default function AdminDashboardPage() {
  return (
    <PageLayout
      title="Админ-дэшборд"
      breadcrumbs={[
        { label: "Админ", href: "/admin" },
        { label: "Дашборд" },
      ]}
    >
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-main font-semibold">Оборот</CardTitle>
            <TrendingUp className="h-5 w-5 text-brand-lime" />
          </CardHeader>
          <CardContent className="text-2xl font-bold">1 250 000 лей</CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-main font-semibold">Активных заказов</CardTitle>
            <ShoppingBag className="h-5 w-5 text-brand-orange" />
          </CardHeader>
          <CardContent className="text-2xl font-bold">482</CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-main font-semibold">Пользователей</CardTitle>
            <Users className="h-5 w-5 text-brand-fuchsia" />
          </CardHeader>
          <CardContent className="text-2xl font-bold">68 920</CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-main font-semibold">Категорий</CardTitle>
            <BarChart3 className="h-5 w-5 text-brand-lime" />
          </CardHeader>
          <CardContent className="text-2xl font-bold">24</CardContent>
        </Card>
      </div>
    </PageLayout>
  )
}
