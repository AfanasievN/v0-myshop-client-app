import { User, Heart, Menu } from "lucide-react"
import { Button } from "@/shared/ui/shadcn/button"
import { Logo } from "@/shared/ui/logo"
import { SearchBar } from "@/shared/ui/search-bar"
import { CartButton } from "@/features/cart/ui/cart-button"

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Logo />

          {/* Search Bar */}
          <SearchBar />

          {/* Actions */}
          <div className="flex items-center space-x-2">
            <Button variant="ghost" size="icon" className="relative hover:text-brand-fuchsia">
              <Heart className="w-5 h-5" />
            </Button>

            <CartButton />

            <Button variant="ghost" size="icon" className="hover:text-brand-lime">
              <User className="w-5 h-5" />
            </Button>

            <Button variant="ghost" size="icon" className="md:hidden">
              <Menu className="w-5 h-5" />
            </Button>
          </div>
        </div>

        {/* Navigation */}
        <nav className="hidden md:flex items-center space-x-6 py-2 text-main">
          <a href="/categories" className="text-muted-foreground hover:text-foreground transition-colors">
            Все категории
          </a>
          <a href="/electronics" className="text-muted-foreground hover:text-foreground transition-colors">
            Электроника
          </a>
          <a href="/fashion" className="text-muted-foreground hover:text-foreground transition-colors">
            Мода
          </a>
          <a href="/home" className="text-muted-foreground hover:text-foreground transition-colors">
            Дом и сад
          </a>
          <a href="/sports" className="text-muted-foreground hover:text-foreground transition-colors">
            Спорт
          </a>
          <a href="/deals" className="text-brand-orange hover:text-brand-orange/80 transition-colors font-medium">
            Акции
          </a>
        </nav>
      </div>
    </header>
  )
}
