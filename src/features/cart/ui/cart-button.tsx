"use client"

import { Button } from "@/shared/ui/shadcn/button"
import { Badge } from "@/shared/ui/shadcn/badge"
import { ShoppingCart } from "lucide-react"
import { CartSidebar } from "@/widgets/cart-sidebar/ui/cart-sidebar"
import { useCart } from "@/shared/hooks/useCart"

export function CartButton() {
  const totalItems = useCart((state) => state.totalItems)

  return (
    <CartSidebar>
      <Button variant="ghost" size="icon" className="relative hover:text-brand-lime">
        <ShoppingCart className="w-5 h-5" />
        {totalItems > 0 && (
          <Badge className="absolute -top-1 -right-1 w-5 h-5 flex items-center justify-center p-0 text-badge bg-brand-fuchsia text-basic-white">
            {totalItems > 99 ? "99+" : totalItems}
          </Badge>
        )}
      </Button>
    </CartSidebar>
  )
}
