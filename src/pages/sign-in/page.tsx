"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { LoginForm } from "@/features/auth/ui/login-form"
import { useAuth } from "@/shared/hooks/useAuth"

export default function SignInPage() {
  const router = useRouter()
  const { isAuthenticated } = useAuth()

  useEffect(() => {
    if (isAuthenticated) {
      router.push("/")
    }
  }, [isAuthenticated, router])

  const handleSuccess = () => {
    router.push("/")
  }

  if (isAuthenticated) {
    return null
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-blocks/20 px-4">
      <LoginForm onSuccess={handleSuccess} />
    </div>
  )
}
