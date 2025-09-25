export interface User {
  id: string
  email: string
  name: string
  avatar?: string
  role: "customer" | "merchant" | "admin"
  createdAt: Date
  updatedAt: Date
}

export interface AuthState {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
  error: string | null
}

export interface LoginCredentials {
  email: string
  password: string
}

export interface RegisterCredentials {
  email: string
  password: string
  name: string
  role?: "customer" | "merchant"
}
