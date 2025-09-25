"use client"

import Link from "next/link"
import { Home, Grid3X3, Store, BadgePercent, User, ShoppingCart } from "lucide-react"
import { Button } from "@/shared/ui/shadcn/button"
import { useCart } from "@/entities/cart"

const NAV_ITEMS = [
  { icon: Home, label: "Главная", href: "/" },
  { icon: Grid3X3, label: "Каталог", href: "/catalog" },
  { icon: Store, label: "Магазины", href: "/stores" },
  { icon: BadgePercent, label: "Акции", href: "/promotions" },
  { icon: User, label: "Профиль", href: "/profile" },
  { icon: ShoppingCart, label: "Корзина", href: "/cart", withBadge: true },
] as const

export function MobileNavigation() {
  const totalItems = useCart((state) => state.totalItems)

  return (
    <nav className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-background/95 backdrop-blur lg:hidden">
      <div className="flex items-center justify-around px-2 py-2">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon
          const badge = item.withBadge ? totalItems : 0

          return (
            <Button
              key={item.href}
              variant="ghost"
              size="sm"
              className="relative flex h-auto flex-col items-center gap-1 px-2 py-1 text-xs"
              asChild
            >
              <Link href={item.href}>
                <Icon className="h-5 w-5" />
                <span>{item.label}</span>
                {badge > 0 && (
                  <span className="absolute -top-1 -right-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-primary px-1 text-[10px] font-medium text-primary-foreground">
                    {badge > 99 ? "99+" : badge}
                  </span>
                )}
              </Link>
            </Button>
          )
        })}
      </div>
    </nav>
  )
}
