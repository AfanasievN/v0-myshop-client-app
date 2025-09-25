"use client"

import { PageLayout } from "@/widgets/layout/page-layout"
import { HeroSection } from "@/widgets/hero-section/ui/hero-section"
import { ProductGrid } from "@/widgets/product-grid/ui/product-grid"
import { CategoriesSection } from "@/widgets/categories-section/ui/categories-section"
import { mockProducts, mockCategories } from "@/entities/product/mock/products"

export default function HomePage() {
  const popularProducts = mockProducts.slice(0, 5)
  const discountedProducts = mockProducts.filter((p) => p.originalPrice && p.originalPrice > p.price).slice(0, 4)
  const newProducts = mockProducts.slice(-4)

  const handleToggleWishlist = (productId: string) => {
    console.log("Toggle wishlist:", productId)
    // TODO: Implement wishlist functionality
  }

  return (
    <PageLayout title="MyShop" disableContainer mainClassName="space-y-16 bg-background md:space-y-20">
      <HeroSection />

      <div className="container mx-auto px-4">
        <ProductGrid
          products={popularProducts}
          title="Популярные товары"
          showViewAll={true}
          onToggleWishlist={handleToggleWishlist}
        />
      </div>

      <div className="bg-card/30 py-16">
        <div className="container mx-auto px-4">
          <CategoriesSection categories={mockCategories} />
        </div>
      </div>

      <div className="container mx-auto px-4">
        <ProductGrid
          products={discountedProducts}
          title="Акции и скидки"
          showViewAll={true}
          onToggleWishlist={handleToggleWishlist}
        />
      </div>

      <div className="bg-card/30 py-16">
        <div className="container mx-auto px-4">
          <ProductGrid
            products={newProducts}
            title="Новинки"
            showViewAll={true}
            onToggleWishlist={handleToggleWishlist}
          />
        </div>
      </div>
    </PageLayout>
  )
}
