"use client"

import Link from "next/link"

const leftLinks = [
  { label: "Работаю" },
  { href: "/wholesale", label: "Опт" },
  { href: "/app", label: "Мобильное приложение" },
]

const rightLinks = [
  { href: "/promotions", label: "Акции" },
  { href: "/wholesale", label: "Опт" },
  { href: "/delivery-payment", label: "Доставка и оплата" },
  { href: "/profile", label: "Личный кабинет" },
]

export function TopBar() {
  return (
    <div className="bg-brand-lime/90 text-xs font-medium text-brand-night/80">
      <div className="container mx-auto flex h-10 items-center justify-between px-4">
        <div className="flex items-center gap-5">
          {leftLinks.map((link) =>
            link.href ? (
              <Link
                key={link.label}
                href={link.href}
                className="transition-colors hover:text-brand-night"
              >
                {link.label}
              </Link>
            ) : (
              <span key={link.label} className="flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-fuchsia/60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-fuchsia" />
                </span>
                {link.label}
              </span>
            ),
          )}
        </div>

        <nav className="flex items-center gap-5">
          {rightLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-brand-night"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </div>
  )
}
