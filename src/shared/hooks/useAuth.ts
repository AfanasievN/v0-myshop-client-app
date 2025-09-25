import type { AuthStore } from "@/shared/stores/auth-store"
import { useAuthStore } from "@/shared/stores/auth-store"

type Selector<T> = (state: AuthStore) => T

export function useAuth(): AuthStore
export function useAuth<T>(selector: Selector<T>): T
export function useAuth<T>(selector?: Selector<T>) {
  return selector ? useAuthStore(selector) : useAuthStore((state) => state)
}
