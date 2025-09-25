"use client"

import { ClipboardList, CheckCircle2, AlertTriangle } from "lucide-react"

import { PageLayout } from "@/widgets/layout/page-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/shadcn/card"

export default function AdminOrdersPage() {
  return (
    <PageLayout
      title="Управление заказами"
      breadcrumbs={[
        { label: "Админ", href: "/admin" },
        { label: "Заказы" },
      ]}
    >
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-3xl font-bold flex items-center gap-2">
              <ClipboardList className="h-7 w-7 text-brand-orange" />
              Контроль заказов
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-muted-foreground">
            <p>Мониторинг статусов заказов, управление возвратами и проблемными поставками.</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <CardTitle className="text-xl flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-brand-lime" />
              Выполнено сегодня
            </CardTitle>
            <div className="flex items-center gap-2 text-caption text-muted-foreground">
              <AlertTriangle className="h-4 w-4 text-brand-fuchsia" />
              5 заказов ожидают внимания
            </div>
          </CardHeader>
          <CardContent className="text-muted-foreground">
            <p>В этом разделе появится список заказов и действия для операторов.</p>
          </CardContent>
        </Card>
      </div>
    </PageLayout>
  )
}
