"use client"

import Link from "next/link"
import { Settings, Heart, Package, RotateCcw } from "lucide-react"

import { PageLayout } from "@/widgets/layout/page-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/shadcn/card"
import { Button } from "@/shared/ui/shadcn/button"

const PROFILE_LINKS = [
  {
    href: "/profile/orders",
    title: "Мои заказы",
    description: "Просматривайте статус и детали заказов",
    icon: Package,
  },
  {
    href: "/profile/favorites",
    title: "Избранное",
    description: "Сохранённые товары и магазины",
    icon: Heart,
  },
  {
    href: "/profile/returns",
    title: "Возвраты",
    description: "История возвратов и статус заявок",
    icon: RotateCcw,
  },
  {
    href: "/profile/settings",
    title: "Настройки",
    description: "Личная информация и безопасность",
    icon: Settings,
  },
]

export default function ProfilePage() {
  return (
    <PageLayout
      title="Личный кабинет"
      breadcrumbs={[{ label: "Главная", href: "/" }, { label: "Личный кабинет" }]}
    >
      <div className="space-y-8">
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Добро пожаловать в MyShop</CardTitle>
          </CardHeader>
          <CardContent className="text-muted-foreground">
            Управляйте своими заказами, настройками аккаунта и избранными товарами в одном месте.
          </CardContent>
        </Card>

        <div className="grid gap-6 md:grid-cols-2">
          {PROFILE_LINKS.map(({ href, title, description, icon: Icon }) => (
            <Card key={href} className="h-full">
              <CardHeader className="flex flex-row items-start justify-between gap-4">
                <div className="space-y-2">
                  <CardTitle className="flex items-center gap-2 text-xl">
                    <Icon className="h-5 w-5 text-brand-lime" />
                    {title}
                  </CardTitle>
                  <p className="text-sm text-muted-foreground">{description}</p>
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
