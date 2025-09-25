import { create } from "zustand"
import { persist } from "zustand/middleware"
import type { CartItem, Cart } from "@/shared/types/cart"
import type { Product } from "@/shared/types/product"

export interface CartStore extends Cart {
  addItem: (product: Product, quantity?: number) => void
  removeItem: (productId: string) => void
  updateQuantity: (productId: string, quantity: number) => void
  clearCart: () => void
  isItemInCart: (productId: string) => boolean
  getItemQuantity: (productId: string) => number
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      totalItems: 0,
      totalPrice: 0,
      totalDiscount: 0,

      addItem: (product: Product, quantity = 1) => {
        const { items } = get()
        const existingItem = items.find((item) => item.productId === product.id)

        if (existingItem) {
          get().updateQuantity(product.id, existingItem.quantity + quantity)
        } else {
          const newItem: CartItem = {
            id: `${product.id}-${Date.now()}`,
            productId: product.id,
            name: product.name,
            price: product.price,
            originalPrice: product.originalPrice,
            imageUrl: product.imageUrl,
            quantity,
            seller: product.seller,
            inStock: product.inStock,
          }

          const newItems = [...items, newItem]
          const totals = calculateTotals(newItems)

          set({
            items: newItems,
            ...totals,
          })
        }
      },

      removeItem: (productId: string) => {
        const { items } = get()
        const newItems = items.filter((item) => item.productId !== productId)
        const totals = calculateTotals(newItems)

        set({
          items: newItems,
          ...totals,
        })
      },

      updateQuantity: (productId: string, quantity: number) => {
        if (quantity <= 0) {
          get().removeItem(productId)
          return
        }

        const { items } = get()
        const newItems = items.map((item) => (item.productId === productId ? { ...item, quantity } : item))
        const totals = calculateTotals(newItems)

        set({
          items: newItems,
          ...totals,
        })
      },

      clearCart: () => {
        set({
          items: [],
          totalItems: 0,
          totalPrice: 0,
          totalDiscount: 0,
        })
      },

      isItemInCart: (productId: string) => {
        const { items } = get()
        return items.some((item) => item.productId === productId)
      },

      getItemQuantity: (productId: string) => {
        const { items } = get()
        const item = items.find((item) => item.productId === productId)
        return item?.quantity || 0
      },
    }),
    {
      name: "myshop-cart",
    },
  ),
)

export type { CartStore }

function calculateTotals(items: CartItem[]) {
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0)
  const totalPrice = items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const totalDiscount = items.reduce((sum, item) => {
    if (item.originalPrice) {
      return sum + (item.originalPrice - item.price) * item.quantity
    }
    return sum
  }, 0)

  return { totalItems, totalPrice, totalDiscount }
}
