"use client"

import { MessageCircle } from "lucide-react"

import { PageLayout } from "@/widgets/layout/page-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/shadcn/card"

const FAQ = [
  {
    question: "Как оформить заказ?",
    answer: "Добавьте товары в корзину, заполните данные доставки и выберите удобный способ оплаты.",
  },
  {
    question: "Какие способы оплаты доступны?",
    answer: "Мы принимаем банковские карты, наложенный платеж и онлайн-оплату через партнёрские сервисы.",
  },
  {
    question: "Как отследить заказ?",
    answer: "Перейдите в раздел 'Мои заказы' и выберите нужный заказ, чтобы увидеть трек-номер.",
  },
]

export default function HelpPage() {
  return (
    <PageLayout
      title="Помощь"
      breadcrumbs={[{ label: "Главная", href: "/" }, { label: "Помощь" }]}
    >
      <div className="space-y-6">
        {FAQ.map((item) => (
          <Card key={item.question}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <MessageCircle className="h-5 w-5 text-brand-lime" />
                {item.question}
              </CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">{item.answer}</CardContent>
          </Card>
        ))}
      </div>
    </PageLayout>
  )
}
