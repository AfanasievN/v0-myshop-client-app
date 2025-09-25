export interface Product {
  id: string
  name: string
  description: string
  price: number
  originalPrice?: number
  discount?: number
  rating: number
  reviewCount: number
  imageUrl: string
  category: string
  inStock: boolean
  seller: {
    id: string
    name: string
    rating: number
  }
}

export interface Category {
  id: string
  name: string
  slug: string
  imageUrl: string
  productCount: number
}
