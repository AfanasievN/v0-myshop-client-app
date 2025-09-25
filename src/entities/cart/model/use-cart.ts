import type { CartStore } from "./cart-store"
import { useCartStore } from "./cart-store"

type Selector<T> = (state: CartStore) => T

export function useCart(): CartStore
export function useCart<T>(selector: Selector<T>): T
export function useCart<T>(selector?: Selector<T>) {
  const storeSelector = selector ?? (((state) => state) as Selector<T>)
  return useCartStore(storeSelector)
}
