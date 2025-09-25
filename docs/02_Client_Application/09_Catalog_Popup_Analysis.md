# Анализ всплывающего окна "Каталог" (Catalog Popup)

## Обзор

Всплывающее окно "Каталог" - это модальный компонент, который открывается при нажатии на кнопку "Каталог" в шапке сайта. Компонент предоставляет иерархическую навигацию по категориям товаров с возможностью поиска и просмотра подкатегорий.

## Структура компонента

### 1. Десктопная версия (Desktop Popup)

**Компонент с shadcn/ui**:
```typescript
// widgets/catalog-popup/ui/CatalogPopup.tsx
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/shared/ui/dialog"
import { Button } from "@/shared/ui/button"
import { Input } from "@/shared/ui/input"
import { Badge } from "@/shared/ui/badge"
import { ScrollArea } from "@/shared/ui/scroll-area"
import { 
  Heart, 
  Car, 
  Laptop, 
  Clock, 
  Shirt, 
  Home, 
  Baby, 
  Pencil, 
  Book, 
  Bed,
  Flame,
  Bike,
  WashingMachine,
  ShoppingCart,
  PawPrint,
  Wrench,
  Paintbrush,
  Watch
} from "lucide-react"
import { useCategoryStore } from "@/entities/category/store"
import { useState } from "react"

interface CatalogPopupProps {
  isOpen: boolean
  onClose: () => void
}

export function CatalogPopup({ isOpen, onClose }: CatalogPopupProps) {
  const { categories, subcategories, loading } = useCategoryStore()
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState("")

  const categoryIcons = {
    'hygiene-beauty': Heart,
    'auto': Car,
    'electronics': Laptop,
    'appliances': Clock,
    'clothing': Shirt,
    'home-garden': Home,
    'children': Baby,
    'stationery': Pencil,
    'books': Book,
    'furniture': Bed,
    'heating': Flame,
    'sports': Bike,
    'cleaning': WashingMachine,
    'food': ShoppingCart,
    'pets': PawPrint,
    'repair': Wrench,
    'hobby': Paintbrush,
    'adult': Watch
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-6xl h-[80vh] p-0">
        <DialogHeader className="p-6 pb-4">
          <DialogTitle>Каталог товаров</DialogTitle>
        </DialogHeader>
        
        <div className="flex h-full">
          {/* Левая панель - Основные категории */}
          <div className="w-1/3 border-r border-gray-200">
            <div className="p-4 border-b border-gray-200">
              <Input
                placeholder="Поиск категорий..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full"
              />
            </div>
            
            <ScrollArea className="h-[calc(100%-80px)]">
              <div className="p-2">
                {categories.map((category) => {
                  const IconComponent = categoryIcons[category.slug as keyof typeof categoryIcons]
                  
                  return (
                    <Button
                      key={category.id}
                      variant={selectedCategory === category.id ? "default" : "ghost"}
                      className={`w-full justify-start h-12 mb-1 ${
                        selectedCategory === category.id 
                          ? "bg-[#D7DF23] hover:bg-[#EAF226] text-[#262626]" 
                          : "hover:bg-muted"
                      }`}
                      onClick={() => setSelectedCategory(category.id)}
                    >
                      <IconComponent className="w-5 h-5 mr-3" />
                      <span className="text-sm">{category.name}</span>
                    </Button>
                  )
                })}
              </div>
            </ScrollArea>
          </div>
          
          {/* Правая панель - Подкатегории */}
          <div className="w-2/3 p-6">
            {selectedCategory && (
              <ScrollArea className="h-full">
                <div className="space-y-6">
                  {subcategories
                    .filter(sub => sub.category_id === selectedCategory)
                    .map((subcategory) => (
                      <div key={subcategory.id} className="space-y-3">
                        <h3 className="font-semibold text-lg text-foreground">
                          {subcategory.name}
                        </h3>
                        <div className="grid grid-cols-2 gap-2">
                          {subcategory.items.map((item) => (
                            <Button
                              key={item.id}
                              variant="ghost"
                              className="justify-start h-auto p-3 text-left hover:bg-muted"
                              onClick={() => {
                                // Переход к странице категории
                                window.location.href = `/catalog/${item.slug}`
                              }}
                            >
                              <span className="text-sm text-muted-foreground">{item.name}</span>
                            </Button>
                          ))}
                        </div>
                      </div>
                    ))}
                </div>
              </ScrollArea>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
```

