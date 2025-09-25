"use client"

import { ShieldCheck } from "lucide-react"

import { PageLayout } from "@/widgets/layout/page-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/shadcn/card"
import { Input } from "@/shared/ui/shadcn/input"
import { Label } from "@/shared/ui/shadcn/label"
import { Button } from "@/shared/ui/shadcn/button"

export default function ProfileSettingsPage() {
  return (
    <PageLayout
      title="Настройки"
      breadcrumbs={[
        { label: "Главная", href: "/" },
        { label: "Личный кабинет", href: "/profile" },
        { label: "Настройки" },
      ]}
    >
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Личная информация</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Имя</Label>
              <Input id="name" placeholder="Ваше имя" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" placeholder="name@example.com" />
            </div>
            <Button className="bg-brand-lime text-brand-night hover:bg-brand-lime-dark">Сохранить</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-brand-lime" />
              Безопасность
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-sm text-muted-foreground">
            <p>Обновите пароль аккаунта и настройте двухфакторную аутентификацию для дополнительной защиты.</p>
            <Button variant="outline" className="bg-transparent">Изменить пароль</Button>
          </CardContent>
        </Card>
      </div>
    </PageLayout>
  )
}
