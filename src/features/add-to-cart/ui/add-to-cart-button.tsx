"use client"

import { Button } from "@/shared/ui/shadcn/button"
import { ShoppingCart, Plus, Minus } from "lucide-react"
import { useCartStore } from "@/shared/stores/cart-store"
import type { Product } from "@/shared/types/product"

interface AddToCartButtonProps {
  product: Product
  variant?: "default" | "outline" | "ghost"
  size?: "sm" | "default" | "lg"
  showQuantity?: boolean
}

export function AddToCartButton({
  product,
  variant = "default",
  size = "default",
  showQuantity = false,
}: AddToCartButtonProps) {
  const { addItem, updateQuantity, getItemQuantity, isItemInCart } = useCartStore()
  const quantity = getItemQuantity(product.id)
  const inCart = isItemInCart(product.id)

  const handleAddToCart = () => {
    addItem(product, 1)
  }

  const handleIncrement = () => {
    updateQuantity(product.id, quantity + 1)
  }

  const handleDecrement = () => {
    if (quantity > 1) {
      updateQuantity(product.id, quantity - 1)
    } else {
      updateQuantity(product.id, 0) // This will remove the item
    }
  }

  if (!product.inStock) {
    return (
      <Button variant="outline" size={size} disabled className="text-button bg-transparent">
        Нет в наличии
      </Button>
    )
  }

  if (showQuantity && inCart) {
    return (
      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={handleDecrement}
          className="hover:border-brand-fuchsia hover:text-brand-fuchsia bg-transparent"
        >
          <Minus className="w-3 h-3" />
        </Button>
        <span className="min-w-[2rem] text-center text-main font-medium">{quantity}</span>
        <Button
          variant="outline"
          size="sm"
          onClick={handleIncrement}
          className="hover:border-brand-lime hover:text-brand-lime bg-transparent"
        >
          <Plus className="w-3 h-3" />
        </Button>
      </div>
    )
  }

  return (
    <Button
      variant={variant}
      size={size}
      onClick={handleAddToCart}
      className={
        variant === "default" ? "bg-brand-lime text-brand-night hover:bg-brand-lime-dark text-button" : "text-button"
      }
    >
      <ShoppingCart className="w-4 h-4 mr-2" />
      {inCart ? `В корзине (${quantity})` : "В корзину"}
    </Button>
  )
}
