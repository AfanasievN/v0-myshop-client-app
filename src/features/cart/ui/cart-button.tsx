"use client"

import { type ComponentProps } from "react"

import { ShoppingCart } from "lucide-react"

import { cn } from "@/shared/lib/utils"
import { Button } from "@/shared/ui/shadcn/button"
import { Badge } from "@/shared/ui/shadcn/badge"
import { CartSidebar } from "@/widgets/cart-sidebar/ui/cart-sidebar"
import { useCart } from "@/entities/cart"

interface CartButtonProps {
  className?: string
  iconClassName?: string
  variant?: ComponentProps<typeof Button>["variant"]
  size?: ComponentProps<typeof Button>["size"]
}

export function CartButton({ className, iconClassName, variant = "ghost", size = "icon" }: CartButtonProps) {
  const totalItems = useCart((state) => state.totalItems)

  return (
    <CartSidebar>
      <Button
        variant={variant}
        size={size}
        className={cn("relative hover:text-brand-lime", className)}
      >
        <ShoppingCart className={cn("h-5 w-5", iconClassName)} />
        {totalItems > 0 && (
          <Badge className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center bg-brand-fuchsia p-0 text-badge text-basic-white">
            {totalItems > 99 ? "99+" : totalItems}
          </Badge>
        )}
      </Button>
    </CartSidebar>
  )
}
