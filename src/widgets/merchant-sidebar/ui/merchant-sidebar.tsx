"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/shared/ui/shadcn/button"
import { Sheet, SheetContent, SheetTrigger } from "@/shared/ui/shadcn/sheet"
import { LayoutDashboard, Package, ShoppingCart, BarChart3, Settings, Menu, LogOut, Store } from "lucide-react"
import { useAuthStore } from "@/shared/stores/auth-store"

const navigation = [
  {
    name: "Обзор",
    href: "/merchant",
    icon: LayoutDashboard,
  },
  {
    name: "Товары",
    href: "/merchant/products",
    icon: Package,
  },
  {
    name: "Заказы",
    href: "/merchant/orders",
    icon: ShoppingCart,
  },
  {
    name: "Аналитика",
    href: "/merchant/analytics",
    icon: BarChart3,
  },
  {
    name: "Настройки",
    href: "/merchant/settings",
    icon: Settings,
  },
]

export function MerchantSidebar() {
  const pathname = usePathname()
  const { user, logout } = useAuthStore()
  const [open, setOpen] = useState(false)

  const SidebarContent = () => (
    <div className="flex h-full flex-col">
      {/* Header */}
      <div className="flex h-16 items-center border-b border-border px-6">
        <Store className="h-6 w-6 text-brand-lime mr-2" />
        <span className="text-title font-semibold">Панель продавца</span>
      </div>

      {/* User Info */}
      <div className="p-6 border-b border-border">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-brand-lime/10 rounded-full flex items-center justify-center">
            <span className="text-main font-medium text-brand-lime">{user?.name?.charAt(0).toUpperCase()}</span>
          </div>
          <div>
            <p className="text-main font-medium">{user?.name}</p>
            <p className="text-caption text-muted-foreground">{user?.email}</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1 p-4">
        {navigation.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex items-center space-x-3 rounded-lg px-3 py-2 text-main transition-colors ${
                isActive
                  ? "bg-brand-lime/10 text-brand-lime"
                  : "text-muted-foreground hover:bg-gray-blocks/50 hover:text-foreground"
              }`}
              onClick={() => setOpen(false)}
            >
              <item.icon className="h-5 w-5" />
              <span>{item.name}</span>
            </Link>
          )
        })}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-border">
        <Button
          variant="ghost"
          className="w-full justify-start text-muted-foreground hover:text-foreground"
          onClick={() => {
            logout()
            setOpen(false)
          }}
        >
          <LogOut className="h-5 w-5 mr-3" />
          Выйти
        </Button>
      </div>
    </div>
  )

  return (
    <>
      {/* Desktop Sidebar */}
      <div className="hidden lg:fixed lg:inset-y-0 lg:z-50 lg:flex lg:w-72 lg:flex-col">
        <div className="flex grow flex-col gap-y-5 overflow-y-auto bg-background border-r border-border">
          <SidebarContent />
        </div>
      </div>

      {/* Mobile Sidebar */}
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger asChild>
          <Button variant="ghost" size="icon" className="lg:hidden">
            <Menu className="h-6 w-6" />
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="w-72 p-0">
          <SidebarContent />
        </SheetContent>
      </Sheet>
    </>
  )
}
