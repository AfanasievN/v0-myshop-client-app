"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { RegisterForm } from "@/features/auth/ui/register-form"
import { useAuth } from "@/shared/hooks/useAuth"

export default function SignUpPage() {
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
      <RegisterForm onSuccess={handleSuccess} />
    </div>
  )
}