#### Левая панель - Основные категории
**Цвет фона**: Белый с серой границей
**Структура**: Вертикальный список из 16 основных категорий

**Категории с иконками**:
1. **Гигиена и красота** (активная, оранжевый фон) - Иконка: Сердце
2. **Автотовары** - Иконка: Автомобиль
3. **Электроника** - Иконка: Ноутбук
4. **Бытовая техника** - Иконка: Часы
5. **Одежда и аксессуары** - Иконка: Рубашка
6. **Дом и Сад** - Иконка: Дом
7. **Детские товары** - Иконка: Детская коляска
8. **Канцелярские товары** - Иконка: Карандаш
9. **Книги** - Иконка: Книга
10. **Мебель** - Иконка: Кровать
11. **Отопление и климат** - Иконка: Огонь
12. **Спорт и отдых** - Иконка: Велосипед
13. **Стирка и уборка** - Иконка: Стиральная машина
14. **Продукты питания** - Иконка: Корзина покупок
15. **Товары для животных** - Иконка: Лапа
16. **Товары для ремонта** - Иконка: Гаечный ключ
17. **Хобби и творчество** - Иконка: Кисть
18. **Товары 18+** - Иконка: Часы

#### Правая панель - Подкатегории
**Цвет фона**: Белый
**Структура**: Многоколоночная сетка подкатегорий

**Подкатегории "Гигиена и красота"**:

**Гигиенические товары**:
- Салфетки
- Ватные диски и палочки
- Бумажные полотенца
- Туалетная бумага
- Мыло и гели для душа
- Антиперспиранты
- Средства для интимной гигиены
- Зубные щетки и пасты
- Ополаскиватели для рта

**Косметика для ухода за лицом и телом**:
- Для лица
- Для тела
- Для рук и ногтей
- Массажные средства
- Детская уходовая косметика
- Солнцезащитные средства
- Средства для загара

**Аппаратная косметология**:
- Увлажнитель для лица
- Лампа для маникюра
- Прибор для очищения кожи
- Массажеры для лица
- Эпиляторы
- Триммеры

**Декоративная косметика**:
- Для губ
- Для глаз
- Для лица
- Наборы
- Детская косметика
- Косметика для бровей

**Ресницы накладные и для наращивания**:
- Накладные ресницы
- Уход за ресницами и бровями
- Окрашивание ресниц и бровей
- Инструменты для наращивания

**Уход за волосами**:
- Очищение волос
- Средства для укладки волос
- Интенсивный уход
- Окрашивание волос
- Химическая завивка
- Средства для роста волос

**Парики**:
- Парики и пряди
- Инструменты для постижа
- Уход за париками

**Парфюмерия**:
- Ароматы для женщин
- Ароматы для мужчин
- Эфирные масла
- Ароматические свечи
- Дезодоранты

**Аксессуары для ухода за лицом и телом**:
- Уход за волосами
- Инструменты для маникюра и педикюра
- Солярий
- Стрижка и бритье
- Косметические аксессуары

**Массаж**:
- Гидромассаж
- Массажный стол, кресло
- Электромассажер для тела
- Массажная подушка
- Массажные масла

**Бритвы и инструменты для бритья**:
- Бритвенный станок, сменные кассеты
- Заточка для бритвы
- Помазок
- Электробритвы

**Средства для бритья и груминг**:
- Для женщин
- Для мужчин
- Уход за бородой
- Кремы для бритья

**Оборудование для салона красоты**:
- Оборудование
- Стерилизация и дезинфекция
- Парикмахерские принадлежности

**Средства для депиляции**:
- Воск для депиляции
- Кремы для депиляции
- Эпиляторы
- Бритвы для депиляции

#### Нижняя секция - Популярные бренды
**Заголовок**: "Популярные бренды"
**Ссылка**: "Смотреть все"
**Бренды**: MICHELIN, BOSCH, Castrol, LIQUI MOLY, PHILIPS, MITSUBISHI ELECTRIC, Shell, Continental

### 2. Мобильная версия (Mobile Popup)

#### Верхняя панель
- **Статус-бар**: Время "9:41 AM", индикаторы сигнала и батареи
- **Панель поиска**: Зеленый фон с полем "Я ищу..." и кнопкой очистки (X)

#### Список категорий
- **Вертикальная прокрутка** всех основных категорий
- **Активная категория**: "Гигиена и красота" с оранжевым фоном
- **Подкатегории**: Отображаются под активной категорией
- **Иконки**: Каждая категория имеет соответствующую иконку

