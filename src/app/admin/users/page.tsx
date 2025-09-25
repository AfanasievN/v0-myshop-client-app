"use client"

import { Users2, Shield, UserCheck } from "lucide-react"

import { PageLayout } from "@/widgets/layout/page-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/shadcn/card"

export default function AdminUsersPage() {
  return (
    <PageLayout
      title="Пользователи"
      breadcrumbs={[
        { label: "Админ", href: "/admin" },
        { label: "Пользователи" },
      ]}
    >
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-3xl font-bold flex items-center gap-2">
              <Users2 className="h-7 w-7 text-brand-lime" />
              Управление пользователями
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-muted-foreground">
            <p>Модерация продавцов и покупателей, управление ролями и доступами.</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <CardTitle className="text-xl flex items-center gap-2">
              <Shield className="h-5 w-5 text-brand-fuchsia" />
              Безопасность
            </CardTitle>
            <p className="text-caption text-muted-foreground">2 заявки на подтверждение личности</p>
          </CardHeader>
          <CardContent className="text-muted-foreground">
            <p>Система верификации и управление блокировками пользователей появятся здесь.</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-xl flex items-center gap-2">
              <UserCheck className="h-5 w-5 text-brand-orange" />
              Активные продавцы
            </CardTitle>
          </CardHeader>
          <CardContent className="text-muted-foreground">
            <p>Статистика и контроль за качеством обслуживания продавцов платформы.</p>
          </CardContent>
        </Card>
      </div>
    </PageLayout>
  )
}
