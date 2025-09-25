import { Button } from "@/shared/ui/shadcn/button"
import { Truck, Shield, Headphones, Star } from "lucide-react"

export function HeroSection() {
  return (
    <>
      {/* Main Hero */}
      <section className="relative py-16 md:py-24 px-4">
        <div className="container mx-auto text-center">
          <h1 className="text-hero font-bold text-foreground mb-6 text-balance">
            Найдите все необходимое в <span className="text-brand-lime">MyShop</span>
          </h1>
          <p className="text-subtitle text-muted-foreground mb-8 max-w-2xl mx-auto text-pretty">
            Современный маркетплейс Молдовы. Тысячи товаров от проверенных продавцов с быстрой доставкой и гарантией
            качества.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="text-button px-8 bg-brand-lime text-brand-night hover:bg-brand-lime-dark">
              Начать покупки
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="text-button px-8 border-brand-orange text-brand-orange hover:bg-brand-orange hover:text-basic-white bg-transparent"
            >
              Стать продавцом
            </Button>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-12 md:py-16 px-4 bg-gray-blocks/30">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            <div className="text-center space-y-4">
              <div className="w-12 h-12 bg-brand-lime/10 rounded-lg flex items-center justify-center mx-auto">
                <Truck className="w-6 h-6 text-brand-lime" />
              </div>
              <h3 className="text-title font-semibold text-foreground">Быстрая доставка</h3>
              <p className="text-caption text-muted-foreground">Доставка по всей Молдове за 1-3 дня</p>
            </div>

            <div className="text-center space-y-4">
              <div className="w-12 h-12 bg-brand-orange/10 rounded-lg flex items-center justify-center mx-auto">
                <Shield className="w-6 h-6 text-brand-orange" />
              </div>
              <h3 className="text-title font-semibold text-foreground">Гарантия качества</h3>
              <p className="text-caption text-muted-foreground">Только проверенные товары и продавцы</p>
            </div>

            <div className="text-center space-y-4">
              <div className="w-12 h-12 bg-brand-fuchsia/10 rounded-lg flex items-center justify-center mx-auto">
                <Headphones className="w-6 h-6 text-brand-fuchsia" />
              </div>
              <h3 className="text-title font-semibold text-foreground">Поддержка 24/7</h3>
              <p className="text-caption text-muted-foreground">Всегда готовы помочь с любыми вопросами</p>
            </div>

            <div className="text-center space-y-4">
              <div className="w-12 h-12 bg-additional-yellow/10 rounded-lg flex items-center justify-center mx-auto">
                <Star className="w-6 h-6 text-additional-yellow" />
              </div>
              <h3 className="text-title font-semibold text-foreground">Лучшие цены</h3>
              <p className="text-caption text-muted-foreground">Конкурентные цены и регулярные акции</p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
