"use client"

import Link from "next/link"
import { LayoutDashboard, TrendingUp, PackageCheck, Users2, BarChart3 } from "lucide-react"

import { PageLayout } from "@/widgets/layout/page-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/shadcn/card"
import { Button } from "@/shared/ui/shadcn/button"

const adminLinks = [
  {
    href: "/admin/dashboard",
    title: "Дашборд",
    description: "Общая статистика платформы",
    icon: LayoutDashboard,
  },
  {
    href: "/admin/products",
    title: "Товары",
    description: "Управление ассортиментом и категориями",
    icon: PackageCheck,
  },
  {
    href: "/admin/orders",
    title: "Заказы",
    description: "Контроль выполнения заказов",
    icon: TrendingUp,
  },
  {
    href: "/admin/users",
    title: "Пользователи",
    description: "Модерация продавцов и покупателей",
    icon: Users2,
  },
  {
    href: "/admin/analytics",
    title: "Аналитика",
    description: "Отчёты по продажам и активности",
    icon: BarChart3,
  },
]

export default function AdminPage() {
  return (
    <PageLayout
      title="Административная панель"
      breadcrumbs={[
        { label: "Главная", href: "/" },
        { label: "Админ" },
      ]}
    >
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-3xl font-bold text-foreground">Управление платформой</CardTitle>
          </CardHeader>
          <CardContent className="text-muted-foreground">
            <p>
              Панель администратора MyShop. Используйте разделы ниже для управления товарами, заказами, пользователями и
              аналитикой платформы.
            </p>
          </CardContent>
        </Card>

        <div className="grid gap-4 md:grid-cols-2">
          {adminLinks.map(({ href, title, description, icon: Icon }) => (
            <Card key={href} className="h-full">
              <CardHeader className="flex flex-row items-start justify-between gap-4">
                <div className="space-y-2">
                  <CardTitle className="flex items-center gap-2 text-xl">
                    <Icon className="h-5 w-5 text-brand-lime" />
                    {title}
                  </CardTitle>
                  <p className="text-caption text-muted-foreground">{description}</p>
                </div>
              </CardHeader>
              <CardContent>
                <Button asChild variant="outline" className="bg-transparent">
                  <Link href={href}>Открыть раздел</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </PageLayout>
  )
}
