import { Header } from "@/widgets/header/header"
import { Footer } from "@/widgets/footer/footer"
import { HeroSection } from "@/widgets/hero-section/ui/hero-section"
import { ProductGrid } from "@/widgets/product-grid/ui/product-grid"
import { CategoriesSection } from "@/widgets/categories-section/ui/categories-section"
import { mockProducts, mockCategories } from "@/shared/data/mock-data"

export default function HomePage() {
  const popularProducts = mockProducts.slice(0, 5)
  const discountedProducts = mockProducts.filter((p) => p.originalPrice && p.originalPrice > p.price).slice(0, 4)
  const newProducts = mockProducts.slice(-4)

  const handleToggleWishlist = (productId: string) => {
    console.log("Toggle wishlist:", productId)
    // TODO: Implement wishlist functionality
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="space-y-16 md:space-y-20">
        <HeroSection />

        {/* Popular Products */}
        <div className="container mx-auto px-4">
          <ProductGrid
            products={popularProducts}
            title="Популярные товары"
            showViewAll={true}
            onToggleWishlist={handleToggleWishlist}
          />
        </div>

        {/* Categories */}
        <div className="bg-card/30 py-16">
          <div className="container mx-auto px-4">
            <CategoriesSection categories={mockCategories} />
          </div>
        </div>

        {/* Discounted Products */}
        <div className="container mx-auto px-4">
          <ProductGrid
            products={discountedProducts}
            title="Акции и скидки"
            showViewAll={true}
            onToggleWishlist={handleToggleWishlist}
          />
        </div>

        {/* New Products */}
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
      </main>

      <Footer />
    </div>
  )
}
