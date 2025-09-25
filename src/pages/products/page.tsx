"use client"

import { useState, useMemo } from "react"
import { PageLayout } from "@/widgets/layout/page-layout"
import { ProductGrid } from "@/widgets/product-grid/ui/product-grid"
import { SearchFilters } from "@/features/search/ui/search-filters"
import { SortDropdown } from "@/features/search/ui/sort-dropdown"
import { Pagination } from "@/shared/ui/pagination"
import { Button } from "@/shared/ui/shadcn/button"
import { Sheet, SheetContent, SheetTrigger } from "@/shared/ui/shadcn/sheet"
import { Filter, Grid, List } from "lucide-react"
import { mockProducts } from "@/entities/product/mock/products"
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
    <PageLayout
      title="Каталог"
      breadcrumbs={[{ label: "Каталог товаров" }]}
    >
      <div className="flex flex-col gap-8 lg:flex-row">
        <aside className="hidden w-80 flex-shrink-0 lg:block">
          <SearchFilters
            filters={filters}
            onFiltersChange={handleFiltersChange}
            onClearFilters={handleClearFilters}
          />
        </aside>

        <div className="flex-1 space-y-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-2xl font-bold text-foreground md:text-3xl">Каталог товаров</h1>
              <p className="text-muted-foreground">Найдено {filteredProducts.length} товаров</p>
            </div>

            <div className="flex items-center gap-4">
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="outline" size="sm" className="bg-transparent lg:hidden">
                    <Filter className="mr-2 h-4 w-4" />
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

              <div className="flex items-center rounded-lg border p-1">
                <Button
                  variant={viewMode === "grid" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setViewMode("grid")}
                >
                  <Grid className="h-4 w-4" />
                </Button>
                <Button
                  variant={viewMode === "list" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setViewMode("list")}
                >
                  <List className="h-4 w-4" />
                </Button>
              </div>

              <SortDropdown sortBy={filters.sortBy} onSortChange={handleSortChange} />
            </div>
          </div>

          {paginatedProducts.length > 0 ? (
            <ProductGrid
              products={paginatedProducts}
              onAddToCart={(productId) => console.log("Add to cart:", productId)}
              onToggleWishlist={(productId) => console.log("Toggle wishlist:", productId)}
            />
          ) : (
            <div className="py-12 text-center">
              <p className="text-lg text-muted-foreground">Товары не найдены</p>
              <Button variant="outline" onClick={handleClearFilters} className="mt-4 bg-transparent">
                Очистить фильтры
              </Button>
            </div>
          )}

          {totalPages > 1 && (
            <div className="flex justify-center pt-8">
              <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />
            </div>
          )}
        </div>
      </div>
    </PageLayout>
  )
}
