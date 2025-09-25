"use client"

import type React from "react"

import { useState, useMemo, useEffect } from "react"
import { useSearchParams } from "next/navigation"
import { Header } from "@/widgets/header/header"
import { Footer } from "@/widgets/footer/footer"
import { ProductGrid } from "@/widgets/product-grid/ui/product-grid"
import { SearchFilters } from "@/features/search/ui/search-filters"
import { SortDropdown } from "@/features/search/ui/sort-dropdown"
import { Pagination } from "@/shared/ui/pagination"
import { Button } from "@/shared/ui/shadcn/button"
import { Sheet, SheetContent, SheetTrigger } from "@/shared/ui/shadcn/sheet"
import { Filter, Search } from "lucide-react"
import { Input } from "@/shared/ui/shadcn/input"
import { mockProducts } from "@/shared/data/mock-data"
import type { ProductFilters } from "@/shared/types/filters"

export default function SearchPage() {
  const searchParams = useSearchParams()
  const initialQuery = searchParams.get("q") || ""

  const [searchQuery, setSearchQuery] = useState(initialQuery)
  const [filters, setFilters] = useState<ProductFilters>({})
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 12

  useEffect(() => {
    setSearchQuery(initialQuery)
  }, [initialQuery])

  const filteredProducts = useMemo(() => {
    let filtered = [...mockProducts]

    // Apply search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim()
      filtered = filtered.filter(
        (product) =>
          product.name.toLowerCase().includes(query) ||
          product.description.toLowerCase().includes(query) ||
          product.category.toLowerCase().includes(query),
      )
    }

    // Apply filters (same logic as products page)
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
  }, [searchQuery, filters])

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

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    setCurrentPage(1)
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container mx-auto px-4 py-8">
        {/* Search Header */}
        <div className="mb-8">
          <form onSubmit={handleSearch} className="max-w-2xl mx-auto">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
              <Input
                type="search"
                placeholder="Поиск товаров..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 py-3 text-lg"
              />
              <Button type="submit" className="absolute right-2 top-1/2 transform -translate-y-1/2">
                Найти
              </Button>
            </div>
          </form>
        </div>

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
            {/* Results Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h1 className="text-2xl md:text-3xl font-bold text-foreground">
                  {searchQuery ? `Результаты поиска: "${searchQuery}"` : "Поиск товаров"}
                </h1>
                <p className="text-muted-foreground">
                  {searchQuery ? `Найдено ${filteredProducts.length} товаров` : "Введите запрос для поиска товаров"}
                </p>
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

            {/* Search Results */}
            {searchQuery && paginatedProducts.length > 0 ? (
              <ProductGrid
                products={paginatedProducts}
                onAddToCart={(productId) => console.log("Add to cart:", productId)}
                onToggleWishlist={(productId) => console.log("Toggle wishlist:", productId)}
              />
            ) : searchQuery && paginatedProducts.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-muted-foreground text-lg mb-4">По запросу "{searchQuery}" ничего не найдено</p>
                <Button variant="outline" onClick={handleClearFilters}>
                  Очистить фильтры
                </Button>
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-muted-foreground text-lg">Введите поисковый запрос выше</p>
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
