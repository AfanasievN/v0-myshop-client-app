import { Logo } from "@/shared/ui/logo"

export function Footer() {
  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <Logo />
            <p className="text-caption text-muted-foreground">
              Современный маркетплейс для покупателей и продавцов в Молдове. Найдите все необходимое в одном месте.
            </p>
          </div>

          {/* Categories */}
          <div className="space-y-4">
            <h3 className="text-title font-semibold text-foreground">Категории</h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="/electronics"
                  className="text-caption text-muted-foreground hover:text-brand-lime transition-colors"
                >
                  Электроника
                </a>
              </li>
              <li>
                <a
                  href="/fashion"
                  className="text-caption text-muted-foreground hover:text-brand-lime transition-colors"
                >
                  Мода
                </a>
              </li>
              <li>
                <a href="/home" className="text-caption text-muted-foreground hover:text-brand-lime transition-colors">
                  Дом и сад
                </a>
              </li>
              <li>
                <a
                  href="/sports"
                  className="text-caption text-muted-foreground hover:text-brand-lime transition-colors"
                >
                  Спорт
                </a>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div className="space-y-4">
            <h3 className="text-title font-semibold text-foreground">Поддержка</h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="/help"
                  className="text-caption text-muted-foreground hover:text-brand-orange transition-colors"
                >
                  Помощь
                </a>
              </li>
              <li>
                <a
                  href="/delivery"
                  className="text-caption text-muted-foreground hover:text-brand-orange transition-colors"
                >
                  Доставка
                </a>
              </li>
              <li>
                <a
                  href="/returns"
                  className="text-caption text-muted-foreground hover:text-brand-orange transition-colors"
                >
                  Возвраты
                </a>
              </li>
              <li>
                <a
                  href="/contact"
                  className="text-caption text-muted-foreground hover:text-brand-orange transition-colors"
                >
                  Контакты
                </a>
              </li>
            </ul>
          </div>

          {/* Account */}
          <div className="space-y-4">
            <h3 className="text-title font-semibold text-foreground">Аккаунт</h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="/profile"
                  className="text-caption text-muted-foreground hover:text-brand-fuchsia transition-colors"
                >
                  Мой профиль
                </a>
              </li>
              <li>
                <a
                  href="/orders"
                  className="text-caption text-muted-foreground hover:text-brand-fuchsia transition-colors"
                >
                  Заказы
                </a>
              </li>
              <li>
                <a
                  href="/wishlist"
                  className="text-caption text-muted-foreground hover:text-brand-fuchsia transition-colors"
                >
                  Избранное
                </a>
              </li>
              <li>
                <a
                  href="/merchant"
                  className="text-caption text-muted-foreground hover:text-brand-fuchsia transition-colors"
                >
                  Для продавцов
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 text-center">
          <p className="text-caption text-muted-foreground">&copy; 2025 MyShop. Все права защищены.</p>
        </div>
      </div>
    </footer>
  )
}
