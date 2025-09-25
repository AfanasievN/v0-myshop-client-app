"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/shadcn/card"
import { Button } from "@/shared/ui/shadcn/button"
import { Checkbox } from "@/shared/ui/shadcn/checkbox"
import { Slider } from "@/shared/ui/shadcn/slider"
import { Badge } from "@/shared/ui/shadcn/badge"
import { Star, X } from "lucide-react"
import type { ProductFilters } from "@/shared/types/filters"

interface SearchFiltersProps {
  filters: ProductFilters
  onFiltersChange: (filters: ProductFilters) => void
  onClearFilters: () => void
}

export function SearchFilters({ filters, onFiltersChange, onClearFilters }: SearchFiltersProps) {
  const [priceRange, setPriceRange] = useState<[number, number]>([
    filters.priceRange?.min || 0,
    filters.priceRange?.max || 50000,
  ])

  const categories = [
    { id: "electronics", name: "Электроника", count: 1542 },
    { id: "clothing", name: "Одежда", count: 893 },
    { id: "home-garden", name: "Дом и сад", count: 675 },
    { id: "sports", name: "Спорт", count: 432 },
    { id: "beauty", name: "Красота", count: 389 },
    { id: "automotive", name: "Автотовары", count: 215 },
  ]

  const brands = [
    { id: "apple", name: "Apple", count: 156 },
    { id: "samsung", name: "Samsung", count: 134 },
    { id: "nike", name: "Nike", count: 89 },
    { id: "adidas", name: "Adidas", count: 76 },
    { id: "sony", name: "Sony", count: 67 },
  ]

  const handleCategoryChange = (categoryId: string, checked: boolean) => {
    onFiltersChange({
      ...filters,
      category: checked ? categoryId : undefined,
    })
  }

  const handleBrandChange = (brandId: string, checked: boolean) => {
    const currentBrands = filters.brands || []
    const newBrands = checked ? [...currentBrands, brandId] : currentBrands.filter((b) => b !== brandId)

    onFiltersChange({
      ...filters,
      brands: newBrands.length > 0 ? newBrands : undefined,
    })
  }

  const handlePriceRangeChange = (value: [number, number]) => {
    setPriceRange(value)
    onFiltersChange({
      ...filters,
      priceRange: { min: value[0], max: value[1] },
    })
  }

  const handleRatingChange = (rating: number) => {
    onFiltersChange({
      ...filters,
      rating: filters.rating === rating ? undefined : rating,
    })
  }

  const handleInStockChange = (checked: boolean) => {
    onFiltersChange({
      ...filters,
      inStock: checked ? true : undefined,
    })
  }

  const activeFiltersCount = Object.values(filters).filter(Boolean).length

  return (
    <div className="space-y-6">
      {/* Active Filters */}
      {activeFiltersCount > 0 && (
        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm">Активные фильтры</CardTitle>
              <Button variant="ghost" size="sm" onClick={onClearFilters}>
                Очистить все
              </Button>
            </div>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="flex flex-wrap gap-2">
              {filters.category && (
                <Badge variant="secondary" className="gap-1">
                  {categories.find((c) => c.id === filters.category)?.name}
                  <X
                    className="w-3 h-3 cursor-pointer"
                    onClick={() => handleCategoryChange(filters.category!, false)}
                  />
                </Badge>
              )}
              {filters.brands?.map((brand) => (
                <Badge key={brand} variant="secondary" className="gap-1">
                  {brands.find((b) => b.id === brand)?.name}
                  <X className="w-3 h-3 cursor-pointer" onClick={() => handleBrandChange(brand, false)} />
                </Badge>
              ))}
              {filters.rating && (
                <Badge variant="secondary" className="gap-1">
                  {filters.rating}+ звезд
                  <X className="w-3 h-3 cursor-pointer" onClick={() => handleRatingChange(filters.rating!)} />
                </Badge>
              )}
              {filters.inStock && (
                <Badge variant="secondary" className="gap-1">
                  В наличии
                  <X className="w-3 h-3 cursor-pointer" onClick={() => handleInStockChange(false)} />
                </Badge>
              )}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Categories */}
      <Card>
        <CardHeader>
          <CardTitle className="text-sm">Категории</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {categories.map((category) => (
            <div key={category.id} className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id={category.id}
                  checked={filters.category === category.id}
                  onCheckedChange={(checked) => handleCategoryChange(category.id, checked as boolean)}
                />
                <label htmlFor={category.id} className="text-sm cursor-pointer">
                  {category.name}
                </label>
              </div>
              <span className="text-xs text-muted-foreground">{category.count}</span>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Price Range */}
      <Card>
        <CardHeader>
          <CardTitle className="text-sm">Цена</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Slider
            value={priceRange}
            onValueChange={handlePriceRangeChange}
            max={50000}
            min={0}
            step={100}
            className="w-full"
          />
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <span>{priceRange[0].toLocaleString()} лей</span>
            <span>{priceRange[1].toLocaleString()} лей</span>
          </div>
        </CardContent>
      </Card>

      {/* Brands */}
      <Card>
        <CardHeader>
          <CardTitle className="text-sm">Бренды</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {brands.map((brand) => (
            <div key={brand.id} className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id={brand.id}
                  checked={filters.brands?.includes(brand.id) || false}
                  onCheckedChange={(checked) => handleBrandChange(brand.id, checked as boolean)}
                />
                <label htmlFor={brand.id} className="text-sm cursor-pointer">
                  {brand.name}
                </label>
              </div>
              <span className="text-xs text-muted-foreground">{brand.count}</span>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Rating */}
      <Card>
        <CardHeader>
          <CardTitle className="text-sm">Рейтинг</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {[5, 4, 3, 2, 1].map((rating) => (
            <div key={rating} className="flex items-center space-x-2">
              <Checkbox
                id={`rating-${rating}`}
                checked={filters.rating === rating}
                onCheckedChange={() => handleRatingChange(rating)}
              />
              <label htmlFor={`rating-${rating}`} className="flex items-center space-x-1 cursor-pointer">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-3 h-3 ${i < rating ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground"}`}
                    />
                  ))}
                </div>
                <span className="text-sm">и выше</span>
              </label>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Availability */}
      <Card>
        <CardHeader>
          <CardTitle className="text-sm">Наличие</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center space-x-2">
            <Checkbox id="in-stock" checked={filters.inStock || false} onCheckedChange={handleInStockChange} />
            <label htmlFor="in-stock" className="text-sm cursor-pointer">
              Только в наличии
            </label>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
