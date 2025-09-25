import Link from "next/link"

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
                <Link
                  href="/catalog/electronics"
                  className="text-caption text-muted-foreground transition-colors hover:text-brand-lime"
                >
                  Электроника
                </Link>
              </li>
              <li>
                <Link
                  href="/catalog/clothing"
                  className="text-caption text-muted-foreground transition-colors hover:text-brand-lime"
                >
                  Одежда
                </Link>
              </li>
              <li>
                <Link
                  href="/catalog/home-garden"
                  className="text-caption text-muted-foreground transition-colors hover:text-brand-lime"
                >
                  Дом и сад
                </Link>
              </li>
              <li>
                <Link
                  href="/catalog/sports"
                  className="text-caption text-muted-foreground transition-colors hover:text-brand-lime"
                >
                  Спорт
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="text-title font-semibold text-foreground">Поддержка</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/help"
                  className="text-caption text-muted-foreground transition-colors hover:text-brand-orange"
                >
                  Помощь
                </Link>
              </li>
              <li>
                <Link
                  href="/delivery-payment"
                  className="text-caption text-muted-foreground transition-colors hover:text-brand-orange"
                >
                  Доставка и оплата
                </Link>
              </li>
              <li>
                <Link
                  href="/return-policy"
                  className="text-caption text-muted-foreground transition-colors hover:text-brand-orange"
                >
                  Возвраты
                </Link>
              </li>
              <li>
                <Link
                  href="/contacts"
                  className="text-caption text-muted-foreground transition-colors hover:text-brand-orange"
                >
                  Контакты
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="text-title font-semibold text-foreground">Аккаунт</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/profile"
                  className="text-caption text-muted-foreground transition-colors hover:text-brand-fuchsia"
                >
                  Мой профиль
                </Link>
              </li>
              <li>
                <Link
                  href="/profile/orders"
                  className="text-caption text-muted-foreground transition-colors hover:text-brand-fuchsia"
                >
                  Заказы
                </Link>
              </li>
              <li>
                <Link
                  href="/profile/favorites"
                  className="text-caption text-muted-foreground transition-colors hover:text-brand-fuchsia"
                >
                  Избранное
                </Link>
              </li>
              <li>
                <Link
                  href="/merchant"
                  className="text-caption text-muted-foreground transition-colors hover:text-brand-fuchsia"
                >
                  Для продавцов
                </Link>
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
