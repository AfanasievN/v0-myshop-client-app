"use client"

import { Menu, Search as SearchIcon, User, Heart, ShoppingCart, ArrowLeft } from "lucide-react"
import { Button } from "@/shared/ui/shadcn/button"
import { useCart } from "@/shared/hooks/useCart"
import { useAuth } from "@/shared/hooks/useAuth"

interface MobileHeaderProps {
  title?: string
  showBack?: boolean
  onBack?: () => void
}

export function MobileHeader({ title, showBack = false, onBack }: MobileHeaderProps) {
  const totalItems = useCart((state) => state.totalItems)
  const isAuthenticated = useAuth((state) => state.isAuthenticated)

  return (
    <header className="lg:hidden border-b border-border bg-primary text-primary-foreground">
      <div className="flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-2">
          {showBack ? (
            <Button variant="ghost" size="icon" onClick={onBack} className="text-primary-foreground">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          ) : (
            <Button variant="ghost" size="icon" className="text-primary-foreground">
              <Menu className="h-5 w-5" />
            </Button>
          )}

          {title ? <h1 className="text-lg font-semibold">{title}</h1> : null}
        </div>

        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="text-primary-foreground">
            <SearchIcon className="h-5 w-5" />
          </Button>
          <Button variant="ghost" size="icon" className="text-primary-foreground">
            <Heart className="h-5 w-5" />
          </Button>
          <Button variant="ghost" size="icon" className="text-primary-foreground relative">
            <ShoppingCart className="h-5 w-5" />
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-secondary text-[11px] font-medium text-secondary-foreground">
                {totalItems > 99 ? "99+" : totalItems}
              </span>
            )}
          </Button>
          <Button variant="ghost" size="icon" className="text-primary-foreground">
            <User className="h-5 w-5" />
            {isAuthenticated && <span className="sr-only">Аккаунт</span>}
          </Button>
        </div>
      </div>
    </header>
  )
}
