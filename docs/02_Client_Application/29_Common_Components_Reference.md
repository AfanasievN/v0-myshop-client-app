# Справочник общих компонентов MyShop

## 🧩 Общие компоненты веб-приложения

### **Назначение**
Этот документ содержит описание всех общих компонентов, которые используются на множественных страницах веб-приложения MyShop. Цель - унифицировать повторяющиеся элементы и избежать дублирования кода.

---

## 🏗️ Архитектура общих компонентов

### **FSD структура общих компонентов**
```
shared/
├── ui/                    # Базовые UI компоненты
│   ├── header/           # Компоненты шапки
│   ├── footer/           # Компоненты подвала
│   ├── navigation/       # Навигационные компоненты
│   ├── layout/           # Компоненты раскладки
│   └── common/           # Общие компоненты
├── lib/                  # Утилиты
└── hooks/                # Общие хуки
```

---

## 🧭 Навигационные компоненты

### **1. TopBar (Верхняя панель)**
```typescript
// shared/ui/header/TopBar.tsx
import { Button } from "@/shared/ui/button"
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/shared/ui/dropdown-menu"
import { Globe, DollarSign } from "lucide-react"

export function TopBar() {
  return (
    <div className="bg-muted text-muted-foreground text-sm py-2">
      <div className="container mx-auto flex justify-between items-center">
        <div className="flex items-center space-x-4">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" className="h-8">
                <Globe className="w-4 h-4 mr-2" />
                Русский
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem>Русский</DropdownMenuItem>
              <DropdownMenuItem>English</DropdownMenuItem>
              <DropdownMenuItem>Română</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" className="h-8">
                <DollarSign className="w-4 h-4 mr-2" />
                MDL
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem>MDL</DropdownMenuItem>
              <DropdownMenuItem>USD</DropdownMenuItem>
              <DropdownMenuItem>EUR</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
        <Button variant="ghost" size="sm">
          Редактировать
        </Button>
      </div>
    </div>
  )
}
```

**Использование на страницах:**
- [08_Homepage_Analysis.md](08_Homepage_Analysis.md) - Главная страница
- [12_Catalog_Page_Analysis.md](12_Catalog_Page_Analysis.md) - Каталог товаров
- [13_Store_Page_Analysis.md](13_Store_Page_Analysis.md) - Магазины
- [14_Promotions_Page_Analysis.md](14_Promotions_Page_Analysis.md) - Акции
- [16_Order_Placement_Page_Analysis.md](16_Order_Placement_Page_Analysis.md) - Оформление заказа
- [18_About_Us_Page_Analysis.md](18_About_Us_Page_Analysis.md) - О нас
- [19_My_Orders_Page_Analysis.md](19_My_Orders_Page_Analysis.md) - Мои заказы
- [20_Returns_Page_Analysis.md](20_Returns_Page_Analysis.md) - Возвраты
- [21_Delivery_Payment_Page_Analysis.md](21_Delivery_Payment_Page_Analysis.md) - Доставка и оплата

### **2. Header (Основной заголовок)**
```typescript
// shared/ui/header/Header.tsx
import { Button } from "@/shared/ui/button"
import { Input } from "@/shared/ui/input"
import { Badge } from "@/shared/ui/badge"
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/shared/ui/dropdown-menu"
import { 
  Menu, 
  Search, 
  User, 
  Heart, 
  ShoppingCart,
  MapPin
} from "lucide-react"
import { useCartStore } from "@/entities/cart/store"
import { useAuth } from "@/shared/hooks/useAuth"

export function Header() {
  const { items, totalItems } = useCartStore()
  const { isAuthenticated, user } = useAuth()

  return (
    <header className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Логотип */}
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="lg" className="text-primary-foreground">
              <Menu className="w-6 h-6 mr-2" />
              Каталог
            </Button>
            <div className="text-2xl font-bold">my shop</div>
          </div>

          {/* Поиск */}
          <div className="flex-1 max-w-2xl mx-8">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Я ищу..."
                className="pl-10 pr-4 py-2 w-full"
              />
            </div>
          </div>

          {/* Пользовательские действия */}
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="sm" className="text-primary-foreground">
              <MapPin className="w-4 h-4 mr-2" />
              Кишинёв
            </Button>
            
            {isAuthenticated ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm" className="text-primary-foreground">
                    <User className="w-4 h-4 mr-2" />
                    {user?.firstName}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuItem>Мой профиль</DropdownMenuItem>
                  <DropdownMenuItem>Мои заказы</DropdownMenuItem>
                  <DropdownMenuItem>Выйти</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Button variant="ghost" size="sm" className="text-primary-foreground">
                <User className="w-4 h-4 mr-2" />
                Войти
              </Button>
            )}

            <Button variant="ghost" size="sm" className="text-primary-foreground">
              <Heart className="w-4 h-4 mr-2" />
              Избранное
              <Badge variant="secondary" className="ml-2">
                2
              </Badge>
            </Button>

            <Button variant="ghost" size="sm" className="text-primary-foreground">
              <ShoppingCart className="w-4 h-4 mr-2" />
              Корзина
              <Badge variant="secondary" className="ml-2">
                {totalItems}
              </Badge>
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}
```

