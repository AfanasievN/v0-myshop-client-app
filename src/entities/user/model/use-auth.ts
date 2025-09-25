import type { AuthStore } from "./auth-store"
import { useAuthStore } from "./auth-store"

type Selector<T> = (state: AuthStore) => T

export function useAuth(): AuthStore
export function useAuth<T>(selector: Selector<T>): T
export function useAuth<T>(selector?: Selector<T>) {
  return selector ? useAuthStore(selector) : useAuthStore((state) => state)
}
