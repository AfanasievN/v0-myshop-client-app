"use client"

import { KeyRound } from "lucide-react"

import { PageLayout } from "@/widgets/layout/page-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/shadcn/card"
import { Input } from "@/shared/ui/shadcn/input"
import { Label } from "@/shared/ui/shadcn/label"
import { Button } from "@/shared/ui/shadcn/button"

export default function ForgotPasswordPage() {
  return (
    <PageLayout
      title="Восстановление пароля"
      breadcrumbs={[{ label: "Главная", href: "/" }, { label: "Восстановление пароля" }]}
      hideTopBar
    >
      <div className="mx-auto max-w-md">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-xl">
              <KeyRound className="h-5 w-5 text-brand-lime" />
              Сброс пароля
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" placeholder="name@example.com" required />
            </div>
            <Button className="w-full bg-brand-lime text-brand-night hover:bg-brand-lime-dark">
              Отправить инструкции
            </Button>
          </CardContent>
        </Card>
      </div>
    </PageLayout>
  )
}
