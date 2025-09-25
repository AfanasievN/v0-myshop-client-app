"use client"

import { useState, useMemo } from "react"
import { useParams } from "next/navigation"
import { PageLayout } from "@/widgets/layout/page-layout"
import { ProductGrid } from "@/widgets/product-grid/ui/product-grid"
import { SearchFilters } from "@/features/search/ui/search-filters"
import { SortDropdown } from "@/features/search/ui/sort-dropdown"
import { Pagination } from "@/shared/ui/pagination"
import { Button } from "@/shared/ui/shadcn/button"
import { Sheet, SheetContent, SheetTrigger } from "@/shared/ui/shadcn/sheet"
import { Filter } from "lucide-react"
import { mockProducts, mockCategories } from "@/entities/product/mock/products"
import type { ProductFilters } from "@/shared/types/filters"

export default function CategoryPage() {
  const params = useParams()
  const slugParam = params.slug
  const slugSegments = Array.isArray(slugParam) ? slugParam : slugParam ? [slugParam] : []
  const categorySlug = slugSegments[slugSegments.length - 1] ?? ""

  const category = mockCategories.find((c) => c.slug === categorySlug)
  const [filters, setFilters] = useState<ProductFilters>(
    categorySlug ? { category: categorySlug } : {},
  )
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

  const formatSegment = (segment: string) =>
    segment
      .split("-")
      .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
      .join(" ")

  const breadcrumbs = [
    { label: "Каталог", href: "/catalog" },
    ...slugSegments.map((segment, index) => {
      const href = `/catalog/${slugSegments.slice(0, index + 1).join("/")}`
      const label =
        index === slugSegments.length - 1
          ? category?.name ?? formatSegment(segment)
          : formatSegment(segment)

      return index === slugSegments.length - 1 ? { label } : { label, href }
    }),
  ]

  const pageTitle = category?.name ?? (categorySlug ? formatSegment(categorySlug) : "Категория")

  if (!categorySlug) {
    return (
      <PageLayout
        title="Каталог"
        breadcrumbs={[{ label: "Каталог", href: "/catalog" }, { label: "Категория" }]}
      >
        <div className="text-center">
          <h1 className="mb-4 text-2xl font-bold text-foreground">Категория не выбрана</h1>
          <p className="text-muted-foreground">Выберите категорию в каталоге, чтобы просмотреть товары.</p>
        </div>
      </PageLayout>
    )
  }

  return (
    <PageLayout title={pageTitle} breadcrumbs={breadcrumbs}>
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
              <h1 className="text-2xl font-bold text-foreground md:text-3xl">{pageTitle}</h1>
              <p className="text-muted-foreground">{filteredProducts.length} товаров в категории</p>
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

          {paginatedProducts.length > 0 ? (
            <ProductGrid
              products={paginatedProducts}
              onAddToCart={(productId) => console.log("Add to cart:", productId)}
              onToggleWishlist={(productId) => console.log("Toggle wishlist:", productId)}
            />
          ) : (
            <div className="py-12 text-center">
              <p className="text-lg text-muted-foreground">Товары в этой категории не найдены</p>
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
