import { Logo } from "@/shared/ui/logo"

export function Footer() {
  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="space-y-4">
            <Logo />
            <p className="text-caption text-muted-foreground">
              Современный маркетплейс для покупателей и продавцов в Молдове. Найдите все необходимое в одном месте.
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="text-title font-semibold text-foreground">Категории</h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="/electronics"
                  className="text-caption text-muted-foreground transition-colors hover:text-brand-lime"
                >
                  Электроника
                </a>
              </li>
              <li>
                <a
                  href="/fashion"
                  className="text-caption text-muted-foreground transition-colors hover:text-brand-lime"
                >
                  Мода
                </a>
              </li>
              <li>
                <a
                  href="/home"
                  className="text-caption text-muted-foreground transition-colors hover:text-brand-lime"
                >
                  Дом и сад
                </a>
              </li>
              <li>
                <a
                  href="/sports"
                  className="text-caption text-muted-foreground transition-colors hover:text-brand-lime"
                >
                  Спорт
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="text-title font-semibold text-foreground">Поддержка</h3>
            <ul className="space-y-2">
              <li>
                <a href="/help" className="text-caption text-muted-foreground transition-colors hover:text-brand-orange">
                  Помощь
                </a>
              </li>
              <li>
                <a
                  href="/delivery"
                  className="text-caption text-muted-foreground transition-colors hover:text-brand-orange"
                >
                  Доставка
                </a>
              </li>
              <li>
                <a
                  href="/returns"
                  className="text-caption text-muted-foreground transition-colors hover:text-brand-orange"
                >
                  Возвраты
                </a>
              </li>
              <li>
                <a
                  href="/contact"
                  className="text-caption text-muted-foreground transition-colors hover:text-brand-orange"
                >
                  Контакты
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="text-title font-semibold text-foreground">Аккаунт</h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="/profile"
                  className="text-caption text-muted-foreground transition-colors hover:text-brand-fuchsia"
                >
                  Мой профиль
                </a>
              </li>
              <li>
                <a
                  href="/orders"
                  className="text-caption text-muted-foreground transition-colors hover:text-brand-fuchsia"
                >
                  Заказы
                </a>
              </li>
              <li>
                <a
                  href="/wishlist"
                  className="text-caption text-muted-foreground transition-colors hover:text-brand-fuchsia"
                >
                  Избранное
                </a>
              </li>
              <li>
                <a
                  href="/merchant"
                  className="text-caption text-muted-foreground transition-colors hover:text-brand-fuchsia"
                >
                  Для продавцов
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-border pt-8 text-center">
          <p className="text-caption text-muted-foreground">&copy; 2025 MyShop. Все права защищены.</p>
        </div>
      </div>
    </footer>
  )
}