## Компоненты и их реализация

### Основной компонент попапа
```typescript
// widgets/catalog-popup/ui/CatalogPopup.tsx
import { useState } from 'react';
import { Dialog, DialogContent } from '@/shared/ui/dialog';
import { SearchBar } from '@/features/search';
import { CategoryList } from '@/features/category-navigation';
import { PopularBrands } from '@/features/brands';
import { useMediaQuery } from '@/shared/lib/hooks';

interface CatalogPopupProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CatalogPopup({ isOpen, onClose }: CatalogPopupProps) {
  const isMobile = useMediaQuery('(max-width: 768px)');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  if (isMobile) {
    return (
      <Dialog open={isOpen} onOpenChange={onClose}>
        <DialogContent className="h-full w-full max-w-full m-0 p-0">
          <MobileCatalogContent 
            onClose={onClose}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
          />
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-6xl h-[80vh] p-0">
        <DesktopCatalogContent 
          onClose={onClose}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
        />
      </DialogContent>
    </Dialog>
  );
}
```

### Десктопная версия
```typescript
// widgets/catalog-popup/ui/DesktopCatalogContent.tsx
export function DesktopCatalogContent({ 
  onClose, 
  selectedCategory, 
  onSelectCategory 
}: {
  onClose: () => void;
  selectedCategory: string | null;
  onSelectCategory: (categoryId: string) => void;
}) {
  return (
    <div className="flex h-full">
      {/* Левая панель - Основные категории */}
      <div className="w-80 border-r border-gray-200 bg-white">
        <div className="p-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold">Каталог товаров</h2>
        </div>
        <CategoryList 
          selectedCategory={selectedCategory}
          onSelectCategory={onSelectCategory}
          variant="desktop"
        />
      </div>

      {/* Правая панель - Подкатегории */}
      <div className="flex-1 bg-white overflow-y-auto">
        {selectedCategory ? (
          <SubcategoryGrid categoryId={selectedCategory} />
        ) : (
          <div className="p-8 text-center text-gray-500">
            Выберите категорию для просмотра подкатегорий
          </div>
        )}
      </div>

      {/* Нижняя секция - Популярные бренды */}
      <div className="absolute bottom-0 left-0 right-0 border-t border-gray-200 bg-gray-50 p-4">
        <PopularBrands />
      </div>
    </div>
  );
}
```

### Мобильная версия
```typescript
// widgets/catalog-popup/ui/MobileCatalogContent.tsx
export function MobileCatalogContent({ 
  onClose, 
  selectedCategory, 
  onSelectCategory 
}: {
  onClose: () => void;
  selectedCategory: string | null;
  onSelectCategory: (categoryId: string) => void;
}) {
  return (
    <div className="flex flex-col h-full bg-background">
      {/* Верхняя панель с поиском */}
      <div className="bg-[#D7DF23] p-4">
        <div className="flex items-center justify-between mb-4">
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="h-6 w-6 text-[#262626]" />
          </Button>
          <h2 className="text-[#262626] font-semibold">Каталог</h2>
          <div className="w-6" /> {/* Spacer */}
        </div>
        <SearchBar variant="mobile" />
      </div>

      {/* Список категорий */}
      <div className="flex-1 overflow-y-auto">
        <CategoryList 
          selectedCategory={selectedCategory}
          onSelectCategory={onSelectCategory}
          variant="mobile"
        />
      </div>
    </div>
  );
}
```

### Список категорий
```typescript
// features/category-navigation/ui/CategoryList.tsx
import { CategoryItem } from './CategoryItem';
import { useCategories } from '@/entities/category';

interface CategoryListProps {
  selectedCategory: string | null;
  onSelectCategory: (categoryId: string) => void;
  variant: 'desktop' | 'mobile';
}

export function CategoryList({ 
  selectedCategory, 
  onSelectCategory, 
  variant 
}: CategoryListProps) {
  const { categories, isLoading } = useCategories();

  if (isLoading) {
    return <CategoryListSkeleton variant={variant} />;
  }

  return (
    <nav className={variant === 'desktop' ? 'p-2' : 'py-2'}>
      {categories.map((category) => (
        <CategoryItem
          key={category.id}
          category={category}
          isSelected={selectedCategory === category.id}
          onSelect={() => onSelectCategory(category.id)}
          variant={variant}
        />
      ))}
    </nav>
  );
}
```

