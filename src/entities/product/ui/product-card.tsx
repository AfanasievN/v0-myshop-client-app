"use client"

import type { MouseEvent, ReactNode } from "react"
import Link from "next/link"

import { Card, CardContent } from "@/shared/ui/shadcn/card"
import { Button } from "@/shared/ui/shadcn/button"
import { Badge } from "@/shared/ui/shadcn/badge"
import { Star, Heart, Scale, ShoppingCart } from "lucide-react"
import { AddToCartButton } from "@/features/add-to-cart/ui/add-to-cart-button"
import type { Product } from "@/shared/types/product"

interface ProductCardProps {
  product: Product
  onToggleWishlist?: (productId: string) => void
}

export function ProductCard({ product, onToggleWishlist }: ProductCardProps) {
  const discountPercentage = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0

  return (
    <Card className="group flex h-full flex-col overflow-hidden rounded-3xl border border-transparent bg-basic-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand-lime">
      <CardContent className="flex h-full flex-col p-0">
        <Link href={`/product/${product.id}`} className="relative block overflow-hidden">
          <div className="relative aspect-[4/5] overflow-hidden">
            <img
              src={product.imageUrl || "/placeholder.svg"}
              alt={product.name}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            />

            {discountPercentage > 0 && (
              <Badge className="absolute left-4 top-4 rounded-full bg-brand-fuchsia px-3 py-1 text-badge text-basic-white">
                -{discountPercentage}%
              </Badge>
            )}

            <div className="absolute right-4 top-4 flex flex-col gap-2 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              <IconActionButton
                onClick={() => {
                  onToggleWishlist?.(product.id)
                }}
                ariaLabel="Добавить в избранное"
              >
                <Heart className="h-4 w-4" />
              </IconActionButton>
              <IconActionButton ariaLabel="Добавить к сравнению">
                <Scale className="h-4 w-4" />
              </IconActionButton>
              <IconActionButton ariaLabel="Быстро добавить в корзину">
                <ShoppingCart className="h-4 w-4" />
              </IconActionButton>
            </div>

            {!product.inStock && (
              <div className="absolute inset-0 flex items-center justify-center bg-basic-white/80">
                <Badge variant="secondary">Нет в наличии</Badge>
              </div>
            )}
          </div>
        </Link>

        <div className="flex h-full flex-col gap-3 p-5">
          <div className="space-y-2">
            <Link href={`/product/${product.id}`} className="line-clamp-2 text-base font-semibold leading-tight text-brand-night transition-colors hover:text-brand-orange">
              {product.name}
            </Link>

            <div className="flex items-center gap-2 text-xs text-brand-night/60">
              <StarRating rating={product.rating} />
              <span>({product.reviewCount} отзывов)</span>
            </div>

            <p className="text-xs uppercase tracking-wide text-brand-night/50">от продавца {product.seller.name}</p>
          </div>

          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-2xl font-bold text-brand-night">{product.price.toLocaleString()} MDL</span>
              {product.originalPrice && (
                <span className="text-sm font-medium text-brand-night/40 line-through">
                  {product.originalPrice.toLocaleString()} MDL
                </span>
              )}
            </div>
            <p className="text-xs text-brand-night/60">
              от {(product.price / 12).toFixed(0)} MDL / мес.
            </p>
          </div>

          <AddToCartButton product={product} size="sm" />
        </div>
      </CardContent>
    </Card>
  )
}

function IconActionButton({ children, onClick, ariaLabel }: { children: ReactNode; onClick?: (event: MouseEvent<HTMLButtonElement>) => void; ariaLabel: string }) {
  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation()
    event.preventDefault()
    onClick?.(event)
  }

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      onClick={handleClick}
      className="h-9 w-9 rounded-full bg-basic-white/90 text-brand-night shadow-sm hover:bg-basic-white"
      aria-label={ariaLabel}
    >
      {children}
    </Button>
  )
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-1">
      {[...Array(5)].map((_, index) => (
        <Star
          key={index}
          className={`h-4 w-4 ${index < Math.round(rating) ? "fill-additional-yellow text-additional-yellow" : "text-brand-night/20"}`}
        />
      ))}
      <span className="text-sm font-medium text-brand-night">{rating.toFixed(1)}</span>
    </div>
  )
}
