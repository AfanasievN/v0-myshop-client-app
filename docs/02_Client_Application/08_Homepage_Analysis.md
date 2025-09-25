# Анализ главной страницы маркетплейса

## Обзор дизайна

Главная страница маркетплейса выполнена в современном стиле с использованием дизайн-токенов shadcn/ui и Tailwind CSS. Основные цвета: primary (оранжевый) для CTA элементов и green для успешных операций. Дизайн адаптивный с четким разделением на десктопную и мобильную версии.

## Связанные документы

### 🏗️ **Архитектура**
- [Архитектура приложения](01_App_Architecture.md) - Общая архитектура и FSD
- [Структура веб-приложения](06_Web_Application_Structure.md) - Навигационная структура
- [API интеграция](03_API_Integration.md) - Backend интеграция
- [Общие компоненты](29_Common_Components_Reference.md) - Переиспользуемые компоненты

### 🔗 **Связанные страницы**
- [Каталог (pop-up)](09_Catalog_Popup_Analysis.md) - Всплывающий каталог из хедера
- [Страница товара](10_Product_Page_Reviews_Analysis.md) - Переход к товару из карточек
- [Корзина](11_Cart_Page_Analysis.md) - Переход в корзину из хедера
- [Каталог товаров](12_Catalog_Page_Analysis.md) - Переход к полному каталогу
- [Магазины](13_Store_Page_Analysis.md) - Переход к списку магазинов
- [Акции](14_Promotions_Page_Analysis.md) - Переход к промо-акциям
- [Авторизация](15_Auth_Popup_Analysis.md) - Вход/регистрация из хедера

### 🛍️ **Пользовательские сценарии**
- [Оформление заказа](16_Order_Placement_Page_Analysis.md) - Процесс покупки
- [Мои заказы](19_My_Orders_Page_Analysis.md) - Управление заказами
- [Возвраты](20_Returns_Page_Analysis.md) - Возврат товаров

## Структура страницы

### 1. Верхняя панель (Top Bar)
**Цвет**: `bg-muted` (приглушенный серый фон)
**Элементы**:
- Выбор языка: "Русский"
- Выбор валюты: "MDL"
- Кнопка редактирования

**Общий компонент**: [TopBar](29_Common_Components_Reference.md#1-topbar-верхняя-панель)

**Компонент**:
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
  );
}
```

### 2. Основной заголовок (Header)
**Цвет**: `bg-primary` (основной бренд-цвет)
**Элементы**:
- Логотип "shop" с розовым сердцем
- Выпадающий каталог "Каталог"
- Поисковая строка "Я ищу..."
- Иконки: Профиль, Избранное, Корзина (с счетчиком)

**Общий компонент**: [Header](29_Common_Components_Reference.md#2-header-основной-заголовок)

**Компонент**:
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
import { Search, Heart, ShoppingCart, User, Menu } from "lucide-react"
import { useCartStore } from "@/entities/cart/store"
import { useAuth } from "@clerk/clerk-react"

export function Header() {
  const { items } = useCartStore()
  const { isSignedIn, user } = useAuth()
  const cartItemsCount = items.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <header className="bg-lime-500 text-white">
      <div className="container mx-auto flex items-center justify-between py-4">
        <div className="flex items-center space-x-6">
          <Logo />
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="text-white hover:bg-lime-600">
                <Menu className="w-4 h-4 mr-2" />
                Каталог
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem>Электроника</DropdownMenuItem>
              <DropdownMenuItem>Одежда</DropdownMenuItem>
              <DropdownMenuItem>Дом и сад</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
        
        <div className="flex-1 max-w-2xl mx-8">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <Input 
              placeholder="Я ищу..." 
              className="pl-10 bg-white text-black"
            />
          </div>
        </div>
        
        <div className="flex items-center space-x-4">
          {isSignedIn ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="text-white hover:bg-lime-600">
                  <User className="w-4 h-4 mr-2" />
                  {user?.firstName}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem>Профиль</DropdownMenuItem>
                <DropdownMenuItem>Заказы</DropdownMenuItem>
                <DropdownMenuItem>Выйти</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Button variant="ghost" className="text-white hover:bg-lime-600">
              <User className="w-4 h-4 mr-2" />
              Войти
            </Button>
          )}
          
          <Button variant="ghost" className="text-white hover:bg-lime-600">
            <Heart className="w-4 h-4" />
          </Button>
          
          <Button variant="ghost" className="text-white hover:bg-lime-600 relative">
            <ShoppingCart className="w-4 h-4" />
            {cartItemsCount > 0 && (
              <Badge className="absolute -top-2 -right-2 bg-orange-500 text-white">
                {cartItemsCount}
              </Badge>
            )}
          </Button>
        </div>
      </div>
    </header>
  );
}
```

