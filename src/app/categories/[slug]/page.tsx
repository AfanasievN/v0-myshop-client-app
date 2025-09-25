"use client"

import { useState, useMemo } from "react"
import { useParams } from "next/navigation"
import { Header } from "@/widgets/header/header"
import { Footer } from "@/widgets/footer/footer"
import { ProductGrid } from "@/widgets/product-grid/ui/product-grid"
import { SearchFilters } from "@/features/search/ui/search-filters"
import { SortDropdown } from "@/features/search/ui/sort-dropdown"
import { Pagination } from "@/shared/ui/pagination"
import { Button } from "@/shared/ui/shadcn/button"
import { Sheet, SheetContent, SheetTrigger } from "@/shared/ui/shadcn/sheet"
import { Filter } from "lucide-react"
import { mockProducts, mockCategories } from "@/shared/data/mock-data"
import type { ProductFilters } from "@/shared/types/filters"

export default function CategoryPage() {
  const params = useParams()
  const categorySlug = params.slug as string

  const category = mockCategories.find((c) => c.slug === categorySlug)
  const [filters, setFilters] = useState<ProductFilters>({ category: categorySlug })
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 12

  const filteredProducts = useMemo(() => {
    let filtered = mockProducts.filter((product) => product.category === categorySlug)

    // Apply additional filters
    if (filters.priceRange) {
      filtered = filtered.filter(
        (product) => product.price >= filters.priceRange!.min && product.price <= filters.priceRange!.max,
      )
    }

    if (filters.rating) {
      filtered = filtered.filter((product) => product.rating >= filters.rating!)
    }

    if (filters.inStock) {
      filtered = filtered.filter((product) => product.inStock)
    }

    if (filters.brands && filters.brands.length > 0) {
      filtered = filtered.filter((product) =>
        filters.brands!.some((brand) => product.name.toLowerCase().includes(brand.toLowerCase())),
      )
    }

    // Apply sorting
    switch (filters.sortBy) {
      case "price-asc":
        filtered.sort((a, b) => a.price - b.price)
        break
      case "price-desc":
        filtered.sort((a, b) => b.price - a.price)
        break
      case "rating":
        filtered.sort((a, b) => b.rating - a.rating)
        break
      case "newest":
        filtered.reverse()
        break
      case "popular":
      default:
        filtered.sort((a, b) => b.reviewCount - a.reviewCount)
        break
    }

    return filtered
  }, [categorySlug, filters])

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage)
  const paginatedProducts = filteredProducts.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage)

  const handleFiltersChange = (newFilters: ProductFilters) => {
    setFilters({ ...newFilters, category: categorySlug })
    setCurrentPage(1)
  }

  const handleClearFilters = () => {
    setFilters({ category: categorySlug })
    setCurrentPage(1)
  }

  const handleSortChange = (sortBy: ProductFilters["sortBy"]) => {
    setFilters({ ...filters, sortBy })
    setCurrentPage(1)
  }

  if (!category) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="container mx-auto px-4 py-8">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-foreground mb-4">Категория не найдена</h1>
            <p className="text-muted-foreground">Запрашиваемая категория не существует.</p>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Desktop Filters Sidebar */}
          <aside className="hidden lg:block w-80 flex-shrink-0">
            <SearchFilters
              filters={filters}
              onFiltersChange={handleFiltersChange}
              onClearFilters={handleClearFilters}
            />
          </aside>

          {/* Main Content */}
          <div className="flex-1 space-y-6">
            {/* Category Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h1 className="text-2xl md:text-3xl font-bold text-foreground">{category.name}</h1>
                <p className="text-muted-foreground">{filteredProducts.length} товаров в категории</p>
              </div>

              <div className="flex items-center gap-4">
                {/* Mobile Filters */}
                <Sheet>
                  <SheetTrigger asChild>
                    <Button variant="outline" size="sm" className="lg:hidden bg-transparent">
                      <Filter className="w-4 h-4 mr-2" />
                      Фильтры
                    </Button>
                  </SheetTrigger>
                  <SheetContent side="left" className="w-80 overflow-y-auto">
                    <div className="py-6">
                      <SearchFilters
                        filters={filters}
                        onFiltersChange={handleFiltersChange}
                        onClearFilters={handleClearFilters}
                      />
                    </div>
                  </SheetContent>
                </Sheet>

                {/* Sort Dropdown */}
                <SortDropdown sortBy={filters.sortBy} onSortChange={handleSortChange} />
              </div>
            </div>

            {/* Products Grid */}
            {paginatedProducts.length > 0 ? (
              <ProductGrid
                products={paginatedProducts}
                onAddToCart={(productId) => console.log("Add to cart:", productId)}
                onToggleWishlist={(productId) => console.log("Toggle wishlist:", productId)}
              />
            ) : (
              <div className="text-center py-12">
                <p className="text-muted-foreground text-lg">Товары в этой категории не найдены</p>
                <Button variant="outline" onClick={handleClearFilters} className="mt-4 bg-transparent">
                  Очистить фильтры
                </Button>
              </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex justify-center pt-8">
                <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
