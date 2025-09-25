"use client"

import { FileText } from "lucide-react"

import { PageLayout } from "@/widgets/layout/page-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/shadcn/card"

export default function ReturnPolicyPage() {
  return (
    <PageLayout
      title="Условия возврата"
      breadcrumbs={[{ label: "Главная", href: "/" }, { label: "Условия возврата" }]}
    >
      <Card className="max-w-3xl">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-xl">
            <FileText className="h-5 w-5 text-brand-lime" />
            Основные правила
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm text-muted-foreground">
          <p>Возврат товара возможен в течение 14 дней с момента получения заказа.</p>
          <p>Товар должен быть в оригинальной упаковке и без следов использования.</p>
          <p>
            Для оформления возврата заполните форму в разделе &laquo;Возвраты&raquo; вашего профиля.
          </p>
        </CardContent>
      </Card>
    </PageLayout>
  )
}
