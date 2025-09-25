"use client"

import Link from "next/link"
import { Menu, Heart, Scale, User, Headphones } from "lucide-react"

import { Button } from "@/shared/ui/shadcn/button"
import { Logo } from "@/shared/ui/logo"
import { SearchBar } from "@/shared/ui/search-bar"
import { CartButton } from "@/features/cart/ui/cart-button"

const secondaryLinks = [
  { href: "/stores", label: "Магазины" },
  { href: "/promotions", label: "Акции" },
  { href: "/delivery-payment", label: "Доставка и оплата" },
  { href: "/help", label: "Помощь" },
]

export function Header() {
  return (
    <header className="sticky top-0 z-40 hidden w-full flex-col border-b border-brand-lime-dark bg-brand-lime text-brand-night shadow-sm lg:flex">
      <div className="border-b border-brand-lime-dark/60">
        <div className="container mx-auto flex flex-col gap-4 px-4 py-4">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-1 items-center gap-3">
              <Logo variant="light" />

              <Button
                asChild
                className="hidden h-12 items-center gap-2 rounded-full bg-brand-orange px-6 text-button font-semibold text-basic-white shadow-sm hover:bg-brand-orange/90 md:inline-flex"
              >
                <Link href="/catalog">
                  <Menu className="h-5 w-5" />
                  Каталог
                </Link>
              </Button>
            </div>

            <SearchBar
              className="mx-0 w-full md:max-w-2xl"
              inputClassName="h-12 rounded-full border-transparent bg-basic-white text-brand-night shadow-sm"
              buttonClassName="bg-brand-orange px-6 text-basic-white hover:bg-brand-orange/90"
            />

            <div className="flex flex-1 items-center justify-end gap-2">
              <HeaderIconButton href="/profile/favorites" label="Избранное">
                <Heart className="h-5 w-5" />
              </HeaderIconButton>

              <HeaderIconButton href="/compare" label="Сравнение">
                <Scale className="h-5 w-5" />
              </HeaderIconButton>

              <CartButton
                className="h-12 w-12 rounded-full bg-basic-white/80 text-brand-night shadow-sm transition-colors hover:bg-basic-white"
              />

              <HeaderIconButton href="/profile" label="Профиль">
                <User className="h-5 w-5" />
              </HeaderIconButton>
            </div>
          </div>

          <div className="hidden items-center justify-between text-sm font-medium text-brand-night/90 md:flex">
            <nav className="flex items-center gap-6">
              {secondaryLinks.map((link) => (
                <Link key={link.href} href={link.href} className="transition-colors hover:text-brand-night">
                  {link.label}
                </Link>
              ))}
            </nav>

            <Link href="/support" className="flex items-center gap-2 rounded-full bg-basic-white/60 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-brand-night shadow-sm transition-colors hover:bg-basic-white">
              <Headphones className="h-4 w-4" />
              Поддержка 24/7
            </Link>
          </div>
        </div>
      </div>
    </header>
  )
}

interface HeaderIconButtonProps {
  href: string
  label: string
  children: React.ReactNode
}

function HeaderIconButton({ href, label, children }: HeaderIconButtonProps) {
  return (
    <Button
      asChild
      variant="ghost"
      size="icon"
      className="h-12 w-12 rounded-full bg-basic-white/80 text-brand-night shadow-sm transition-colors hover:bg-basic-white"
    >
      <Link href={href} className="flex items-center justify-center">
        {children}
        <span className="sr-only">{label}</span>
      </Link>
    </Button>
  )
}