### Элемент категории
```typescript
// features/category-navigation/ui/CategoryItem.tsx
import { ChevronRight, ChevronDown } from 'lucide-react';
import { CategoryIcon } from '@/shared/ui/category-icon';

interface CategoryItemProps {
  category: Category;
  isSelected: boolean;
  onSelect: () => void;
  variant: 'desktop' | 'mobile';
}

export function CategoryItem({ 
  category, 
  isSelected, 
  onSelect, 
  variant 
}: CategoryItemProps) {
  const isMobile = variant === 'mobile';
  
  return (
    <div>
      <div
        className={`
          flex items-center cursor-pointer transition-colors
          ${isMobile ? 'p-4' : 'p-3 rounded-lg mx-2'}
          ${isSelected 
            ? 'bg-orange-100 text-orange-700' 
            : 'hover:bg-gray-50'
          }
        `}
        onClick={onSelect}
      >
        <CategoryIcon 
          name={category.icon} 
          className={`mr-3 ${isSelected ? 'text-orange-600' : 'text-gray-600'}`}
        />
        <span className="flex-1 text-sm font-medium">{category.name}</span>
        {category.hasSubcategories && (
          <ChevronRight className="h-4 w-4 text-gray-400" />
        )}
      </div>
      
      {/* Подкатегории для мобильной версии */}
      {isMobile && isSelected && category.subcategories && (
        <div className="pl-8 bg-gray-50">
          {category.subcategories.map((subcategory) => (
            <div 
              key={subcategory.id}
              className="p-3 text-gray-700 hover:bg-gray-100 cursor-pointer text-sm"
              onClick={() => navigateToCategory(subcategory.id)}
            >
              {subcategory.name}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
```

### Сетка подкатегорий (десктоп)
```typescript
// features/category-navigation/ui/SubcategoryGrid.tsx
import { useSubcategories } from '@/entities/category';

interface SubcategoryGridProps {
  categoryId: string;
}

export function SubcategoryGrid({ categoryId }: SubcategoryGridProps) {
  const { subcategories, isLoading } = useSubcategories(categoryId);

  if (isLoading) {
    return <SubcategoryGridSkeleton />;
  }

  return (
    <div className="p-6">
      <div className="grid grid-cols-3 gap-8">
        {subcategories.map((group) => (
          <div key={group.id} className="space-y-4">
            <h3 className="font-semibold text-gray-900 text-sm">
              {group.name}
            </h3>
            <ul className="space-y-2">
              {group.items.map((item) => (
                <li key={item.id}>
                  <button
                    className="text-left text-sm text-gray-600 hover:text-gray-900 hover:underline"
                    onClick={() => navigateToSubcategory(item.id)}
                  >
                    {item.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
```

### Популярные бренды
```typescript
// features/brands/ui/PopularBrands.tsx
import { usePopularBrands } from '@/entities/brand';

export function PopularBrands() {
  const { brands, isLoading } = usePopularBrands();

  if (isLoading) {
    return <BrandsSkeleton />;
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-gray-900">Популярные бренды</h3>
        <Button variant="link" size="sm">
          Смотреть все
        </Button>
      </div>
      
      <div className="flex items-center space-x-6">
        {brands.map((brand) => (
          <button
            key={brand.id}
            className="flex items-center justify-center w-16 h-16 bg-white rounded-lg border border-gray-200 hover:border-gray-300 transition-colors"
            onClick={() => navigateToBrand(brand.id)}
          >
            <img 
              src={brand.logo} 
              alt={brand.name}
              className="max-w-12 max-h-12 object-contain"
            />
          </button>
        ))}
      </div>
    </div>
  );
}
```

### Поисковая строка
```typescript
// features/search/ui/SearchBar.tsx
import { Search, X } from 'lucide-react';
import { useState } from 'react';

interface SearchBarProps {
  variant: 'desktop' | 'mobile';
  onSearch?: (query: string) => void;
}

export function SearchBar({ variant, onSearch }: SearchBarProps) {
  const [query, setQuery] = useState('');

  const handleSearch = () => {
    onSearch?.(query);
  };

  const handleClear = () => {
    setQuery('');
  };

  const isMobile = variant === 'mobile';

  return (
    <div className={`relative ${isMobile ? 'w-full' : 'max-w-md'}`}>
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
        <input
          type="text"
          placeholder="Я ищу..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
          className={`
            w-full pl-10 pr-10 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500
            ${isMobile 
              ? 'bg-green-700 border-green-700 text-white placeholder-white' 
              : 'bg-white border-gray-300'
            }
          `}
        />
        {query && (
          <button
            onClick={handleClear}
            className="absolute right-3 top-1/2 transform -translate-y-1/2"
          >
            <X className={`h-4 w-4 ${isMobile ? 'text-white' : 'text-gray-400'}`} />
          </button>
        )}
      </div>
    </div>
  );
}
```

