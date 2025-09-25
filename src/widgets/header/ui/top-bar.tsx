"use client"

import { Fragment } from "react"
import Link from "next/link"
import { ChevronDown } from "lucide-react"

const leftLinks = [
  { label: "Romănâ", type: "language" as const },
  { href: "/cities/chisinau", label: "Кишинёв" },
]

const rightLinks = [
  { href: "/promotions", label: "Акции" },
  { href: "/about", label: "О нас" },
  { href: "/delivery-payment", label: "Доставка и оплата" },
  { href: "/returns", label: "Лёгкий возврат" },
]

export function TopBar() {
  return (
    <div className="bg-brand-lime text-xs font-medium text-brand-night">
      <div className="mx-auto flex h-10 w-full max-w-[1320px] items-center justify-between px-6">
        <nav className="flex items-center">
          {leftLinks.map((link, index) => (
            <Fragment key={link.label}>
              {index !== 0 && <Divider />}

              {link.type === "language" ? (
                <button
                  type="button"
                  className="inline-flex items-center gap-2 border-0 bg-transparent p-0 font-medium text-brand-night transition-colors hover:text-brand-night/70"
                  aria-haspopup="listbox"
                  aria-expanded="false"
                >
                  {link.label}
                  <ChevronDown className="h-3 w-3" aria-hidden />
                </button>
              ) : (
                <Link
                  href={link.href}
                  className="transition-colors hover:text-brand-night/70"
                >
                  {link.label}
                </Link>
              )}
            </Fragment>
          ))}
        </nav>

        <nav className="flex items-center">
          {rightLinks.map((link, index) => (
            <Fragment key={link.href}>
              {index !== 0 && <Divider />}

              <Link
                href={link.href}
                className="transition-colors hover:text-brand-night/70"
              >
                {link.label}
              </Link>
            </Fragment>
          ))}
        </nav>
      </div>
    </div>
  )
}

function Divider() {
  return <span className="mx-6 h-[14px] w-px bg-brand-night/20" aria-hidden />
}
