"use client"

import Link from "next/link"
import { Menu, Heart, Scale, User } from "lucide-react"

import { useCart } from "@/entities/cart"
import { Button } from "@/shared/ui/shadcn/button"
import { Logo } from "@/shared/ui/logo"
import { SearchBar } from "@/shared/ui/search-bar"
import { CartButton } from "@/features/cart/ui/cart-button"

export function Header() {
  return (
    <header className="sticky top-0 z-40 hidden w-full flex-col bg-brand-lime text-brand-night shadow-md lg:flex">
      <div className="container mx-auto flex flex-col gap-6 px-4 py-5">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-col gap-4 text-brand-night">
            <div className="flex items-center gap-4">
              <Logo variant="light" className="text-[26px]" />

              <Button
                asChild
                className="hidden h-12 min-w-[160px] items-center gap-3 rounded-full bg-brand-orange px-7 text-button font-semibold text-basic-white shadow-sm transition-colors hover:bg-brand-orange/90 md:inline-flex"
              >
                <Link href="/catalog">
                  <Menu className="h-5 w-5" />
                  Каталог
                </Link>
              </Button>
            </div>

            <span className="pl-1 text-xs uppercase tracking-[0.28em] text-brand-night/70">
              онлайн магазин
            </span>
          </div>

          <SearchBar
            placeholder="Ищу где купить..."
            className="w-full lg:max-w-3xl"
            inputClassName="h-12 rounded-full border-transparent bg-basic-white text-brand-night shadow-sm"
            buttonClassName="bg-brand-orange px-7 text-basic-white hover:bg-brand-orange/90"
          />

          <div className="flex flex-1 flex-wrap items-center justify-end gap-6 text-sm">
            <HeaderCartAction />
            <HeaderAction
              href="/profile/favorites"
              label="Избранное"
              caption="0 товаров"
            >
              <Heart className="h-5 w-5" />
            </HeaderAction>
            <HeaderAction href="/compare" label="Сравнение" caption="0 товаров">
              <Scale className="h-5 w-5" />
            </HeaderAction>
            <HeaderAction href="/profile" label="Профиль" caption="Войти">
              <User className="h-5 w-5" />
            </HeaderAction>
          </div>
        </div>
      </div>
    </header>
  )
}

function HeaderCartAction() {
  const totalItems = useCart((state) => state.totalItems)

  return (
    <div className="flex items-center gap-3">
      <CartButton
        className="h-11 w-11 rounded-full bg-basic-white/90 text-brand-night shadow-sm transition-colors hover:bg-basic-white"
        iconClassName="h-5 w-5"
      />
      <div className="flex flex-col leading-tight">
        <span className="text-sm font-semibold text-brand-night">Мои покупки</span>
        <span className="text-xs text-brand-night/70">
          {totalItems > 0 ? `${totalItems} товаров` : "Корзина пуста"}
        </span>
      </div>
    </div>
  )
}

interface HeaderActionProps {
  href: string
  label: string
  caption?: string
  children: React.ReactNode
}

function HeaderAction({ href, label, caption, children }: HeaderActionProps) {
  return (
    <Link
      href={href}
      className="group flex items-center gap-3 text-brand-night transition-colors hover:text-brand-night/80"
    >
      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-basic-white/90 text-brand-night shadow-sm transition-colors group-hover:bg-basic-white">
        {children}
      </span>
      <span className="flex flex-col leading-tight">
        <span className="text-sm font-semibold">{label}</span>
        {caption && <span className="text-xs text-brand-night/70">{caption}</span>}
      </span>
    </Link>
  )
}