## FSD Архитектура

```
widgets/catalog-popup/
├── ui/
│   ├── CatalogPopup.tsx
│   ├── DesktopCatalogContent.tsx
│   ├── MobileCatalogContent.tsx
│   └── index.ts
├── model/
│   ├── catalogPopupStore.ts
│   └── catalogPopupApi.ts
└── lib/
    └── catalogPopupUtils.ts

features/category-navigation/
├── ui/
│   ├── CategoryList.tsx
│   ├── CategoryItem.tsx
│   ├── SubcategoryGrid.tsx
│   └── CategoryListSkeleton.tsx
├── model/
│   ├── categoryNavigationStore.ts
│   └── categoryNavigationApi.ts
└── lib/
    └── categoryNavigationUtils.ts

features/search/
├── ui/
│   ├── SearchBar.tsx
│   ├── SearchSuggestions.tsx
│   └── SearchHistory.tsx
├── model/
│   ├── searchStore.ts
│   └── searchApi.ts
└── lib/
    └── searchUtils.ts

features/brands/
├── ui/
│   ├── PopularBrands.tsx
│   ├── BrandCard.tsx
│   └── BrandsSkeleton.tsx
├── model/
│   ├── brandsStore.ts
│   └── brandsApi.ts
└── lib/
    └── brandsUtils.ts

entities/category/
├── ui/
│   ├── CategoryIcon.tsx
│   └── CategoryBadge.tsx
├── model/
│   ├── categoryStore.ts
│   ├── categoryApi.ts
│   └── categoryTypes.ts
├── lib/
│   └── categoryUtils.ts
└── types/
    └── category.ts

entities/brand/
├── ui/
│   ├── BrandLogo.tsx
│   └── BrandCard.tsx
├── model/
│   ├── brandStore.ts
│   ├── brandApi.ts
│   └── brandTypes.ts
├── lib/
│   └── brandUtils.ts
└── types/
    └── brand.ts

shared/ui/
├── dialog/
│   ├── Dialog.tsx
│   ├── DialogContent.tsx
│   └── DialogTrigger.tsx
├── button/
│   ├── Button.tsx
│   └── buttonVariants.ts
└── category-icon/
    ├── CategoryIcon.tsx
    └── categoryIcons.ts
```

## Zustand Store для категорий

### Store для категорий с Supabase интеграцией
```typescript
// entities/category/store/useCategoryStore.ts
import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { supabase } from '@/shared/api/supabase'

interface Category {
  id: string
  name: string
  slug: string
  icon: string
  order: number
  is_active: boolean
  created_at: string
  updated_at: string
}

interface Subcategory {
  id: string
  name: string
  slug: string
  category_id: string
  order: number
  is_active: boolean
  items: CategoryItem[]
}

interface CategoryItem {
  id: string
  name: string
  slug: string
  subcategory_id: string
  order: number
  is_active: boolean
}

interface CategoryStore {
  categories: Category[]
  subcategories: Subcategory[]
  selectedCategory: string | null
  loading: boolean
  error: string | null
  fetchCategories: () => Promise<void>
  fetchSubcategories: (categoryId: string) => Promise<void>
  setSelectedCategory: (categoryId: string | null) => void
  searchCategories: (query: string) => Category[]
  clearError: () => void
}

export const useCategoryStore = create<CategoryStore>()(
  persist(
    (set, get) => ({
      categories: [],
      subcategories: [],
      selectedCategory: null,
      loading: false,
      error: null,

      fetchCategories: async () => {
        set({ loading: true, error: null })
        
        try {
          const { data, error } = await supabase
            .from('categories')
            .select('*')
            .eq('is_active', true)
            .order('order', { ascending: true })
          
          if (error) throw error
          
          set({ categories: data || [], loading: false })
        } catch (error: any) {
          set({ error: error.message, loading: false })
        }
      },

      fetchSubcategories: async (categoryId) => {
        set({ loading: true, error: null })
        
        try {
          const { data, error } = await supabase
            .from('subcategories')
            .select(`
              *,
              items (
                id,
                name,
                slug,
                order,
                is_active
              )
            `)
            .eq('category_id', categoryId)
            .eq('is_active', true)
            .order('order', { ascending: true })
          
          if (error) throw error
          
          set({ subcategories: data || [], loading: false })
        } catch (error: any) {
          set({ error: error.message, loading: false })
        }
      },

      setSelectedCategory: (categoryId) => {
        set({ selectedCategory: categoryId })
        if (categoryId) {
          get().fetchSubcategories(categoryId)
        }
      },

      searchCategories: (query) => {
        const { categories } = get()
        if (!query) return categories
        
        return categories.filter(category =>
          category.name.toLowerCase().includes(query.toLowerCase()) ||
          category.slug.toLowerCase().includes(query.toLowerCase())
        )
      },

      clearError: () => set({ error: null })
    }),
    {
      name: 'category-store',
      partialize: (state) => ({ 
        categories: state.categories,
        selectedCategory: state.selectedCategory 
      }),
    }
  )
)
```