### 3. Главный баннер (Hero Banner)
**Элементы**:
- Большой серый прямоугольник (плейсхолдер)
- Навигационные точки внизу
- Стрелки навигации по бокам

**Компонент**:
```typescript
// widgets/hero-banner/ui/HeroBanner.tsx
import { Button } from "@/shared/ui/button"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { useState } from "react"

export function HeroBanner() {
  const [currentSlide, setCurrentSlide] = useState(0)
  
  const slides = [
    { id: 1, title: "Новогодние скидки до 50%", image: "/banner1.jpg" },
    { id: 2, title: "Новинки электроники", image: "/banner2.jpg" },
    { id: 3, title: "Бесплатная доставка", image: "/banner3.jpg" }
  ]

  return (
    <div className="relative bg-muted h-96 rounded-lg overflow-hidden">
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-muted-foreground text-xl">{slides[currentSlide]?.title}</div>
      </div>
      
      {/* Навигационные стрелки */}
      <Button 
        variant="ghost" 
        size="icon"
        className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30"
        onClick={() => setCurrentSlide(prev => prev > 0 ? prev - 1 : slides.length - 1)}
      >
        <ChevronLeft className="w-8 h-8" />
      </Button>
      <Button 
        variant="ghost" 
        size="icon"
        className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30"
        onClick={() => setCurrentSlide(prev => prev < slides.length - 1 ? prev + 1 : 0)}
      >
        <ChevronRight className="w-8 h-8" />
      </Button>
      
      {/* Индикаторы */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
        {slides.map((_, index) => (
          <button
            key={index}
            className={`w-2 h-2 rounded-full transition-colors ${
              index === currentSlide ? 'bg-primary' : 'bg-background'
            }`}
            onClick={() => setCurrentSlide(index)}
          />
        ))}
      </div>
    </div>
  );
}
```

### 4. Секции товаров

#### 4.1 Рекомендованные товары
**Заголовок**: "Рекомендованое" + "Посмотреть все"
**Структура карточки товара**:
- Изображение товара
- Розовый бейдж скидки "-20%"
- Иконки: Сердце, Весы, Корзина
- Название товара
- Цена (текущая и зачеркнутая)
- Рассрочка "от 450 MDL / мес."
- Рейтинг (звезды + количество отзывов)
- Кнопка "В корзину" (лайм-зеленая)

**Компонент карточки товара**:
```typescript
// features/product-card/ui/ProductCard.tsx
interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Card className="group hover:shadow-lg transition-shadow">
      <CardContent className="p-4">
        <div className="relative">
          <img 
            src={product.image} 
            alt={product.name}
            className="w-full h-48 object-cover rounded-lg"
          />
          
          {/* Бейдж скидки */}
          {product.discount && (
            <Badge className="absolute top-2 left-2 bg-pink-500">
              -{product.discount}%
            </Badge>
          )}
          
          {/* Иконки действий */}
          <div className="absolute top-2 right-2 flex flex-col space-y-1">
            <Button size="sm" variant="ghost" className="h-8 w-8 p-0">
              <Heart className="h-4 w-4" />
            </Button>
            <Button size="sm" variant="ghost" className="h-8 w-8 p-0">
              <Scale className="h-4 w-4" />
            </Button>
            <Button size="sm" variant="ghost" className="h-8 w-8 p-0">
              <ShoppingCart className="h-4 w-4" />
            </Button>
          </div>
        </div>
        
        <div className="mt-4">
          <h3 className="font-medium text-sm line-clamp-2">
            {product.name}
          </h3>
          
          <div className="mt-2">
            <div className="flex items-center space-x-2">
              <span className="text-lg font-bold">{product.price} MDL</span>
              {product.originalPrice && (
                <span className="text-sm text-gray-500 line-through">
                  {product.originalPrice} MDL
                </span>
              )}
            </div>
            
            <p className="text-xs text-gray-600 mt-1">
              от {product.installment} MDL / мес.
            </p>
          </div>
          
          <div className="flex items-center space-x-1 mt-2">
            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
            <span className="text-sm">{product.rating}</span>
            <span className="text-xs text-gray-500">
              ({product.reviewsCount} отзывов)
            </span>
          </div>
          
          <Button className="w-full mt-3 bg-lime-500 hover:bg-lime-600">
            В корзину
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
```

