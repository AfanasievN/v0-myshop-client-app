"use client"

import Link from "next/link"
import { Heart } from "lucide-react"

import { PageLayout } from "@/widgets/layout/page-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/shadcn/card"
import { Button } from "@/shared/ui/shadcn/button"

export default function FavoritesPage() {
  return (
    <PageLayout
      title="Избранное"
      breadcrumbs={[
        { label: "Главная", href: "/" },
        { label: "Личный кабинет", href: "/profile" },
        { label: "Избранное" },
      ]}
    >
      <Card className="max-w-3xl">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-2xl">
            <Heart className="h-5 w-5 text-brand-fuchsia" />
            Сохранённые товары
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-muted-foreground">
          <p>Вы ещё не добавили товары в избранное.</p>
          <Button asChild>
            <Link href="/catalog">Перейти в каталог</Link>
          </Button>
        </CardContent>
      </Card>
    </PageLayout>
  )
}
