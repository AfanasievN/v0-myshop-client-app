import Link from "next/link"

import { Card, CardContent } from "@/shared/ui/shadcn/card"
import type { Category } from "@/shared/types/product"

interface CategoriesSectionProps {
  categories: Category[]
}

export function CategoriesSection({ categories }: CategoriesSectionProps) {
  return (
    <section className="space-y-6">
      <h2 className="text-header-1 font-bold text-foreground text-center">Популярные категории</h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 md:gap-6">
        {categories.map((category) => (
          <Card
            key={category.id}
            className="group transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
          >
            <Link href={`/catalog/${category.slug}`}>
              <CardContent className="p-4 md:p-6 text-center space-y-3">
                <div className="aspect-square w-12 md:w-16 bg-brand-lime/10 rounded-full flex items-center justify-center mx-auto group-hover:bg-brand-lime/20 transition-colors">
                  <img
                    src={category.imageUrl || "/placeholder.svg"}
                    alt={category.name}
                    className="w-6 md:w-8 h-6 md:h-8 object-contain"
                  />
                </div>
                <div className="space-y-1">
                  <h3 className="text-title font-semibold text-foreground">{category.name}</h3>
                  <p className="text-caption text-muted-foreground">{category.productCount.toLocaleString()} товаров</p>
                </div>
              </CardContent>
            </Link>
          </Card>
        ))}
      </div>
    </section>
  )
}