**Использование на страницах:**
- Все страницы веб-приложения

### **3. Breadcrumbs (Хлебные крошки)**
```typescript
// shared/ui/navigation/Breadcrumbs.tsx
import { ChevronRight, Home } from "lucide-react"
import Link from "next/link"

interface BreadcrumbItem {
  label: string
  href?: string
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[]
}

export function Breadcrumbs({ items }: BreadcrumbsProps) {
  return (
    <nav className="bg-muted/30 py-2">
      <div className="container mx-auto px-4">
        <ol className="flex items-center space-x-2 text-sm">
          <li>
            <Link href="/" className="flex items-center text-muted-foreground hover:text-foreground">
              <Home className="w-4 h-4 mr-1" />
              Главная
            </Link>
          </li>
          {items.map((item, index) => (
            <li key={index} className="flex items-center space-x-2">
              <ChevronRight className="w-4 h-4 text-muted-foreground" />
              {item.href ? (
                <Link href={item.href} className="text-muted-foreground hover:text-foreground">
                  {item.label}
                </Link>
              ) : (
                <span className="text-foreground">{item.label}</span>
              )}
            </li>
          ))}
        </ol>
      </div>
    </nav>
  )
}
```

**Использование на страницах:**
- [12_Catalog_Page_Analysis.md](12_Catalog_Page_Analysis.md) - Каталог товаров
- [13_Store_Page_Analysis.md](13_Store_Page_Analysis.md) - Магазины
- [14_Promotions_Page_Analysis.md](14_Promotions_Page_Analysis.md) - Акции
- [16_Order_Placement_Page_Analysis.md](16_Order_Placement_Page_Analysis.md) - Оформление заказа
- [18_About_Us_Page_Analysis.md](18_About_Us_Page_Analysis.md) - О нас
- [19_My_Orders_Page_Analysis.md](19_My_Orders_Page_Analysis.md) - Мои заказы
- [20_Returns_Page_Analysis.md](20_Returns_Page_Analysis.md) - Возвраты
- [21_Delivery_Payment_Page_Analysis.md](21_Delivery_Payment_Page_Analysis.md) - Доставка и оплата

---

## 🦶 Компоненты подвала

### **4. Footer (Основной подвал)**
```typescript
// shared/ui/footer/Footer.tsx
import { Button } from "@/shared/ui/button"
import { Input } from "@/shared/ui/input"
import { 
  Facebook, 
  Instagram, 
  Twitter, 
  Youtube,
  Mail,
  Phone,
  MapPin
} from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-muted border-t">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* О компании */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">О компании</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="/about" className="hover:text-foreground">О нас</a></li>
              <li><a href="/careers" className="hover:text-foreground">Карьера</a></li>
              <li><a href="/press" className="hover:text-foreground">Пресса</a></li>
              <li><a href="/investors" className="hover:text-foreground">Инвесторы</a></li>
            </ul>
          </div>

          {/* Помощь */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Помощь</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="/delivery" className="hover:text-foreground">Доставка и оплата</a></li>
              <li><a href="/returns" className="hover:text-foreground">Возврат товара</a></li>
              <li><a href="/faq" className="hover:text-foreground">Часто задаваемые вопросы</a></li>
              <li><a href="/support" className="hover:text-foreground">Служба поддержки</a></li>
            </ul>
          </div>

          {/* Контакты */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Контакты</h3>
            <div className="space-y-2 text-sm text-muted-foreground">
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4" />
                <span>+373 22 123 456</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4" />
                <span>info@myshop.md</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="w-4 h-4" />
                <span>Кишинёв, Молдова</span>
              </div>
            </div>
          </div>

          {/* Социальные сети */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Мы в соцсетях</h3>
            <div className="flex space-x-4">
              <Button variant="outline" size="sm" asChild>
                <a href="https://facebook.com/myshop" target="_blank" rel="noopener noreferrer">
                  <Facebook className="w-4 h-4" />
                </a>
              </Button>
              <Button variant="outline" size="sm" asChild>
                <a href="https://instagram.com/myshop" target="_blank" rel="noopener noreferrer">
                  <Instagram className="w-4 h-4" />
                </a>
              </Button>
              <Button variant="outline" size="sm" asChild>
                <a href="https://twitter.com/myshop" target="_blank" rel="noopener noreferrer">
                  <Twitter className="w-4 h-4" />
                </a>
              </Button>
              <Button variant="outline" size="sm" asChild>
                <a href="https://youtube.com/myshop" target="_blank" rel="noopener noreferrer">
                  <Youtube className="w-4 h-4" />
                </a>
              </Button>
            </div>
          </div>
        </div>

        {/* Нижняя часть */}
        <div className="border-t mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <div className="text-sm text-muted-foreground">
            ©2024 My Shop SRL. Все права защищены.
          </div>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <a href="/privacy" className="text-sm text-muted-foreground hover:text-foreground">
              Политика конфиденциальности
            </a>
            <a href="/terms" className="text-sm text-muted-foreground hover:text-foreground">
              Условия использования
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
```

