import Link from "next/link"

export function Logo() {
  return (
    <Link href="/" className="flex items-center space-x-2">
      <div className="w-8 h-8 bg-brand-lime rounded-lg flex items-center justify-center">
        <span className="text-brand-night font-bold text-lg">M</span>
      </div>
      <span className="text-header-2 font-bold text-foreground">MyShop</span>
    </Link>
  )
}