#### 4.2 Промо-баннер "Скидки до 50%"
**Цвет**: Фиолетовый и оранжевый градиент
**Элементы**:
- Заголовок "Скидки до 50% на крупную и мелкую бытовую технику"
- Кнопка "Перейти"
- Превью товаров справа

**Компонент**:
```typescript
// widgets/promo-banner/ui/PromoBanner.tsx
export function PromoBanner() {
  return (
    <div className="bg-gradient-to-r from-purple-600 to-orange-500 text-white p-8 rounded-lg">
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <h2 className="text-2xl font-bold mb-4">
            Скидки до 50% на крупную и мелкую бытовую технику
          </h2>
          <Button className="bg-white text-purple-600 hover:bg-gray-100">
            Перейти
          </Button>
        </div>
        
        <div className="flex space-x-4">
          {/* Превью товаров */}
          {promoProducts.map((product) => (
            <div key={product.id} className="w-20 h-20 bg-white rounded-lg p-2">
              <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
```

### 5. Подарочные карты
**Цвет**: Фиолетовый фон
**Элементы**:
- Заголовок "Подарочные карты"
- Три карточки по 1000 MDL
- Кнопка "Оформить"

**Компонент**:
```typescript
// widgets/gift-cards/ui/GiftCards.tsx
export function GiftCards() {
  return (
    <div className="bg-purple-600 text-white p-6 rounded-lg">
      <h3 className="text-xl font-bold mb-4">Подарочные карты</h3>
      
      <div className="flex space-x-4 mb-6">
        {[1000, 1000, 1000].map((amount, index) => (
          <div key={index} className="bg-white text-purple-600 p-4 rounded-lg text-center">
            <div className="text-2xl font-bold">{amount} MDL</div>
          </div>
        ))}
      </div>
      
      <Button className="bg-purple-700 hover:bg-purple-800">
        Оформить
      </Button>
    </div>
  );
}
```

### 6. Популярные категории
**Сетка**: 5x2 (10 категорий)
**Категории**:
- Смартфоны, Умные часы, Компьютеры, Ноутбуки, Планшеты
- Телевизоры, Аудио техника, Фото и видео, Бытовая техника, Игровые консоли

**Компонент**:
```typescript
// widgets/categories-grid/ui/CategoriesGrid.tsx
const categories = [
  { name: 'Смартфоны', icon: Smartphone, href: '/catalog/smartphones' },
  { name: 'Умные часы', icon: Watch, href: '/catalog/smartwatches' },
  { name: 'Компьютеры', icon: Monitor, href: '/catalog/computers' },
  { name: 'Ноутбуки', icon: Laptop, href: '/catalog/laptops' },
  { name: 'Планшеты', icon: Tablet, href: '/catalog/tablets' },
  { name: 'Телевизоры', icon: Tv, href: '/catalog/tvs' },
  { name: 'Аудио техника', icon: Headphones, href: '/catalog/audio' },
  { name: 'Фото и видео', icon: Camera, href: '/catalog/photo-video' },
  { name: 'Бытовая техника', icon: Home, href: '/catalog/appliances' },
  { name: 'Игровые консоли', icon: Gamepad2, href: '/catalog/gaming' },
];

export function CategoriesGrid() {
  return (
    <div className="grid grid-cols-5 gap-4">
      {categories.map((category) => (
        <Link
          key={category.name}
          to={category.href}
          className="flex flex-col items-center p-4 hover:bg-gray-50 rounded-lg transition-colors"
        >
          <category.icon className="h-8 w-8 mb-2" />
          <span className="text-xs text-center">{category.name}</span>
        </Link>
      ))}
    </div>
  );
}
```

