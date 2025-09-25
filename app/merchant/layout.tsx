"use client"

import type React from "react"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuthStore } from "@/shared/stores/auth-store"
import { MerchantHeader } from "@/widgets/merchant-header/ui/merchant-header"

export default function MerchantLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const router = useRouter()
  const { user, isAuthenticated } = useAuthStore()

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/sign-in")
      return
    }

    if (user?.role !== "merchant" && user?.role !== "admin") {
      router.push("/")
      return
    }
  }, [isAuthenticated, user, router])

  if (!isAuthenticated || (user?.role !== "merchant" && user?.role !== "admin")) {
    return null
  }

  return (
    <div className="min-h-screen bg-gray-blocks/20">
      <MerchantHeader />
      <div className="lg:pl-72">
        <main className="py-6">
          <div className="px-4 sm:px-6 lg:px-8">{children}</div>
        </main>
      </div>
    </div>
  )
}
