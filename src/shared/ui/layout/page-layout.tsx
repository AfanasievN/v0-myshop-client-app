import type { ReactNode } from "react"

import { cn } from "@/shared/lib/utils"
import { TopBar } from "@/shared/ui/header/top-bar"
import { Header } from "@/shared/ui/header/header"
import { MobileHeader } from "@/shared/ui/header/mobile-header"
import { Breadcrumbs, type BreadcrumbItem } from "@/shared/ui/navigation/breadcrumbs"
import { MobileNavigation } from "@/shared/ui/navigation/mobile-navigation"
import { Footer } from "@/shared/ui/footer/footer"

interface PageLayoutProps {
  children: ReactNode
  title?: string
  showBack?: boolean
  onBack?: () => void
  breadcrumbs?: BreadcrumbItem[]
  hideTopBar?: boolean
  hideFooter?: boolean
  hideMobileNavigation?: boolean
  disableContainer?: boolean
  mainClassName?: string
}

export function PageLayout({
  children,
  title,
  showBack,
  onBack,
  breadcrumbs,
  hideTopBar = false,
  hideFooter = false,
  hideMobileNavigation = false,
  disableContainer = false,
  mainClassName,
}: PageLayoutProps) {
  const containerClasses = disableContainer
    ? "flex-1 pb-24 lg:pb-12"
    : "flex-1 container mx-auto px-4 py-8 pb-24 lg:pb-12"

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <div className="hidden lg:block">
        {!hideTopBar && <TopBar />}
        <Header />
        {breadcrumbs && breadcrumbs.length > 0 ? <Breadcrumbs items={breadcrumbs} /> : null}
      </div>

      <div className="lg:hidden">
        <MobileHeader title={title} showBack={showBack} onBack={onBack} />
      </div>

      <main className={cn(containerClasses, mainClassName)}>{children}</main>

      {!hideFooter && <Footer />}
      {!hideMobileNavigation && <MobileNavigation />}
    </div>
  )
}
