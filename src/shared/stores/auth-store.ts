import { create } from "zustand"
import { persist } from "zustand/middleware"
import type { User, AuthState, LoginCredentials, RegisterCredentials } from "@/shared/types/user"

export interface AuthStore extends AuthState {
  login: (credentials: LoginCredentials) => Promise<void>
  register: (credentials: RegisterCredentials) => Promise<void>
  logout: () => void
  clearError: () => void
  updateUser: (user: Partial<User>) => void
}

// Mock authentication - in real app this would call actual API
const mockAuth = {
  async login(credentials: LoginCredentials): Promise<User> {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    if (credentials.email === "admin@myshop.md" && credentials.password === "admin") {
      return {
        id: "1",
        email: credentials.email,
        name: "Admin User",
        role: "admin",
        createdAt: new Date(),
        updatedAt: new Date(),
      }
    }

    if (credentials.email === "merchant@myshop.md" && credentials.password === "merchant") {
      return {
        id: "2",
        email: credentials.email,
        name: "Merchant User",
        role: "merchant",
        createdAt: new Date(),
        updatedAt: new Date(),
      }
    }

    if (credentials.password === "password") {
      return {
        id: "3",
        email: credentials.email,
        name: credentials.email.split("@")[0],
        role: "customer",
        createdAt: new Date(),
        updatedAt: new Date(),
      }
    }

    throw new Error("Неверный email или пароль")
  },

  async register(credentials: RegisterCredentials): Promise<User> {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    return {
      id: Date.now().toString(),
      email: credentials.email,
      name: credentials.name,
      role: credentials.role || "customer",
      createdAt: new Date(),
      updatedAt: new Date(),
    }
  },
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      isLoading: false,
      error: null,

      login: async (credentials: LoginCredentials) => {
        set({ isLoading: true, error: null })

        try {
          const user = await mockAuth.login(credentials)
          set({
            user,
            isAuthenticated: true,
            isLoading: false,
            error: null,
          })
        } catch (error) {
          set({
            error: error instanceof Error ? error.message : "Ошибка входа",
            isLoading: false,
          })
        }
      },

      register: async (credentials: RegisterCredentials) => {
        set({ isLoading: true, error: null })

        try {
          const user = await mockAuth.register(credentials)
          set({
            user,
            isAuthenticated: true,
            isLoading: false,
            error: null,
          })
        } catch (error) {
          set({
            error: error instanceof Error ? error.message : "Ошибка регистрации",
            isLoading: false,
          })
        }
      },

      logout: () => {
        set({
          user: null,
          isAuthenticated: false,
          error: null,
        })
      },

      clearError: () => {
        set({ error: null })
      },

      updateUser: (userData: Partial<User>) => {
        const { user } = get()
        if (user) {
          set({
            user: { ...user, ...userData, updatedAt: new Date() },
          })
        }
      },
    }),
    {
      name: "myshop-auth",
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
      }),
    },
  ),
)

export type { AuthStore }
