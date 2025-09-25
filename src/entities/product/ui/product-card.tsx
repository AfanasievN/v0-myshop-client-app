"use client"

import { Card, CardContent } from "@/shared/ui/shadcn/card"
import { Button } from "@/shared/ui/shadcn/button"
import { Badge } from "@/shared/ui/shadcn/badge"
import { Star, Heart } from "lucide-react"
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
    <Card className="group cursor-pointer hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
      <CardContent className="p-0">
        <div className="relative aspect-square overflow-hidden rounded-t-lg">
          <img
            src={product.imageUrl || "/placeholder.svg"}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />

          {/* Discount Badge */}
          {discountPercentage > 0 && (
            <Badge className="absolute top-3 left-3 bg-brand-fuchsia text-basic-white text-badge">
              -{discountPercentage}%
            </Badge>
          )}

          {/* Wishlist Button */}
          <Button
            variant="ghost"
            size="icon"
            className="absolute top-3 right-3 bg-background/80 hover:bg-background opacity-0 group-hover:opacity-100 transition-opacity"
            onClick={(e) => {
              e.stopPropagation()
              onToggleWishlist?.(product.id)
            }}
          >
            <Heart className="w-4 h-4" />
          </Button>

          {/* Stock Status */}
          {!product.inStock && (
            <div className="absolute inset-0 bg-background/80 flex items-center justify-center">
              <Badge variant="secondary">Нет в наличии</Badge>
            </div>
          )}
        </div>

        <div className="p-4 space-y-3">
          {/* Product Name */}
          <h3 className="text-title font-semibold text-foreground line-clamp-2 leading-tight">{product.name}</h3>

          {/* Rating */}
          <div className="flex items-center gap-1">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-3 h-3 ${
                    i < Math.floor(product.rating)
                      ? "fill-additional-yellow text-additional-yellow"
                      : "text-muted-foreground"
                  }`}
                />
              ))}
            </div>
            <span className="text-caption text-muted-foreground">({product.reviewCount})</span>
          </div>

          {/* Seller */}
          <p className="text-caption text-muted-foreground">от {product.seller.name}</p>

          {/* Price */}
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-header-2 font-bold text-foreground">{product.price.toLocaleString()} лей</span>
              {product.originalPrice && (
                <span className="text-caption-crossed text-muted-foreground">
                  {product.originalPrice.toLocaleString()} лей
                </span>
              )}
            </div>
          </div>

          <AddToCartButton product={product} size="sm" />
        </div>
      </CardContent>
    </Card>
  )
}
