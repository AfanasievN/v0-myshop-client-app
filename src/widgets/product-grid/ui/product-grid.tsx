import { ProductCard } from "@/entities/product/ui/product-card"
import type { Product } from "@/shared/types/product"

interface ProductGridProps {
  products: Product[]
  title?: string
  showViewAll?: boolean
  onToggleWishlist?: (productId: string) => void
}

export function ProductGrid({ products, title, showViewAll = false, onToggleWishlist }: ProductGridProps) {
  return (
    <section className="space-y-6">
      {title && (
        <div className="flex items-center justify-between">
          <h2 className="text-header-1 font-bold text-foreground">{title}</h2>
          {showViewAll && (
            <button className="text-brand-orange hover:text-brand-orange/80 transition-colors text-main font-medium">
              Смотреть все →
            </button>
          )}
        </div>
      )}

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} onToggleWishlist={onToggleWishlist} />
        ))}
      </div>
    </section>
  )
}
