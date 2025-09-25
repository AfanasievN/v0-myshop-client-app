"use client"

import { PackageCheck, Plus, Edit } from "lucide-react"

import { PageLayout } from "@/widgets/layout/page-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/shadcn/card"
import { Button } from "@/shared/ui/shadcn/button"

export default function AdminProductsPage() {
  return (
    <PageLayout
      title="Управление товарами"
      breadcrumbs={[
        { label: "Админ", href: "/admin" },
        { label: "Товары" },
      ]}
    >
      <div className="space-y-6">
        <Card>
          <CardHeader className="flex items-center justify-between">
            <CardTitle className="text-3xl font-bold flex items-center gap-2">
              <PackageCheck className="h-7 w-7 text-brand-lime" />
              Каталог
            </CardTitle>
            <Button>
              <Plus className="h-4 w-4 mr-2" />Новый товар
            </Button>
          </CardHeader>
          <CardContent className="space-y-4 text-muted-foreground">
            <p>Раздел для модерации товаров и управления категориями. Здесь появятся таблицы и фильтры.</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-xl flex items-center gap-2">
              <Edit className="h-5 w-5 text-brand-fuchsia" />
              Редактирование ассортимента
            </CardTitle>
          </CardHeader>
          <CardContent className="text-muted-foreground">
            <p>Настройка карточек товаров, изменение описаний, управление атрибутами и статусами публикации.</p>
          </CardContent>
        </Card>
      </div>
    </PageLayout>
  )
}
