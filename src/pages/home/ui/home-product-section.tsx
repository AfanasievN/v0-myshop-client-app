import Link from "next/link"

import { ProductCard } from "@/entities/product/ui/product-card"
import type { Product } from "@/shared/types/product"
import { cn } from "@/shared/lib/utils"

interface HomeProductSectionProps {
  title: string
  products: Product[]
  badge?: string
  description?: string
  viewAllHref?: string
  viewAllLabel?: string
  highlightColor?: "pink" | "lime"
  onToggleWishlist?: (productId: string) => void
}

export function HomeProductSection({
  title,
  products,
  badge,
  description,
  viewAllHref,
  viewAllLabel = "Посмотреть все",
  highlightColor = "pink",
  onToggleWishlist,
}: HomeProductSectionProps) {
  if (products.length === 0) {
    return null
  }

  return (
    <section className="container mx-auto px-4">
      <div className="space-y-6 rounded-3xl bg-basic-white p-6 shadow-sm lg:p-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-2">
            {badge ? (
              <span
                className={cn(
                  "inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide",
                  highlightColor === "pink"
                    ? "bg-brand-fuchsia/10 text-brand-fuchsia"
                    : "bg-brand-lime/20 text-brand-night",
                )}
              >
                {badge}
              </span>
            ) : null}

            <h2 className="text-3xl font-bold text-brand-night">{title}</h2>
            {description ? (
              <p className="max-w-2xl text-sm text-brand-night/70">{description}</p>
            ) : null}
          </div>

          {viewAllHref ? (
            <Link
              href={viewAllHref}
              className="text-sm font-semibold text-brand-orange transition-colors hover:text-brand-orange/80"
            >
              {viewAllLabel}
            </Link>
          ) : null}
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} onToggleWishlist={onToggleWishlist} />
          ))}
        </div>
      </div>
    </section>
  )
}