**Использование на страницах:**
- Все страницы веб-приложения

---

## 📱 Мобильные компоненты

### **5. MobileHeader (Мобильная шапка)**
```typescript
// shared/ui/header/MobileHeader.tsx
import { Button } from "@/shared/ui/button"
import { 
  Menu, 
  Search, 
  User, 
  Heart, 
  ShoppingCart,
  ArrowLeft
} from "lucide-react"
import { useCartStore } from "@/entities/cart/store"
import { useAuth } from "@/shared/hooks/useAuth"

interface MobileHeaderProps {
  title?: string
  showBack?: boolean
  onBack?: () => void
}

export function MobileHeader({ title, showBack = false, onBack }: MobileHeaderProps) {
  const { totalItems } = useCartStore()
  const { isAuthenticated } = useAuth()

  return (
    <header className="bg-primary text-primary-foreground lg:hidden">
      <div className="flex items-center justify-between p-4">
        <div className="flex items-center space-x-2">
          {showBack && (
            <Button variant="ghost" size="sm" onClick={onBack} className="text-primary-foreground">
              <ArrowLeft className="w-5 h-5" />
            </Button>
          )}
          <Button variant="ghost" size="sm" className="text-primary-foreground">
            <Menu className="w-5 h-5" />
          </Button>
          {title && <h1 className="text-lg font-semibold">{title}</h1>}
        </div>

        <div className="flex items-center space-x-2">
          <Button variant="ghost" size="sm" className="text-primary-foreground">
            <Search className="w-5 h-5" />
          </Button>
          <Button variant="ghost" size="sm" className="text-primary-foreground">
            <Heart className="w-5 h-5" />
          </Button>
          <Button variant="ghost" size="sm" className="text-primary-foreground">
            <ShoppingCart className="w-5 h-5" />
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 bg-secondary text-secondary-foreground text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </Button>
        </div>
      </div>
    </header>
  )
}
```

### **6. MobileNavigation (Мобильная навигация)**
```typescript
// shared/ui/navigation/MobileNavigation.tsx
import { Button } from "@/shared/ui/button"
import { 
  Home, 
  Grid3X3, 
  User, 
  Heart, 
  ShoppingCart
} from "lucide-react"
import { useCartStore } from "@/entities/cart/store"

export function MobileNavigation() {
  const { totalItems } = useCartStore()

  const navItems = [
    { icon: Home, label: "Главная", href: "/" },
    { icon: Grid3X3, label: "Каталог", href: "/catalog" },
    { icon: User, label: "Профиль", href: "/profile" },
    { icon: Heart, label: "Избранное", href: "/favorites" },
    { icon: ShoppingCart, label: "Корзина", href: "/cart", badge: totalItems }
  ]

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-background border-t lg:hidden z-50">
      <div className="flex items-center justify-around py-2">
        {navItems.map((item) => (
          <Button
            key={item.href}
            variant="ghost"
            size="sm"
            className="flex flex-col items-center space-y-1 h-auto py-2"
            asChild
          >
            <a href={item.href}>
              <item.icon className="w-5 h-5" />
              <span className="text-xs">{item.label}</span>
              {item.badge && item.badge > 0 && (
                <span className="absolute -top-1 -right-1 bg-primary text-primary-foreground text-xs rounded-full w-4 h-4 flex items-center justify-center">
                  {item.badge}
                </span>
              )}
            </a>
          </Button>
        ))}
      </div>
    </nav>
  )
}
```

