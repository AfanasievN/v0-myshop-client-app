"use client"

import { Mail, Phone, MapPin } from "lucide-react"

import { PageLayout } from "@/widgets/layout/page-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/shadcn/card"

export default function ContactsPage() {
  return (
    <PageLayout
      title="Контакты"
      breadcrumbs={[{ label: "Главная", href: "/" }, { label: "Контакты" }]}
    >
      <div className="grid gap-6 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Phone className="h-5 w-5 text-brand-lime" />
              Телефон
            </CardTitle>
          </CardHeader>
          <CardContent className="text-muted-foreground">+373 (22) 123 456</CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Mail className="h-5 w-5 text-brand-lime" />
              Email
            </CardTitle>
          </CardHeader>
          <CardContent className="text-muted-foreground">support@myshop.md</CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MapPin className="h-5 w-5 text-brand-lime" />
              Адрес
            </CardTitle>
          </CardHeader>
          <CardContent className="text-muted-foreground">str. București 59, Chișinău</CardContent>
        </Card>
      </div>
    </PageLayout>
  )
}
