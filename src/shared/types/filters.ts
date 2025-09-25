export interface PriceRange {
  min: number
  max: number
}

export interface ProductFilters {
  category?: string
  priceRange?: PriceRange
  rating?: number
  inStock?: boolean
  brands?: string[]
  sortBy?: "price-asc" | "price-desc" | "rating" | "newest" | "popular"
}

export interface SearchParams {
  query?: string
  filters?: ProductFilters
  page?: number
  limit?: number
}