**Использование на страницах:**
- Все мобильные версии страниц

---

## 🎨 Компоненты раскладки

### **7. PageLayout (Основная раскладка страницы)**
```typescript
// shared/ui/layout/PageLayout.tsx
import { TopBar } from "@/shared/ui/header/TopBar"
import { Header } from "@/shared/ui/header/Header"
import { Footer } from "@/shared/ui/footer/Footer"
import { Breadcrumbs } from "@/shared/ui/navigation/Breadcrumbs"
import { MobileHeader } from "@/shared/ui/header/MobileHeader"
import { MobileNavigation } from "@/shared/ui/navigation/MobileNavigation"

interface PageLayoutProps {
  children: React.ReactNode
  title?: string
  showBack?: boolean
  onBack?: () => void
  breadcrumbs?: Array<{ label: string; href?: string }>
}

export function PageLayout({ 
  children, 
  title, 
  showBack, 
  onBack, 
  breadcrumbs 
}: PageLayoutProps) {
  return (
    <div className="min-h-screen bg-background">
      {/* Десктопная версия */}
      <div className="hidden lg:block">
        <TopBar />
        <Header />
        {breadcrumbs && <Breadcrumbs items={breadcrumbs} />}
      </div>

      {/* Мобильная версия */}
      <div className="lg:hidden">
        <MobileHeader 
          title={title} 
          showBack={showBack} 
          onBack={onBack} 
        />
      </div>

      {/* Основной контент */}
      <main className="pb-20 lg:pb-0">
        {children}
      </main>

      {/* Подвал */}
      <Footer />

      {/* Мобильная навигация */}
      <MobileNavigation />
    </div>
  )
}
```

---

## 🔧 Общие хуки

### **8. useAuth (Аутентификация)**
```typescript
// shared/hooks/useAuth.ts
import { useAuth as useClerkAuth, useUser } from "@clerk/nextjs"

export function useAuth() {
  const { isAuthenticated, isLoading, signOut } = useClerkAuth()
  const { user } = useUser()

  return {
    isAuthenticated,
    isLoading,
    user,
    signOut
  }
}
```

### **9. useCart (Корзина)**
```typescript
// shared/hooks/useCart.ts
import { useCartStore } from "@/entities/cart/store"

export function useCart() {
  const { items, totalItems, totalPrice, addToCart, removeFromCart } = useCartStore()

  return {
    items,
    totalItems,
    totalPrice,
    addToCart,
    removeFromCart
  }
}
```

---

## 📊 Статистика общих компонентов

### **Навигационные компоненты**: 3
- TopBar, Header, Breadcrumbs

### **Компоненты подвала**: 1
- Footer

### **Мобильные компоненты**: 2
- MobileHeader, MobileNavigation

### **Компоненты раскладки**: 1
- PageLayout

### **Общие хуки**: 2
- useAuth, useCart

**Общее количество**: 9 общих компонентов

---

## 🔗 Использование в страницах

### **Страницы с TopBar и Header**
- Все страницы веб-приложения

### **Страницы с Breadcrumbs**
- Каталог товаров, Магазины, Акции, Оформление заказа, О нас, Мои заказы, Возвраты, Доставка и оплата

### **Страницы с мобильными компонентами**
- Все страницы (адаптивная версия)

---

## 🚀 Рекомендации по использованию

### **Для разработчиков**
1. Используйте `PageLayout` как основу для всех страниц
2. Импортируйте общие компоненты из `shared/ui/`
3. Используйте общие хуки для состояния

### **Для дизайнеров**
1. Все компоненты используют дизайн-токены из [28_Design_Tokens_Reference.md](28_Design_Tokens_Reference.md)
2. Компоненты адаптивны и работают на всех устройствах
3. Следуйте принципам из [05_Design_System.md](05_Design_System.md)

### **Для менеджеров**
1. Общие компоненты обеспечивают консистентность UX
2. Упрощают поддержку и обновления
3. Ускоряют разработку новых страниц

---

*Последнее обновление: Декабрь 2024*
*Версия справочника: 1.0*