### 7. Магазины
**Структура карточки магазина**:
- Логотип бренда
- Название магазина
- Категория
- Иконка избранного
- Превью товаров

**Компонент**:
```typescript
// widgets/store-card/ui/StoreCard.tsx
export function StoreCard({ store }: { store: Store }) {
  return (
    <Card className="hover:shadow-lg transition-shadow">
      <CardContent className="p-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <img src={store.logo} alt={store.name} className="h-12 w-12" />
            <div>
              <h3 className="font-semibold">{store.name}</h3>
              <p className="text-sm text-gray-600">{store.category}</p>
            </div>
          </div>
          <Button variant="ghost" size="sm">
            <Heart className="h-4 w-4" />
          </Button>
        </div>
        
        <div className="flex space-x-2">
          {store.featuredProducts.map((product) => (
            <img
              key={product.id}
              src={product.image}
              alt={product.name}
              className="w-16 h-16 object-cover rounded"
            />
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
```

## Мобильная версия

### Особенности мобильного дизайна

#### 1. Верхняя панель
- Статус-бар с временем и батареей
- Локация "Казань" с кнопкой редактирования
- Оранжевая кнопка гамбургер-меню
- Поисковая строка по центру

#### 2. Горизонтальная прокрутка
Все секции товаров используют горизонтальную прокрутку:
```typescript
// widgets/horizontal-scroll/ui/HorizontalScroll.tsx
export function HorizontalScroll({ children }: { children: React.ReactNode }) {
  return (
    <div className="overflow-x-auto scrollbar-hide">
      <div className="flex space-x-4 pb-4" style={{ width: 'max-content' }}>
        {children}
      </div>
    </div>
  );
}
```

#### 3. Нижняя навигация
**Фиксированная панель** с 5 иконками:
- Главная (дом)
- Каталог (меню)
- Продать (человек)
- Избранное (сердце с бейджем "1")
- Корзина (корзина с бейджем "2")

**Компонент**:
```typescript
// widgets/bottom-nav/ui/BottomNav.tsx
export function BottomNav() {
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200">
      <div className="flex justify-around py-2">
        <NavItem icon={Home} label="Главная" active />
        <NavItem icon={Menu} label="Каталог" />
        <NavItem icon={User} label="Продать" />
        <NavItem icon={Heart} label="Избранное" badge={1} />
        <NavItem icon={ShoppingCart} label="Корзина" badge={2} />
      </div>
    </div>
  );
}
```

### 4. Адаптивные секции

#### Секция "Рекомендованные"
- iPhone 13 (256 GB) - скидка 10%
- Nespresso кофемашина - скидка 10%
- Ручка - скидка 10%

#### Секция "Это может вам понравиться"
- Наушники (скидка 20%)
- Беспроводные наушники (скидка 10%)
- Утюг, лампа, книга, фильтр для воды
- Краска для волос (скидка 10%)
- Чайник, свеча (скидка 20%)
- Баскетбольный мяч (скидка 20%)
- Кресло (скидка 10%)
- Умный дом, звездный светильник (скидка 10%)

## FSD Архитектура для главной страницы

