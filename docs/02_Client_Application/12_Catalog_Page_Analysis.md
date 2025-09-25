# Анализ страницы каталога (второй уровень)

## Обзор страницы

**Страница каталога смартфонов** - это основная страница категории товаров с расширенными возможностями фильтрации, сортировки и отображения товаров. Страница демонстрирует современный подход к e-commerce с адаптивным дизайном и интуитивным пользовательским интерфейсом.

## Связанные документы

### 🏗️ **Архитектура**
- [Архитектура приложения](01_App_Architecture.md) - Общая архитектура и FSD
- [Структура веб-приложения](06_Web_Application_Structure.md) - Навигационная структура
- [API интеграция](03_API_Integration.md) - Backend интеграция
- [Общие компоненты](29_Common_Components_Reference.md) - Переиспользуемые компоненты

### 🔗 **Связанные страницы**
- [Главная страница](08_Homepage_Analysis.md) - Переход с главной
- [Каталог (pop-up)](09_Catalog_Popup_Analysis.md) - Всплывающий каталог
- [Страница товара](10_Product_Page_Reviews_Analysis.md) - Переход к товару
- [Корзина](11_Cart_Page_Analysis.md) - Добавление в корзину

## Структура страницы

### 🖥️ **Десктопная версия**

#### **1. Шапка сайта**
**Общие компоненты**: [TopBar](29_Common_Components_Reference.md#1-topbar-верхняя-панель) + [Header](29_Common_Components_Reference.md#2-header-основной-заголовок)

- **Верхняя панель**: Зеленая полоса с ссылками "Акции", "О нас", "Доставка и оплата", "Легкий возврат"
- **Основная шапка**: 
  - Логотип "my shop" (розовый "my" + зеленый "shop")
  - Кнопка "Каталог" с выпадающим меню
  - Поисковая строка с иконкой лупы
  - Иконки: "Мой профиль", "Избранное" (2), "Корзина" (3)

#### **2. Навигационные элементы**
**Общий компонент**: [Breadcrumbs](29_Common_Components_Reference.md#3-breadcrumbs-хлебные-крошки)

- **Хлебные крошки**: "Главная / Электроника / Смартфоны"
- **Заголовок страницы**: "Смартфоны" + счетчик "3 222 товаров"

#### **3. Карусель популярных товаров**
- Горизонтальная прокрутка с товарами:
  - iPhone 11 Pro 256 GB
  - Samsung Galaxy S20
  - Xiaomi Mi10
  - Чехлы и стекла
  - Внешние аккумуляторы
  - Зарядные устройства

#### **4. Левая панель фильтров**
- **Категории**: Иерархический список с подкатегориями
- **Скидка от MyShop**: Переключатель
- **Цена**: Слайдер от 1,000 до 100,000 лей
- **Доступно в рассрочку**: Переключатель
- **Бренды**: Чекбоксы (Apple, Samsung, Xiaomi, LG, One Plus, Sony, ZTE, Meizu, Pixel, +23)
- **Память**: Чекбоксы (16GB, 32GB, 64GB, 128GB, 256GB, 512GB)
- **Диагональ экрана**: Слайдер от 4" до 6.5"
- **Цвет**: Палитра цветов (красный, оранжевый, желтый, зеленый, синий, фиолетовый, черный, белый, серый)

#### **5. Основная область товаров**
- **Панель управления**: 
  - Сортировка "Популярные"
  - Переключатель вида (сетка/список)
- **Сетка товаров**: 4 колонки, 7 рядов (28 товаров)
- **Карточка товара**:
  - Бейдж скидки "-75%" (розовый круг)
  - Иконки сравнения, статистики, избранного
  - Изображение товара
  - Название товара
  - Рейтинг 4-5 звезд
  - Цена: 1,245 лей (зачеркнутая +245 лей)
  - Рассрочка: "от 450 лей/мес"
  - Кнопка "В корзину" (желто-зеленая)

#### **6. Пагинация и управление**
- Навигация: "Назад 1 2 3 4 5 Вперед"
- Кнопка "Показать ещё"
- Счетчик: "Просмотрено 80 из 250 товаров"

#### **7. Дополнительные секции**
- **"Вместе с этим берут"**: Рекомендуемые товары
- **"Недавно просмотренные"**: Горизонтальная прокрутка
- **Футер**: Информация о компании, ссылки, социальные сети

### 📱 **Мобильная версия**

#### **1. Шапка**
- Статус-бар мобильного устройства
- Поисковая строка с иконкой лупы и меню
- Хлебные крошки: "Главная / Электроника / Смартфоны"

#### **2. Заголовок и навигация**
- "Смартфоны" - основной заголовок
- Популярные категории: iPhone 11 Pro 256 GB, Samsung Galaxy S20
- Переключатель вида (сетка/список)
- Сортировка "Популярные"

#### **3. Сетка товаров**
- **2 колонки** (адаптивная сетка)
- **Карточка товара**:
  - Бейдж скидки "-10%", "-12%"
  - Изображение товара
  - Название: "Dual Shock 4 Gen (Red) wireless..."
  - Рейтинг 5 звезд + "15 отзывов"
  - Цена: "1 245 лей"
  - Рассрочка: "от 249 лей/мес"
  - Кнопка "В корзину" (зеленая)
  - Иконка избранного (сердце)

#### **4. Пагинация**
- "Назад 1 2 3 ... 9 Вперед"
- "Просмотрено 90 из 255 товаров"

#### **5. Дополнительные секции**
- "Вместе с этим берут"
- "Просмотренные"
- Футер с логотипом и ссылками
- Нижняя навигация: Главная, Каталог, Профиль, Избранное, Корзина

### 🔧 **Модальные окна фильтров (мобильная версия)**

#### **1. Основное окно фильтров**
- **Заголовок**: "Фильтры" с кнопкой закрытия
- **Счетчик**: "Выбрано 5" + кнопка "Сбросить"
- **Список фильтров**:
  - Категории (с подкатегориями)
  - Скидка от My Shop (переключатель)
  - Цена (стрелка)
  - Доступно в рассрочку (переключатель)
  - Бренды (стрелка)
  - Память (стрелка)
  - Диагональ (стрелка)
  - Цвет (стрелка)
- **Кнопки**: "Все фильтры", "Показать 324 товара"

#### **2. Фильтр категорий**
- **Заголовок**: "Категории" с навигацией
- **Список**: Радиокнопки для выбора категории
- **Кнопка**: "Применить"

#### **3. Фильтр цены**
- **Заголовок**: "Цена" с навигацией
- **Слайдер**: Горизонтальный слайдер диапазона цен
- **Поля ввода**: "1 020" - "100 000"
- **Кнопка**: "Применить"

#### **4. Фильтр брендов**
- **Заголовок**: "Бренды" с навигацией
- **Поиск**: Строка поиска брендов
- **Список**: Чекбоксы с алфавитным списком
- **Кнопка**: "Применить"

#### **5. Фильтр диагонали**
- **Заголовок**: "Диагональ" с навигацией
- **Поля ввода**: "4.5''", "5.5''", "7.8''"
- **Кнопка**: "Применить"

#### **6. Фильтр цвета**
- **Заголовок**: "Цвет" с навигацией
- **Список**: Радиокнопки с цветовыми образцами
- **Кнопка**: "Применить"

## Компоненты и архитектура

### 🏗️ **FSD Архитектура**

#### **Pages Layer**
```typescript
// pages/CatalogPage
interface CatalogPageProps {
  category: string;
  filters: FilterState;
  sortBy: SortOption;
  viewMode: 'grid' | 'list';
}
```

#### **Widgets Layer**
```typescript
// widgets/CatalogFilters
interface CatalogFiltersProps {
  filters: FilterState;
  onFilterChange: (filters: FilterState) => void;
  onReset: () => void;
}

// widgets/ProductGrid
interface ProductGridProps {
  products: Product[];
  viewMode: 'grid' | 'list';
  loading: boolean;
  onProductClick: (product: Product) => void;
}

// widgets/CatalogHeader
interface CatalogHeaderProps {
  category: string;
  productCount: number;
  sortBy: SortOption;
  onSortChange: (sort: SortOption) => void;
  onViewModeChange: (mode: 'grid' | 'list') => void;
}
```

#### **Features Layer**
```typescript
// features/ProductFiltering
interface FilterState {
  categories: string[];
  priceRange: [number, number];
  brands: string[];
  memory: string[];
  screenSize: [number, number];
  colors: string[];
  discount: boolean;
  installment: boolean;
}

// features/ProductSorting
type SortOption = 'popular' | 'price-asc' | 'price-desc' | 'rating' | 'newest';

// features/ProductPagination
interface PaginationState {
  currentPage: number;
  totalPages: number;
  itemsPerPage: number;
  totalItems: number;
}
```

#### **Entities Layer**
```typescript
// entities/Product
interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  discount?: number;
  rating: number;
  reviewCount: number;
  image: string;
  brand: string;
  category: string;
  specifications: ProductSpec[];
  installmentPrice?: number;
  deliveryDate?: string;
  pickupAvailable: boolean;
}

// entities/Category
interface Category {
  id: string;
  name: string;
  parentId?: string;
  children?: Category[];
  productCount: number;
}
```

#### **Shared Layer**
```typescript
// shared/ui/ProductCard
interface ProductCardProps {
  product: Product;
  viewMode: 'grid' | 'list';
  onAddToCart: (product: Product) => void;
  onAddToFavorites: (product: Product) => void;
  onCompare: (product: Product) => void;
}

// shared/ui/FilterModal
interface FilterModalProps {
  isOpen: boolean;
  onClose: () => void;
  filters: FilterState;
  onApply: (filters: FilterState) => void;
  onReset: () => void;
}

// shared/ui/PriceRangeSlider
interface PriceRangeSliderProps {
  min: number;
  max: number;
  value: [number, number];
  onChange: (value: [number, number]) => void;
}
```

### 🎨 **Дизайн-система**

#### **Цветовая палитра**
- **Основной**: Белый (#FFFFFF)
- **Акцентный**: Зеленый (#00C851)
- **Вторичный**: Желтый (#FFD700)
- **Текст**: Темно-серый (#333333)
- **Скидки**: Розовый (#E91E63)
- **Фон**: Светло-серый (#F5F5F5)

#### **Типографика**
- **Заголовки**: Bold, 24px-32px
- **Основной текст**: Regular, 14px-16px
- **Цены**: Bold, 18px-24px
- **Мелкий текст**: Regular, 12px-14px

#### **Компоненты**
- **Кнопки**: Закругленные углы (8px), тени
- **Карточки**: Белый фон, тени, закругленные углы
- **Модальные окна**: Полупрозрачный фон, анимации
- **Слайдеры**: Кастомные стили, плавные переходы

### ⚡ **Функциональность**

## shadcn/ui компоненты для каталога

### Фильтры с shadcn/ui
```typescript
// features/product-filters/ui/ProductFilters.tsx
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/card"
import { Button } from "@/shared/ui/button"
import { Input } from "@/shared/ui/input"
import { Label } from "@/shared/ui/label"
import { Checkbox } from "@/shared/ui/checkbox"
import { Slider } from "@/shared/ui/slider"
import { Switch } from "@/shared/ui/switch"
import { Badge } from "@/shared/ui/badge"
import { Separator } from "@/shared/ui/separator"
import { useProductFiltersStore } from "@/entities/product-filters/store"
import { useState } from "react"

export function ProductFilters() {
  const { 
    filters, 
    updateFilters, 
    resetFilters, 
    applyFilters 
  } = useProductFiltersStore()
  
  const [localFilters, setLocalFilters] = useState(filters)

  const handleFilterChange = (key: string, value: any) => {
    setLocalFilters(prev => ({ ...prev, [key]: value }))
  }

  const handleApplyFilters = () => {
    applyFilters(localFilters)
  }

  const handleResetFilters = () => {
    resetFilters()
    setLocalFilters({})
  }

  return (
    <Card className="w-80">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          Фильтры
          <Button variant="outline" size="sm" onClick={handleResetFilters}>
            Сбросить
          </Button>
        </CardTitle>
      </CardHeader>
      
      <CardContent className="space-y-6">
        {/* Скидка от MyShop */}
        <div className="space-y-3">
          <Label className="text-sm font-medium">Скидка от MyShop</Label>
          <div className="flex items-center space-x-2">
            <Switch
              checked={localFilters.myShopDiscount || false}
              onCheckedChange={(checked) => handleFilterChange('myShopDiscount', checked)}
            />
            <Label className="text-sm">Только со скидкой</Label>
          </div>
        </div>

        <Separator />

        {/* Цена */}
        <div className="space-y-3">
          <Label className="text-sm font-medium">Цена</Label>
          <div className="space-y-2">
            <Slider
              value={localFilters.priceRange || [1000, 100000]}
              onValueChange={(value) => handleFilterChange('priceRange', value)}
              max={100000}
              min={1000}
              step={1000}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-gray-500">
              <span>{localFilters.priceRange?.[0] || 1000} лей</span>
              <span>{localFilters.priceRange?.[1] || 100000} лей</span>
            </div>
          </div>
        </div>

        <Separator />

        {/* Доступно в рассрочку */}
        <div className="space-y-3">
          <Label className="text-sm font-medium">Доступно в рассрочку</Label>
          <div className="flex items-center space-x-2">
            <Switch
              checked={localFilters.installmentAvailable || false}
              onCheckedChange={(checked) => handleFilterChange('installmentAvailable', checked)}
            />
            <Label className="text-sm">Только в рассрочку</Label>
          </div>
        </div>

        <Separator />

        {/* Бренды */}
        <div className="space-y-3">
          <Label className="text-sm font-medium">Бренды</Label>
          <div className="space-y-2 max-h-40 overflow-y-auto">
            {['Apple', 'Samsung', 'Xiaomi', 'LG', 'OnePlus', 'Sony'].map((brand) => (
              <div key={brand} className="flex items-center space-x-2">
                <Checkbox
                  id={brand}
                  checked={localFilters.brands?.includes(brand) || false}
                  onCheckedChange={(checked) => {
                    const brands = localFilters.brands || []
                    if (checked) {
                      handleFilterChange('brands', [...brands, brand])
                    } else {
                      handleFilterChange('brands', brands.filter(b => b !== brand))
                    }
                  }}
                />
                <Label htmlFor={brand} className="text-sm">{brand}</Label>
              </div>
            ))}
          </div>
        </div>

        <Separator />

        {/* Память */}
        <div className="space-y-3">
          <Label className="text-sm font-medium">Память</Label>
          <div className="space-y-2">
            {['16GB', '32GB', '64GB', '128GB', '256GB', '512GB'].map((memory) => (
              <div key={memory} className="flex items-center space-x-2">
                <Checkbox
                  id={memory}
                  checked={localFilters.memory?.includes(memory) || false}
                  onCheckedChange={(checked) => {
                    const memoryOptions = localFilters.memory || []
                    if (checked) {
                      handleFilterChange('memory', [...memoryOptions, memory])
                    } else {
                      handleFilterChange('memory', memoryOptions.filter(m => m !== memory))
                    }
                  }}
                />
                <Label htmlFor={memory} className="text-sm">{memory}</Label>
              </div>
            ))}
          </div>
        </div>

        <Separator />

        {/* Диагональ экрана */}
        <div className="space-y-3">
          <Label className="text-sm font-medium">Диагональ экрана</Label>
          <div className="space-y-2">
            <Slider
              value={localFilters.screenSize || [4, 6.5]}
              onValueChange={(value) => handleFilterChange('screenSize', value)}
              max={6.5}
              min={4}
              step={0.1}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-gray-500">
              <span>{localFilters.screenSize?.[0] || 4}"</span>
              <span>{localFilters.screenSize?.[1] || 6.5}"</span>
            </div>
          </div>
        </div>

        <Separator />

        {/* Цвет */}
        <div className="space-y-3">
          <Label className="text-sm font-medium">Цвет</Label>
          <div className="grid grid-cols-3 gap-2">
            {[
              { name: 'Красный', color: 'bg-red-500' },
              { name: 'Оранжевый', color: 'bg-orange-500' },
              { name: 'Желтый', color: 'bg-yellow-500' },
              { name: 'Зеленый', color: 'bg-green-500' },
              { name: 'Синий', color: 'bg-blue-500' },
              { name: 'Фиолетовый', color: 'bg-purple-500' },
              { name: 'Черный', color: 'bg-black' },
              { name: 'Белый', color: 'bg-white border' },
              { name: 'Серый', color: 'bg-gray-500' }
            ].map((colorOption) => (
              <Button
                key={colorOption.name}
                variant={localFilters.colors?.includes(colorOption.name) ? "default" : "outline"}
                size="sm"
                className="h-8 p-1"
                onClick={() => {
                  const colors = localFilters.colors || []
                  if (colors.includes(colorOption.name)) {
                    handleFilterChange('colors', colors.filter(c => c !== colorOption.name))
                  } else {
                    handleFilterChange('colors', [...colors, colorOption.name])
                  }
                }}
              >
                <div className={`w-4 h-4 rounded-full ${colorOption.color} mr-2`} />
                <span className="text-xs">{colorOption.name}</span>
              </Button>
            ))}
          </div>
        </div>

        {/* Кнопки */}
        <div className="space-y-2">
          <Button onClick={handleApplyFilters} className="w-full">
            Применить фильтры
          </Button>
          <Button variant="outline" onClick={handleResetFilters} className="w-full">
            Сбросить все
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
```

## Zustand Store для фильтров

### Store для фильтров товаров
```typescript
// entities/product-filters/store/useProductFiltersStore.ts
import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { supabase } from '@/shared/api/supabase'

interface ProductFilters {
  myShopDiscount: boolean
  priceRange: [number, number]
  installmentAvailable: boolean
  brands: string[]
  memory: string[]
  screenSize: [number, number]
  colors: string[]
  sortBy: 'popular' | 'price-asc' | 'price-desc' | 'rating' | 'newest'
  viewMode: 'grid' | 'list'
}

interface ProductFiltersStore {
  filters: ProductFilters
  products: Product[]
  loading: boolean
  error: string | null
  totalCount: number
  currentPage: number
  itemsPerPage: number
  
  updateFilters: (filters: Partial<ProductFilters>) => void
  applyFilters: (filters: ProductFilters) => Promise<void>
  resetFilters: () => void
  setSortBy: (sortBy: ProductFilters['sortBy']) => void
  setViewMode: (viewMode: ProductFilters['viewMode']) => void
  setPage: (page: number) => void
  fetchProducts: () => Promise<void>
  clearError: () => void
}

const defaultFilters: ProductFilters = {
  myShopDiscount: false,
  priceRange: [1000, 100000],
  installmentAvailable: false,
  brands: [],
  memory: [],
  screenSize: [4, 6.5],
  colors: [],
  sortBy: 'popular',
  viewMode: 'grid'
}

export const useProductFiltersStore = create<ProductFiltersStore>()(
  persist(
    (set, get) => ({
      filters: defaultFilters,
      products: [],
      loading: false,
      error: null,
      totalCount: 0,
      currentPage: 1,
      itemsPerPage: 24,

      updateFilters: (newFilters) => {
        set((state) => ({
          filters: { ...state.filters, ...newFilters }
        }))
      },

      applyFilters: async (filters) => {
        set({ loading: true, error: null, filters })
        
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
              ),
              sellers (
                id,
                name,
                logo
              )
            `)
            .eq('is_active', true)

          // Применяем фильтры
          if (filters.myShopDiscount) {
            query = query.gt('discount_percentage', 0)
          }

          if (filters.priceRange) {
            query = query
              .gte('price', filters.priceRange[0])
              .lte('price', filters.priceRange[1])
          }

          if (filters.installmentAvailable) {
            query = query.eq('installment_available', true)
          }

          if (filters.brands.length > 0) {
            query = query.in('brand', filters.brands)
          }

          if (filters.memory.length > 0) {
            query = query.in('memory', filters.memory)
          }

          if (filters.screenSize) {
            query = query
              .gte('screen_size', filters.screenSize[0])
              .lte('screen_size', filters.screenSize[1])
          }

          if (filters.colors.length > 0) {
            query = query.in('color', filters.colors)
          }

          // Сортировка
          switch (filters.sortBy) {
            case 'price-asc':
              query = query.order('price', { ascending: true })
              break
            case 'price-desc':
              query = query.order('price', { ascending: false })
              break
            case 'rating':
              query = query.order('rating', { ascending: false })
              break
            case 'newest':
              query = query.order('created_at', { ascending: false })
              break
            default:
              query = query.order('popularity_score', { ascending: false })
          }

          // Пагинация
          const { data, error, count } = await query
            .range(
              (get().currentPage - 1) * get().itemsPerPage,
              get().currentPage * get().itemsPerPage - 1
            )

          if (error) throw error

          set({
            products: data || [],
            totalCount: count || 0,
            loading: false
          })
        } catch (error: any) {
          set({ error: error.message, loading: false })
        }
      },

      resetFilters: () => {
        set({ filters: defaultFilters })
      },

      setSortBy: (sortBy) => {
        set((state) => ({
          filters: { ...state.filters, sortBy }
        }))
        get().applyFilters(get().filters)
      },

      setViewMode: (viewMode) => {
        set((state) => ({
          filters: { ...state.filters, viewMode }
        }))
      },

      setPage: (page) => {
        set({ currentPage: page })
        get().applyFilters(get().filters)
      },

      fetchProducts: async () => {
        await get().applyFilters(get().filters)
      },

      clearError: () => set({ error: null })
    }),
    {
      name: 'product-filters-store',
      partialize: (state) => ({ 
        filters: state.filters,
        currentPage: state.currentPage,
        itemsPerPage: state.itemsPerPage
      }),
    }
  )
)
```

### Компонент отображения товаров
```typescript
// widgets/product-grid/ui/ProductGrid.tsx
import { Card, CardContent } from "@/shared/ui/card"
import { Button } from "@/shared/ui/button"
import { Badge } from "@/shared/ui/badge"
import { Heart, Scale, ShoppingCart, Star } from "lucide-react"
import { useProductFiltersStore } from "@/entities/product-filters/store"
import { useCartStore } from "@/entities/cart/store"

interface ProductGridProps {
  viewMode: 'grid' | 'list'
}

export function ProductGrid({ viewMode }: ProductGridProps) {
  const { products, loading, error } = useProductFiltersStore()
  const { addToCart } = useCartStore()

  if (loading) {
    return <ProductGridSkeleton />
  }

  if (error) {
    return <ProductGridError error={error} />
  }

  if (products.length === 0) {
    return <EmptyProducts />
  }

  return (
    <div className={`grid gap-4 ${
      viewMode === 'grid' 
        ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' 
        : 'grid-cols-1'
    }`}>
      {products.map((product) => (
        <ProductCard 
          key={product.id} 
          product={product} 
          viewMode={viewMode}
          onAddToCart={addToCart}
        />
      ))}
    </div>
  )
}

// features/product-card/ui/ProductCard.tsx
interface ProductCardProps {
  product: Product
  viewMode: 'grid' | 'list'
  onAddToCart: (item: CartItem) => void
}

export function ProductCard({ product, viewMode, onAddToCart }: ProductCardProps) {
  const [isFavorite, setIsFavorite] = useState(false)
  const [isComparing, setIsComparing] = useState(false)

  const handleAddToCart = () => {
    onAddToCart({
      product_id: product.id,
      quantity: 1,
      price: product.price,
      installment: product.installmentPrice || 0,
      product: {
        id: product.id,
        name: product.name,
        image: product.image,
        slug: product.slug
      },
      seller: {
        id: product.seller.id,
        name: product.seller.name,
        logo: product.seller.logo
      }
    })
  }

  const handleToggleFavorite = () => {
    setIsFavorite(!isFavorite)
  }

  const handleToggleCompare = () => {
    setIsComparing(!isComparing)
  }

  if (viewMode === 'list') {
    return (
      <Card className="p-4">
        <CardContent className="p-0">
          <div className="flex items-center space-x-4">
            {/* Изображение */}
            <div className="w-24 h-24 flex-shrink-0">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover rounded-lg"
              />
            </div>

            {/* Информация */}
            <div className="flex-1 min-w-0">
              <h3 className="font-medium text-sm line-clamp-2 mb-1">
                {product.name}
              </h3>
              
              <div className="flex items-center space-x-1 mb-2">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-3 h-3 ${
                        i < Math.floor(product.rating) 
                          ? 'text-[#FFF500] fill-current' 
                          : 'text-muted-foreground'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-xs text-muted-foreground">
                  {product.reviewCount} отзывов
                </span>
              </div>

              <div className="flex items-center space-x-2">
                <span className="text-lg font-bold">{product.price} лей</span>
                {product.originalPrice && (
                  <span className="text-sm text-gray-500 line-through">
                    {product.originalPrice} лей
                  </span>
                )}
              </div>

              {product.installmentPrice && (
                <p className="text-xs text-gray-600">
                  от {product.installmentPrice} лей/мес
                </p>
              )}
            </div>

            {/* Действия */}
            <div className="flex flex-col space-y-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={handleToggleFavorite}
                className={`h-8 w-8 p-0 ${
                  isFavorite ? 'text-red-500' : 'text-gray-400'
                }`}
              >
                <Heart className={`h-4 w-4 ${isFavorite ? 'fill-current' : ''}`} />
              </Button>
              
              <Button
                variant="ghost"
                size="sm"
                onClick={handleToggleCompare}
                className={`h-8 w-8 p-0 ${
                  isComparing ? 'text-blue-500' : 'text-gray-400'
                }`}
              >
                <Scale className="h-4 w-4" />
              </Button>
            </div>

            {/* Кнопка добавления в корзину */}
            <Button onClick={handleAddToCart} size="sm">
              <ShoppingCart className="w-4 h-4 mr-2" />
              В корзину
            </Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="group hover:shadow-lg transition-shadow">
      <CardContent className="p-4">
        <div className="relative">
          {/* Изображение товара */}
          <div className="aspect-square mb-3">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover rounded-lg"
            />
          </div>

          {/* Бейдж скидки */}
          {product.discount && (
            <Badge className="absolute top-2 left-2 bg-pink-500">
              -{product.discount}%
            </Badge>
          )}

          {/* Иконки действий */}
          <div className="absolute top-2 right-2 flex flex-col space-y-1 opacity-0 group-hover:opacity-100 transition-opacity">
            <Button
              variant="ghost"
              size="sm"
              onClick={handleToggleCompare}
              className={`h-8 w-8 p-0 bg-white/80 ${
                isComparing ? 'text-blue-500' : 'text-gray-600'
              }`}
            >
              <Scale className="h-4 w-4" />
            </Button>
            
            <Button
              variant="ghost"
              size="sm"
              onClick={handleToggleFavorite}
              className={`h-8 w-8 p-0 bg-white/80 ${
                isFavorite ? 'text-red-500' : 'text-gray-600'
              }`}
            >
              <Heart className={`h-4 w-4 ${isFavorite ? 'fill-current' : ''}`} />
            </Button>
          </div>
        </div>

        {/* Информация о товаре */}
        <div className="space-y-2">
          <h3 className="font-medium text-sm line-clamp-2">
            {product.name}
          </h3>

          {/* Рейтинг */}
          <div className="flex items-center space-x-1">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-3 h-3 ${
                    i < Math.floor(product.rating) 
                      ? 'text-yellow-400 fill-current' 
                      : 'text-gray-300'
                  }`}
                />
              ))}
            </div>
            <span className="text-xs text-gray-500">
              {product.reviewCount}
            </span>
          </div>

          {/* Цена */}
          <div className="space-y-1">
            <div className="flex items-center space-x-2">
              <span className="text-lg font-bold">{product.price} лей</span>
              {product.originalPrice && (
                <span className="text-sm text-gray-500 line-through">
                  {product.originalPrice} лей
                </span>
              )}
            </div>
            
            {product.installmentPrice && (
              <p className="text-xs text-gray-600">
                от {product.installmentPrice} лей/мес
              </p>
            )}
          </div>

          {/* Кнопка добавления в корзину */}
          <Button 
            onClick={handleAddToCart} 
            className="w-full"
            size="sm"
          >
            <ShoppingCart className="w-4 h-4 mr-2" />
            В корзину
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
```

#### **Фильтрация товаров**
```typescript
// features/ProductFiltering
const useProductFiltering = () => {
  const [filters, setFilters] = useState<FilterState>({
    categories: [],
    priceRange: [1000, 100000],
    brands: [],
    memory: [],
    screenSize: [4, 6.5],
    colors: [],
    discount: false,
    installment: false
  });

  const applyFilters = (newFilters: FilterState) => {
    setFilters(newFilters);
    // API call to fetch filtered products
  };

  const resetFilters = () => {
    setFilters(initialFilters);
  };

  return { filters, applyFilters, resetFilters };
};
```

#### **Сортировка товаров**
```typescript
// features/ProductSorting
const useProductSorting = () => {
  const [sortBy, setSortBy] = useState<SortOption>('popular');

  const sortOptions: SortOption[] = [
    'popular',
    'price-asc',
    'price-desc',
    'rating',
    'newest'
  ];

  const handleSortChange = (option: SortOption) => {
    setSortBy(option);
    // API call to fetch sorted products
  };

  return { sortBy, sortOptions, handleSortChange };
};
```

#### **Пагинация**
```typescript
// features/ProductPagination
const useProductPagination = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(20);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    // API call to fetch page
  };

  const handleLoadMore = () => {
    // Load more products
  };

  return { currentPage, handlePageChange, handleLoadMore };
};
```

#### **Управление состоянием**
```typescript
// app/store/catalogStore
interface CatalogState {
  products: Product[];
  filters: FilterState;
  sortBy: SortOption;
  viewMode: 'grid' | 'list';
  pagination: PaginationState;
  loading: boolean;
  error: string | null;
}

const useCatalogStore = create<CatalogState>((set, get) => ({
  products: [],
  filters: initialFilters,
  sortBy: 'popular',
  viewMode: 'grid',
  pagination: initialPagination,
  loading: false,
  error: null,

  setFilters: (filters) => set({ filters }),
  setSortBy: (sortBy) => set({ sortBy }),
  setViewMode: (viewMode) => set({ viewMode }),
  setProducts: (products) => set({ products }),
  setLoading: (loading) => set({ loading }),
  setError: (error) => set({ error }),
}));
```

### 🔄 **API интеграция**

#### **Эндпоинты**
```typescript
// API endpoints
const catalogAPI = {
  getProducts: (params: CatalogParams) => 
    GET('/api/catalog/products', params),
  
  getFilters: (category: string) => 
    GET(`/api/catalog/filters/${category}`),
  
  getCategories: () => 
    GET('/api/catalog/categories'),
  
  searchProducts: (query: string, filters: FilterState) => 
    GET('/api/catalog/search', { query, ...filters })
};

// Types
interface CatalogParams {
  category: string;
  filters: FilterState;
  sortBy: SortOption;
  page: number;
  limit: number;
}
```

#### **Обработка состояний**
```typescript
// features/ProductLoading
const useProductLoading = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchProducts = async (params: CatalogParams) => {
    try {
      setLoading(true);
      setError(null);
      const products = await catalogAPI.getProducts(params);
      return products;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { loading, error, fetchProducts };
};
```

### 📱 **Адаптивность**

#### **Брейкпоинты**
```scss
// Responsive breakpoints
$mobile: 320px;
$tablet: 768px;
$desktop: 1024px;
$large: 1440px;

// Grid system
.catalog-grid {
  display: grid;
  gap: 16px;
  
  @media (max-width: $tablet) {
    grid-template-columns: repeat(2, 1fr);
  }
  
  @media (min-width: $tablet) {
    grid-template-columns: repeat(3, 1fr);
  }
  
  @media (min-width: $desktop) {
    grid-template-columns: repeat(4, 1fr);
  }
}
```

#### **Мобильные фильтры**
```typescript
// features/MobileFilters
const useMobileFilters = () => {
  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState<string | null>(null);

  const openFilter = (filterType: string) => {
    setActiveFilter(filterType);
    setIsFilterModalOpen(true);
  };

  const closeFilter = () => {
    setActiveFilter(null);
    setIsFilterModalOpen(false);
  };

  return { isFilterModalOpen, activeFilter, openFilter, closeFilter };
};
```

### 🎯 **Пользовательские сценарии**

#### **1. Поиск и фильтрация**
1. Пользователь заходит на страницу каталога
2. Видит список товаров с фильтрами слева
3. Применяет фильтры (цена, бренд, цвет)
4. Видит обновленный список товаров
5. Может сбросить фильтры или изменить их

#### **2. Сортировка товаров**
1. Пользователь выбирает способ сортировки
2. Товары перестраиваются согласно выбранному критерию
3. Сохраняется текущее состояние фильтров

#### **3. Просмотр товаров**
1. Пользователь может переключаться между видами (сетка/список)
2. Видит детальную информацию о товаре
3. Может добавить товар в корзину или избранное

#### **4. Мобильная версия**
1. Пользователь открывает фильтры
2. Выбирает нужные параметры
3. Применяет фильтры
4. Видит обновленный список товаров

### 🚀 **Оптимизация производительности**

#### **Виртуализация списка**
```typescript
// features/ProductVirtualization
const useProductVirtualization = () => {
  const [visibleProducts, setVisibleProducts] = useState<Product[]>([]);
  const [startIndex, setStartIndex] = useState(0);
  const [endIndex, setEndIndex] = useState(20);

  const updateVisibleProducts = (products: Product[], scrollTop: number) => {
    // Calculate visible range based on scroll position
    const newStartIndex = Math.floor(scrollTop / itemHeight);
    const newEndIndex = Math.min(newStartIndex + visibleCount, products.length);
    
    setStartIndex(newStartIndex);
    setEndIndex(newEndIndex);
    setVisibleProducts(products.slice(newStartIndex, newEndIndex));
  };

  return { visibleProducts, updateVisibleProducts };
};
```

#### **Ленивая загрузка изображений**
```typescript
// shared/ui/LazyImage
const LazyImage: React.FC<LazyImageProps> = ({ src, alt, ...props }) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (imgRef.current) {
      observer.observe(imgRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={imgRef} {...props}>
      {isInView && (
        <img
          src={src}
          alt={alt}
          onLoad={() => setIsLoaded(true)}
          style={{ opacity: isLoaded ? 1 : 0 }}
        />
      )}
    </div>
  );
};
```

### 🔍 **SEO и доступность**

#### **Семантическая разметка**
```html
<!-- Semantic HTML structure -->
<main role="main">
  <header>
    <h1>Смартфоны</h1>
    <nav aria-label="Breadcrumb">
      <ol>
        <li><a href="/">Главная</a></li>
        <li><a href="/electronics">Электроника</a></li>
        <li aria-current="page">Смартфоны</li>
      </ol>
    </nav>
  </header>
  
  <aside aria-label="Фильтры">
    <h2>Фильтры</h2>
    <!-- Filter controls -->
  </aside>
  
  <section aria-label="Товары">
    <h2>Список товаров</h2>
    <!-- Product grid -->
  </section>
</main>
```

#### **ARIA атрибуты**
```typescript
// Accessibility attributes
const ProductCard: React.FC<ProductCardProps> = ({ product }) => (
  <article
    role="article"
    aria-labelledby={`product-${product.id}-name`}
    aria-describedby={`product-${product.id}-description`}
  >
    <h3 id={`product-${product.id}-name`}>{product.name}</h3>
    <div id={`product-${product.id}-description`}>
      {/* Product details */}
    </div>
    <button
      aria-label={`Добавить ${product.name} в корзину`}
      onClick={() => onAddToCart(product)}
    >
      В корзину
    </button>
  </article>
);
```

## Заключение

Страница каталога представляет собой сложный и функциональный компонент e-commerce приложения с:

- **Адаптивным дизайном** для всех устройств
- **Продвинутой системой фильтрации** с модальными окнами
- **Оптимизированной производительностью** с виртуализацией
- **Интуитивным пользовательским интерфейсом**
- **SEO-оптимизированной структурой**
- **Доступностью для всех пользователей**

Страница обеспечивает отличный пользовательский опыт при поиске и выборе товаров, с возможностью детальной настройки параметров поиска и удобной навигацией по результатам.
