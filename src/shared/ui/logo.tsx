import Link from "next/link"

import { cn } from "@/shared/lib/utils"

interface LogoProps {
  variant?: "default" | "light"
  className?: string
}

export function Logo({ variant = "default", className }: LogoProps) {
  return (
    <Link href="/" className={cn("flex items-center gap-2", className)}>
      <div
        className={cn(
          "flex h-12 w-12 items-center justify-center rounded-2xl bg-basic-white",
          variant === "default" && "border border-border",
          variant === "light" && "bg-basic-white/80",
        )}
      >
        <span className="text-2xl font-bold text-brand-orange">m</span>
      </div>
      <div className="flex items-center gap-1 text-2xl font-bold">
        <span className={cn("lowercase", variant === "light" ? "text-basic-white" : "text-brand-night")}>shop</span>
        <span className="text-brand-fuchsia">♥</span>
      </div>
    </Link>
  )
}