```
pages/home/
├── ui/
│   ├── HomePage.tsx
│   └── HomePageMobile.tsx
├── model/
│   ├── homeStore.ts
│   └── homeApi.ts
└── lib/
    └── homeUtils.ts

widgets/
├── header/
│   ├── ui/
│   │   ├── Header.tsx
│   │   ├── TopBar.tsx
│   │   ├── SearchBar.tsx
│   │   └── UserActions.tsx
│   └── model/
│       └── headerStore.ts
├── hero-banner/
│   ├── ui/
│   │   ├── HeroBanner.tsx
│   │   └── BannerCarousel.tsx
│   └── model/
│       └── bannerStore.ts
├── product-grid/
│   ├── ui/
│   │   ├── ProductGrid.tsx
│   │   ├── ProductCard.tsx
│   │   └── ProductList.tsx
│   └── model/
│       └── productStore.ts
├── categories-grid/
│   ├── ui/
│   │   ├── CategoriesGrid.tsx
│   │   └── CategoryItem.tsx
│   └── model/
│       └── categoriesStore.ts
├── promo-banner/
│   ├── ui/
│   │   └── PromoBanner.tsx
│   └── model/
│       └── promoStore.ts
├── gift-cards/
│   ├── ui/
│   │   └── GiftCards.tsx
│   └── model/
│       └── giftCardsStore.ts
├── stores-section/
│   ├── ui/
│   │   ├── StoresSection.tsx
│   │   └── StoreCard.tsx
│   └── model/
│       └── storesStore.ts
├── bottom-nav/
│   ├── ui/
│   │   └── BottomNav.tsx
│   └── model/
│       └── bottomNavStore.ts
└── footer/
    ├── ui/
    │   ├── Footer.tsx
    │   ├── FooterLinks.tsx
    │   └── AppDownload.tsx
    └── model/
        └── footerStore.ts

features/
├── product-card/
│   ├── ui/
│   │   ├── ProductCard.tsx
│   │   ├── ProductImage.tsx
│   │   ├── ProductPrice.tsx
│   │   ├── ProductRating.tsx
│   │   └── ProductActions.tsx
│   ├── model/
│   │   ├── productCardStore.ts
│   │   └── productCardApi.ts
│   └── lib/
│       └── productCardUtils.ts
├── add-to-cart/
│   ├── ui/
│   │   ├── AddToCartButton.tsx
│   │   └── CartCounter.tsx
│   ├── model/
│   │   └── cartStore.ts
│   └── lib/
│       └── cartUtils.ts
├── favorites/
│   ├── ui/
│   │   ├── FavoritesButton.tsx
│   │   └── FavoritesCounter.tsx
│   ├── model/
│   │   └── favoritesStore.ts
│   └── lib/
│       └── favoritesUtils.ts
├── search/
│   ├── ui/
│   │   ├── SearchBar.tsx
│   │   ├── SearchSuggestions.tsx
│   │   └── SearchHistory.tsx
│   ├── model/
│   │   ├── searchStore.ts
│   │   └── searchApi.ts
│   └── lib/
│       └── searchUtils.ts
└── compare/
    ├── ui/
    │   ├── CompareButton.tsx
    │   └── CompareCounter.tsx
    ├── model/
    │   └── compareStore.ts
    └── lib/
        └── compareUtils.ts

entities/
├── product/
│   ├── ui/
│   │   ├── ProductImage.tsx
│   │   ├── ProductInfo.tsx
│   │   └── ProductPrice.tsx
│   ├── model/
│   │   ├── productStore.ts
│   │   └── productApi.ts
│   ├── lib/
│   │   └── productUtils.ts
│   └── types/
│       └── product.ts
├── store/
│   ├── ui/
│   │   ├── StoreCard.tsx
│   │   └── StoreInfo.tsx
│   ├── model/
│   │   ├── storeStore.ts
│   │   └── storeApi.ts
│   ├── lib/
│   │   └── storeUtils.ts
│   └── types/
│       └── store.ts
├── category/
│   ├── ui/
│   │   ├── CategoryCard.tsx
│   │   └── CategoryList.tsx
│   ├── model/
│   │   ├── categoryStore.ts
│   │   └── categoryApi.ts
│   ├── lib/
│   │   └── categoryUtils.ts
│   └── types/
│       └── category.ts
└── user/
    ├── ui/
    │   ├── UserProfile.tsx
    │   └── UserMenu.tsx
    ├── model/
    │   ├── userStore.ts
    │   └── userApi.ts
    ├── lib/
    │   └── userUtils.ts
    └── types/
        └── user.ts

shared/
├── ui/
│   ├── button/
│   ├── card/
│   ├── badge/
│   ├── input/
│   └── modal/
├── lib/
│   ├── utils.ts
│   ├── cn.ts
│   └── constants.ts
├── api/
│   ├── base.ts
│   ├── products.ts
│   ├── stores.ts
│   └── categories.ts
├── config/
│   ├── env.ts
│   └── routes.ts
└── types/
    ├── common.ts
    ├── api.ts
    └── navigation.ts
```

## Zustand Stores для главной страницы

