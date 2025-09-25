"use client"

import { Fragment } from "react"
import Link from "next/link"

const leftLinks = [
  { label: "Работаю", status: "online" as const },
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
    <div className="bg-brand-lime text-xs font-medium text-brand-night">
      <div className="mx-auto flex h-10 w-full max-w-[1320px] items-center justify-between px-6">
        <nav className="flex items-center">
          {leftLinks.map((link, index) => (
            <Fragment key={link.label}>
              {index !== 0 && <Divider />}

              {link.href ? (
                <Link
                  href={link.href}
                  className="transition-colors hover:text-brand-night/70"
                >
                  {link.label}
                </Link>
              ) : (
                <span className="flex items-center gap-3 text-brand-night">
                  <StatusDot status={link.status} />
                  {link.label}
                </span>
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

function StatusDot({ status }: { status?: "online" }) {
  if (status === "online") {
    return (
      <span className="inline-flex h-2 w-2 items-center justify-center" aria-hidden>
        <span className="h-2 w-2 rounded-full bg-brand-fuchsia" />
      </span>
    )
  }

  return null
}
