"use client"

import Link from "next/link"
import { Grid3X3, ArrowLeftRight } from "lucide-react"

import { PageLayout } from "@/widgets/layout/page-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/shadcn/card"
import { Button } from "@/shared/ui/shadcn/button"

interface StoreProductsPageProps {
  params: {
    slug: string
  }
}

export default function StoreProductsPage({ params }: StoreProductsPageProps) {
  const { slug } = params
  const storeName = slug
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ")

  return (
    <PageLayout
      title={`Товары магазина ${storeName}`}
      breadcrumbs={[
        { label: "Главная", href: "/" },
        { label: "Магазины", href: "/stores" },
        { label: storeName, href: `/store/${slug}` },
        { label: "Товары" },
      ]}
    >
      <div className="space-y-6">
        <Button variant="ghost" asChild className="px-0 text-muted-foreground hover:text-foreground">
          <Link href={`/store/${slug}`} className="flex items-center gap-2">
            <ArrowLeftRight className="h-4 w-4" />
            Вернуться в магазин
          </Link>
        </Button>

        <Card>
          <CardHeader>
            <CardTitle className="text-3xl font-bold flex items-center gap-2">
              <Grid3X3 className="h-7 w-7 text-brand-lime" />
              Каталог магазина
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-muted-foreground">
            <p>Здесь отображаются товары продавца. В актуальной версии данные берутся из каталога.</p>
          </CardContent>
        </Card>
      </div>
    </PageLayout>
  )
}
