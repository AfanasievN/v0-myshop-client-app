"use client"

import type React from "react"

import { useState, useMemo, useEffect } from "react"
import { useSearchParams } from "next/navigation"
import { Filter, Search as SearchIcon } from "lucide-react"

import { PageLayout } from "@/widgets/layout/page-layout"
import { ProductGrid } from "@/widgets/product-grid/ui/product-grid"
import { SearchFilters } from "@/features/search/ui/search-filters"
import { SortDropdown } from "@/features/search/ui/sort-dropdown"
import { Pagination } from "@/shared/ui/pagination"
import { Button } from "@/shared/ui/shadcn/button"
import { Sheet, SheetContent, SheetTrigger } from "@/shared/ui/shadcn/sheet"
import { Input } from "@/shared/ui/shadcn/input"
import { mockProducts } from "@/entities/product/mock/products"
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

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim()
      filtered = filtered.filter(
        (product) =>
          product.name.toLowerCase().includes(query) ||
          product.description.toLowerCase().includes(query) ||
          product.category.toLowerCase().includes(query),
      )
    }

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

  const breadcrumbs = [{ label: "Поиск" }]

  return (
    <PageLayout title="Поиск" breadcrumbs={breadcrumbs}>
      <div className="space-y-8">
        <form onSubmit={handleSearch} className="mx-auto max-w-2xl">
          <div className="relative">
            <SearchIcon className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Поиск товаров..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="py-3 pl-10 pr-4 text-lg"
            />
            <Button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2">
              Найти
            </Button>
          </div>
        </form>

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
                <h1 className="text-2xl font-bold text-foreground md:text-3xl">
                  {searchQuery ? `Результаты поиска: "${searchQuery}"` : "Поиск товаров"}
                </h1>
                <p className="text-muted-foreground">
                  {searchQuery ? `Найдено ${filteredProducts.length} товаров` : "Введите запрос для поиска товаров"}
                </p>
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

                <SortDropdown sortBy={filters.sortBy} onSortChange={handleSortChange} />
              </div>
            </div>

            {searchQuery && paginatedProducts.length > 0 ? (
              <ProductGrid
                products={paginatedProducts}
                onAddToCart={(productId) => console.log("Add to cart:", productId)}
                onToggleWishlist={(productId) => console.log("Toggle wishlist:", productId)}
              />
            ) : searchQuery && paginatedProducts.length === 0 ? (
              <div className="py-12 text-center">
                <p className="mb-4 text-lg text-muted-foreground">По запросу &laquo;{searchQuery}&raquo; ничего не найдено</p>
                <Button variant="outline" onClick={handleClearFilters}>
                  Очистить фильтры
                </Button>
              </div>
            ) : (
              <div className="py-12 text-center text-muted-foreground">
                Введите поисковый запрос или выберите фильтры, чтобы увидеть результаты.
              </div>
            )}

            {totalPages > 1 && (
              <div className="flex justify-center pt-8">
                <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />
              </div>
            )}
          </div>
        </div>
      </div>
    </PageLayout>
  )
}