## Состояния и интерактивность

### Состояния загрузки
```typescript
// features/category-navigation/ui/CategoryListSkeleton.tsx
export function CategoryListSkeleton({ variant }: { variant: 'desktop' | 'mobile' }) {
  const isMobile = variant === 'mobile';
  
  return (
    <div className={isMobile ? 'py-2' : 'p-2'}>
      {Array.from({ length: 8 }).map((_, index) => (
        <div
          key={index}
          className={`
            flex items-center animate-pulse
            ${isMobile ? 'p-4' : 'p-3 rounded-lg mx-2'}
          `}
        >
          <div className="w-6 h-6 bg-gray-200 rounded mr-3" />
          <div className="flex-1 h-4 bg-gray-200 rounded" />
        </div>
      ))}
    </div>
  );
}
```

### Анимации
```typescript
// widgets/catalog-popup/ui/CatalogPopup.tsx
import { motion, AnimatePresence } from 'framer-motion';

export function CatalogPopup({ isOpen, onClose }: CatalogPopupProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent>
              {/* Содержимое попапа */}
            </DialogContent>
          </Dialog>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
```

## Интеграция с бэкендом

### API endpoints
```typescript
// entities/category/model/categoryApi.ts
export const categoryApi = {
  getCategories: () => api.get<Category[]>('/categories'),
  getSubcategories: (categoryId: string) => 
    api.get<SubcategoryGroup[]>(`/categories/${categoryId}/subcategories`),
  searchCategories: (query: string) => 
    api.get<Category[]>(`/categories/search?q=${query}`),
};

// entities/brand/model/brandApi.ts
export const brandApi = {
  getPopularBrands: () => api.get<Brand[]>('/brands/popular'),
  getBrandsByCategory: (categoryId: string) => 
    api.get<Brand[]>(`/brands/category/${categoryId}`),
};
```

### Zustand stores
```typescript
// widgets/catalog-popup/model/catalogPopupStore.ts
import { create } from 'zustand';

interface CatalogPopupStore {
  isOpen: boolean;
  selectedCategory: string | null;
  searchQuery: string;
  openPopup: () => void;
  closePopup: () => void;
  selectCategory: (categoryId: string) => void;
  setSearchQuery: (query: string) => void;
}

export const useCatalogPopupStore = create<CatalogPopupStore>((set) => ({
  isOpen: false,
  selectedCategory: null,
  searchQuery: '',
  
  openPopup: () => set({ isOpen: true }),
  closePopup: () => set({ isOpen: false, selectedCategory: null, searchQuery: '' }),
  selectCategory: (categoryId) => set({ selectedCategory: categoryId }),
  setSearchQuery: (query) => set({ searchQuery: query }),
}));
```

## Использование в шапке

```typescript
// widgets/header/ui/Header.tsx
import { useCatalogPopupStore } from '@/widgets/catalog-popup';

export function Header() {
  const { openPopup } = useCatalogPopupStore();

  return (
    <header className="bg-lime-500 text-white">
      <div className="container mx-auto flex items-center justify-between py-4">
        <div className="flex items-center space-x-6">
          <Logo />
          <Button 
            variant="ghost" 
            className="text-white hover:bg-lime-600"
            onClick={openPopup}
          >
            <Menu className="mr-2 h-4 w-4" />
            Каталог
          </Button>
        </div>
        
        {/* Остальные элементы шапки */}
      </div>
    </header>
  );
}
```

Этот анализ всплывающего окна каталога обеспечивает полное понимание структуры, компонентов и функциональности, необходимых для реализации современного навигационного компонента маркетплейса.
