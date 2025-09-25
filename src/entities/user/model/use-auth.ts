import type { AuthStore } from "./auth-store"
import { useAuthStore } from "./auth-store"

type Selector<T> = (state: AuthStore) => T

export function useAuth(): AuthStore
export function useAuth<T>(selector: Selector<T>): T
export function useAuth<T>(selector?: Selector<T>) {
  const storeSelector = selector ?? (((state) => state) as Selector<T>)
  return useAuthStore(storeSelector)
}
