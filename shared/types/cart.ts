export interface CartItem {
  id: string
  productId: string
  name: string
  price: number
  originalPrice?: number
  imageUrl: string
  quantity: number
  seller: {
    id: string
    name: string
  }
  inStock: boolean
}

export interface Cart {
  items: CartItem[]
  totalItems: number
  totalPrice: number
  totalDiscount: number
}

export interface ShippingAddress {
  firstName: string
  lastName: string
  email: string
  phone: string
  address: string
  city: string
  postalCode: string
  country: string
}

export interface PaymentMethod {
  type: "card" | "cash" | "bank_transfer"
  cardNumber?: string
  expiryDate?: string
  cvv?: string
}

export interface Order {
  id: string
  items: CartItem[]
  shippingAddress: ShippingAddress
  paymentMethod: PaymentMethod
  subtotal: number
  shipping: number
  tax: number
  total: number
  status: "pending" | "confirmed" | "shipped" | "delivered" | "cancelled"
  createdAt: Date
}
