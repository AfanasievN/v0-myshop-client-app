"use client"

import { useState, useMemo } from "react"
import { Header } from "@/widgets/header/header"
import { Footer } from "@/widgets/footer/footer"
import { ProductGrid } from "@/widgets/product-grid/ui/product-grid"
import { SearchFilters } from "@/features/search/ui/search-filters"
import { SortDropdown } from "@/features/search/ui/sort-dropdown"
import { Pagination } from "@/shared/ui/pagination"
import { Button } from "@/shared/ui/shadcn/button"
import { Sheet, SheetContent, SheetTrigger } from "@/shared/ui/shadcn/sheet"
import { Filter, Grid, List } from "lucide-react"
import { mockProducts } from "@/shared/data/mock-data"
import type { ProductFilters } from "@/shared/types/filters"

export default function ProductsPage() {
  const [filters, setFilters] = useState<ProductFilters>({})
  const [currentPage, setCurrentPage] = useState(1)
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const itemsPerPage = 12

  const filteredProducts = useMemo(() => {
    let filtered = [...mockProducts]

    // Apply filters
    if (filters.category) {
      filtered = filtered.filter((product) => product.category === filters.category)
    }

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
      // Mock brand filtering - in real app, products would have brand field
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
        // Mock newest sorting
        filtered.reverse()
        break
      case "popular":
      default:
        filtered.sort((a, b) => b.reviewCount - a.reviewCount)
        break
    }

    return filtered
  }, [filters])

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage)
  const paginatedProducts = filteredProducts.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage)

  const handleFiltersChange = (newFilters: ProductFilters) => {
    setFilters(newFilters)
    setCurrentPage(1)
  }

  const handleClearFilters = () => {
    setFilters({})
    setCurrentPage(1)
  }

  const handleSortChange = (sortBy: ProductFilters["sortBy"]) => {
    setFilters({ ...filters, sortBy })
    setCurrentPage(1)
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
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h1 className="text-2xl md:text-3xl font-bold text-foreground">Каталог товаров</h1>
                <p className="text-muted-foreground">Найдено {filteredProducts.length} товаров</p>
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

                {/* View Mode Toggle */}
                <div className="flex items-center border rounded-lg p-1">
                  <Button
                    variant={viewMode === "grid" ? "default" : "ghost"}
                    size="sm"
                    onClick={() => setViewMode("grid")}
                  >
                    <Grid className="w-4 h-4" />
                  </Button>
                  <Button
                    variant={viewMode === "list" ? "default" : "ghost"}
                    size="sm"
                    onClick={() => setViewMode("list")}
                  >
                    <List className="w-4 h-4" />
                  </Button>
                </div>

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
                <p className="text-muted-foreground text-lg">Товары не найдены</p>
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