### Store для продуктов
```typescript
// entities/product/store/useProductStore.ts
import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { supabase } from '@/shared/api/supabase'

interface ProductStore {
  products: Product[]
  recommendedProducts: Product[]
  loading: boolean
  error: string | null
  fetchProducts: (filters?: ProductFilters) => Promise<void>
  fetchRecommendedProducts: () => Promise<void>
  addToFavorites: (productId: string) => Promise<void>
  removeFromFavorites: (productId: string) => Promise<void>
}

export const useProductStore = create<ProductStore>()(
  persist(
    (set, get) => ({
      products: [],
      recommendedProducts: [],
      loading: false,
      error: null,

      fetchProducts: async (filters) => {
        set({ loading: true, error: null })
        
        try {
          let query = supabase
            .from('products')
            .select(`
              *,
              categories (
                id,
                name,
                slug
              ),
              product_images (
                id,
                url,
                alt_text
              )
            `)
          
          if (filters?.category) {
            query = query.eq('category_id', filters.category)
          }
          
          if (filters?.search) {
            query = query.or(`title.ilike.%${filters.search}%,description.ilike.%${filters.search}%`)
          }
          
          const { data, error } = await query
          
          if (error) throw error
          
          set({ products: data || [], loading: false })
        } catch (error: any) {
          set({ error: error.message, loading: false })
        }
      },

      fetchRecommendedProducts: async () => {
        set({ loading: true, error: null })
        
        try {
          const { data, error } = await supabase
            .from('products')
            .select(`
              *,
              categories (
                id,
                name,
                slug
              ),
              product_images (
                id,
                url,
                alt_text
              )
            `)
            .eq('is_recommended', true)
            .limit(8)
          
          if (error) throw error
          
          set({ recommendedProducts: data || [], loading: false })
        } catch (error: any) {
          set({ error: error.message, loading: false })
        }
      },

      addToFavorites: async (productId) => {
        try {
          const { error } = await supabase
            .from('user_favorites')
            .insert({ product_id: productId })
          
          if (error) throw error
        } catch (error) {
          console.error('Error adding to favorites:', error)
        }
      },

      removeFromFavorites: async (productId) => {
        try {
          const { error } = await supabase
            .from('user_favorites')
            .delete()
            .eq('product_id', productId)
          
          if (error) throw error
        } catch (error) {
          console.error('Error removing from favorites:', error)
        }
      }
    }),
    {
      name: 'product-store',
      partialize: (state) => ({ 
        products: state.products,
        recommendedProducts: state.recommendedProducts 
      }),
    }
  )
)
```

### Store для корзины
```typescript
// entities/cart/store/useCartStore.ts
import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { supabase } from '@/shared/api/supabase'

interface CartStore {
  items: CartItem[]
  loading: boolean
  addToCart: (item: CartItem) => Promise<void>
  removeFromCart: (productId: string) => Promise<void>
  updateQuantity: (productId: string, quantity: number) => Promise<void>
  clearCart: () => Promise<void>
  getTotalPrice: () => number
  getItemsCount: () => number
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      loading: false,

      addToCart: async (item) => {
        set({ loading: true })
        
        try {
          const { error } = await supabase
            .from('cart_items')
            .insert(item)
          
          if (error) throw error
          
          set((state) => ({
            items: [...state.items, item],
            loading: false,
          }))
        } catch (error) {
          set({ loading: false })
          throw error
        }
      },

      removeFromCart: async (productId) => {
        set({ loading: true })
        
        try {
          const { error } = await supabase
            .from('cart_items')
            .delete()
            .eq('product_id', productId)
          
          if (error) throw error
          
          set((state) => ({
            items: state.items.filter((item) => item.product_id !== productId),
            loading: false,
          }))
        } catch (error) {
          set({ loading: false })
          throw error
        }
      },

      updateQuantity: async (productId, quantity) => {
        set({ loading: true })
        
        try {
          const { error } = await supabase
            .from('cart_items')
            .update({ quantity })
            .eq('product_id', productId)
          
          if (error) throw error
          
          set((state) => ({
            items: state.items.map((item) =>
              item.product_id === productId ? { ...item, quantity } : item
            ),
            loading: false,
          }))
        } catch (error) {
          set({ loading: false })
          throw error
        }
      },

      clearCart: async () => {
        set({ loading: true })
        
        try {
          const { error } = await supabase
            .from('cart_items')
            .delete()
            .neq('id', '00000000-0000-0000-0000-000000000000')
          
          if (error) throw error
          
          set({ items: [], loading: false })
        } catch (error) {
          set({ loading: false })
          throw error
        }
      },

      getTotalPrice: () => {
        const { items } = get()
        return items.reduce((total, item) => total + (item.price * item.quantity), 0)
      },

      getItemsCount: () => {
        const { items } = get()
        return items.reduce((total, item) => total + item.quantity, 0)
      }
    }),
    {
      name: 'cart-store',
    }
  )
)
```

