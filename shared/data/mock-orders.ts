import type { Order, MerchantStats } from "@/shared/types/order"

export const mockOrders: Order[] = [
  {
    id: "ORD-001",
    customerId: "customer1",
    customerName: "Иван Петров",
    customerEmail: "ivan@example.com",
    items: [
      {
        id: "item1",
        productId: "1",
        productName: "iPhone 15 Pro Max 256GB Titanium Blue",
        productImage: "/iphone-15-pro-max.jpg",
        quantity: 1,
        price: 28999,
        sellerId: "seller1",
      },
    ],
    status: "delivered",
    totalAmount: 28999,
    shippingAddress: {
      street: "ул. Штефан чел Маре 123",
      city: "Кишинев",
      postalCode: "MD-2001",
      country: "Молдова",
    },
    createdAt: new Date("2025-01-15"),
    updatedAt: new Date("2025-01-20"),
    sellerId: "seller1",
  },
  {
    id: "ORD-002",
    customerId: "customer2",
    customerName: "Мария Иванова",
    customerEmail: "maria@example.com",
    items: [
      {
        id: "item2",
        productId: "3",
        productName: 'MacBook Air M3 13" 256GB Space Gray',
        productImage: "/macbook-air-m3.jpg",
        quantity: 1,
        price: 32999,
        sellerId: "seller1",
      },
    ],
    status: "shipped",
    totalAmount: 32999,
    shippingAddress: {
      street: "ул. Пушкина 45",
      city: "Бельцы",
      postalCode: "MD-3100",
      country: "Молдова",
    },
    createdAt: new Date("2025-01-18"),
    updatedAt: new Date("2025-01-19"),
    sellerId: "seller1",
  },
  {
    id: "ORD-003",
    customerId: "customer3",
    customerName: "Андрей Сидоров",
    customerEmail: "andrey@example.com",
    items: [
      {
        id: "item3",
        productId: "1",
        productName: "iPhone 15 Pro Max 256GB Titanium Blue",
        productImage: "/iphone-15-pro-max.jpg",
        quantity: 2,
        price: 28999,
        sellerId: "seller1",
      },
    ],
    status: "pending",
    totalAmount: 57998,
    shippingAddress: {
      street: "ул. Независимости 78",
      city: "Кишинев",
      postalCode: "MD-2005",
      country: "Молдова",
    },
    createdAt: new Date("2025-01-22"),
    updatedAt: new Date("2025-01-22"),
    sellerId: "seller1",
  },
]

export const mockMerchantStats: MerchantStats = {
  totalRevenue: 119996,
  totalOrders: 3,
  totalProducts: 3,
  averageRating: 4.9,
  pendingOrders: 1,
  monthlyRevenue: [45000, 52000, 48000, 61000, 58000, 67000, 72000, 69000, 75000, 82000, 89000, 119996],
  topProducts: [
    {
      id: "1",
      name: "iPhone 15 Pro Max 256GB Titanium Blue",
      sales: 3,
      revenue: 86997,
    },
    {
      id: "3",
      name: 'MacBook Air M3 13" 256GB Space Gray',
      sales: 1,
      revenue: 32999,
    },
  ],
}
