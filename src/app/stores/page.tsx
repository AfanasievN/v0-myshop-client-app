"use client"

import { Store, MapPin, Star } from "lucide-react"

import { PageLayout } from "@/widgets/layout/page-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/shadcn/card"

const STORES = [
  {
    name: "Enter.md",
    description: "Сеть магазинов электроники и бытовой техники",
    address: "str. Arborilor 21, Chișinău",
    rating: 4.8,
  },
  {
    name: "TechnoMarket",
    description: "Гаджеты и аксессуары от ведущих брендов",
    address: "bd. Decebal 139, Chișinău",
    rating: 4.6,
  },
  {
    name: "Fashion Store",
    description: "Современная одежда и обувь для всей семьи",
    address: "str. Ismail 58, Chișinău",
    rating: 4.4,
  },
]

export default function StoresPage() {
  return (
    <PageLayout
      title="Магазины"
      breadcrumbs={[{ label: "Главная", href: "/" }, { label: "Магазины" }]}
    >
      <div className="space-y-6">
        <p className="text-muted-foreground">
          Ознакомьтесь с проверенными магазинами маркетплейса и выберите подходящего партнёра для покупок.
        </p>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {STORES.map((store) => (
            <Card key={store.name} className="h-full">
              <CardHeader className="flex flex-row items-start justify-between gap-4">
                <div>
                  <CardTitle className="text-xl flex items-center gap-2">
                    <Store className="h-5 w-5 text-brand-lime" />
                    {store.name}
                  </CardTitle>
                  <p className="text-sm text-muted-foreground">{store.description}</p>
                </div>
                <div className="flex items-center gap-1 rounded-full bg-brand-lime/10 px-3 py-1 text-sm font-medium text-brand-night">
                  <Star className="h-4 w-4 text-brand-lime" />
                  {store.rating.toFixed(1)}
                </div>
              </CardHeader>
              <CardContent className="flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4" />
                <span>{store.address}</span>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </PageLayout>
  )
}
