import type { CartStore } from "@/shared/stores/cart-store"
import { useCartStore } from "@/shared/stores/cart-store"

type Selector<T> = (state: CartStore) => T

export function useCart(): CartStore
export function useCart<T>(selector: Selector<T>): T
export function useCart<T>(selector?: Selector<T>) {
  return selector ? useCartStore(selector) : useCartStore((state) => state)
}