## Состояния и интерактивность

### Состояния загрузки
```typescript
// widgets/product-grid/ui/ProductGrid.tsx
export function ProductGrid() {
  const { products, loading, error } = useProductStore();

  if (loading) {
    return <ProductGridSkeleton />;
  }

  if (error) {
    return <ProductGridError error={error} />;
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
```

### Анимации и переходы
```typescript
// features/product-card/ui/ProductCard.tsx
import { motion } from 'framer-motion';

export function ProductCard({ product }: ProductCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.2 }}
    >
      <Card className="group hover:shadow-lg transition-shadow">
        {/* Содержимое карточки */}
      </Card>
    </motion.div>
  );
}
```

## Интеграция с бэкендом

### API endpoints
```typescript
// shared/api/products.ts
export const productsApi = {
  getRecommended: () => api.get<Product[]>('/products/recommended'),
  getBestsellers: () => api.get<Product[]>('/products/bestsellers'),
  getOnSale: () => api.get<Product[]>('/products/on-sale'),
  getRecentlyViewed: () => api.get<Product[]>('/products/recently-viewed'),
  getByCategory: (categoryId: string) => api.get<Product[]>(`/products/category/${categoryId}`),
};
```

### Zustand stores
```typescript
// entities/product/model/productStore.ts
import { create } from 'zustand';

interface ProductStore {
  products: Product[];
  loading: boolean;
  error: string | null;
  fetchProducts: () => Promise<void>;
  addToCart: (productId: string) => void;
  toggleFavorite: (productId: string) => void;
}

export const useProductStore = create<ProductStore>((set, get) => ({
  products: [],
  loading: false,
  error: null,
  
  fetchProducts: async () => {
    set({ loading: true, error: null });
    try {
      const products = await productsApi.getRecommended();
      set({ products, loading: false });
    } catch (error) {
      set({ error: error.message, loading: false });
    }
  },
  
  addToCart: (productId) => {
    // Логика добавления в корзину
  },
  
  toggleFavorite: (productId) => {
    // Логика добавления в избранное
  },
}));
```

## SEO и производительность

### Мета-теги
```typescript
// pages/home/ui/HomePage.tsx
import { Helmet } from 'react-helmet-async';

export function HomePage() {
  return (
    <>
      <Helmet>
        <title>Главная - My Shop | Интернет-магазин</title>
        <meta name="description" content="Лучшие товары по выгодным ценам. Быстрая доставка по всей стране." />
        <meta property="og:title" content="My Shop - Интернет-магазин" />
        <meta property="og:description" content="Широкий ассортимент товаров с быстрой доставкой" />
        <meta property="og:image" content="/og-image.jpg" />
      </Helmet>
      
      <div className="min-h-screen">
        <Header />
        <HeroBanner />
        <RecommendedProducts />
        <PromoBanner />
        <CategoriesGrid />
        <StoresSection />
        <Footer />
      </div>
    </>
  );
}
```

### Lazy loading
```typescript
// widgets/product-grid/ui/ProductGrid.tsx
import { lazy, Suspense } from 'react';

const ProductCard = lazy(() => import('@/features/product-card/ui/ProductCard'));

export function ProductGrid() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {products.map((product) => (
        <Suspense key={product.id} fallback={<ProductCardSkeleton />}>
          <ProductCard product={product} />
        </Suspense>
      ))}
    </div>
  );
}
```

Этот анализ главной страницы обеспечивает полное понимание структуры, компонентов и функциональности, необходимых для реализации современного маркетплейса с адаптивным дизайном.
