export interface Order {
  id: string
  customerId: string
  customerName: string
  customerEmail: string
  items: OrderItem[]
  status: "pending" | "confirmed" | "shipped" | "delivered" | "cancelled"
  totalAmount: number
  shippingAddress: {
    street: string
    city: string
    postalCode: string
    country: string
  }
  createdAt: Date
  updatedAt: Date
  sellerId: string
}

export interface OrderItem {
  id: string
  productId: string
  productName: string
  productImage: string
  quantity: number
  price: number
  sellerId: string
}

export interface MerchantStats {
  totalRevenue: number
  totalOrders: number
  totalProducts: number
  averageRating: number
  pendingOrders: number
  monthlyRevenue: number[]
  topProducts: {
    id: string
    name: string
    sales: number
    revenue: number
  }[]
}
