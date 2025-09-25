# Анализ страницы магазина

## Обзор страницы

**Страница магазина** - это специализированная страница для просмотра товаров конкретного магазина/продавца. Страница демонстрирует товары, информацию о магазине, рейтинги и отзывы, а также предоставляет возможности для взаимодействия с магазином.

## Структура страницы

### 🖥️ **Десктопная версия**

#### **1. Шапка сайта**
- **Верхняя панель**: Зеленая полоса с выбором региона "Romané", "Кишинёв" и навигационными ссылками
- **Основная шапка**: 
  - Логотип "my shop" (розовый "my" + зеленый "shop")
  - Кнопка "Каталог" с иконкой гамбургера
  - Поисковая строка с иконкой лупы
  - Иконки: "Мой профиль", "Избранное" (2), "Корзина" (3)

#### **2. Навигационные элементы**
- **Хлебные крошки**: "Главная / Магазины / [Название магазина]"
- **Заголовок страницы**: Название магазина + общее количество товаров

#### **3. Информация о магазине**
- **Логотип и название магазина**
- **Категория магазина** (например, "Электроника")
- **Рейтинг и отзывы**
- **Количество товаров**
- **Статус магазина** (онлайн/офлайн)

#### **4. Панель поиска и фильтрации**
- **Поисковая строка**: "Я ищу..." с иконкой лупы
- **Фильтры**: 
  - "Все категории" (выпадающий список)
  - "В алфавитном порядке" (сортировка)
- **Кнопка фильтров** с иконкой

#### **5. Сетка товаров магазина**
- **4 колонки** товаров в сетке
- **Карточка товара**:
  - Изображения популярных товаров (iPhone, MacBook, AirPods, Apple Watch)
  - Название товара
  - Цена (например, "16 245 MDL")
  - Кнопка "Смотреть все товары"
  - Иконка избранного (сердце)

#### **6. Дополнительные секции**
- **"Вместе с этим берут"**: Рекомендуемые товары
- **"Недавно просмотренные"**: Горизонтальная прокрутка
- **Футер**: Информация о компании, ссылки, социальные сети

### 📱 **Мобильная версия**

#### **1. Шапка**
- Статус-бар мобильного устройства
- Поисковая строка с иконкой лупы и меню
- Хлебные крошки: "Главная / Магазины / [Название магазина]"

#### **2. Заголовок и информация о магазине**
- Название магазина
- Категория магазина
- Рейтинг и отзывы
- Количество товаров

#### **3. Панель управления**
- Поисковая строка
- Сортировка "В алфавитном порядке"
- Иконка фильтров

#### **4. Сетка товаров**
- **2 колонки** (адаптивная сетка)
- **Карточка товара**:
  - Изображения товаров
  - Название товара
  - Цена
  - Кнопка "Смотреть все товары"
  - Иконка избранного

#### **5. Нижняя навигация**
- Главная, Каталог, Профиль, Избранное, Корзина

### 🔍 **Модальные окна (мобильная версия)**

#### **1. Поиск среди магазинов**
- **Заголовок**: "Поиск среди магазинов" с кнопкой закрытия
- **Поле ввода**: "Название" с плейсхолдером
- **Кнопки**: "Отменить" и "Найти"

#### **2. Фильтры магазинов**
- **Категории**: Выбор категории магазина
- **Сортировка**: По алфавиту, по рейтингу, по количеству товаров
- **Статус**: Активные, неактивные магазины

## Компоненты и архитектура

### 🏗️ **FSD Архитектура**

#### **Pages Layer**
```typescript
// pages/StorePage
interface StorePageProps {
  storeId: string;
  store: Store;
  products: Product[];
  filters: StoreFilterState;
  sortBy: StoreSortOption;
}

// pages/StoreProductsPage
interface StoreProductsPageProps {
  storeId: string;
  products: Product[];
  filters: ProductFilterState;
  sortBy: ProductSortOption;
}
```

#### **Widgets Layer**
```typescript
// widgets/StoreHeader
interface StoreHeaderProps {
  store: Store;
  onFollow: (storeId: string) => void;
  onUnfollow: (storeId: string) => void;
}

// widgets/StoreProductsGrid
interface StoreProductsGridProps {
  products: Product[];
  loading: boolean;
  onProductClick: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onAddToFavorites: (product: Product) => void;
}

// widgets/StoreSearchFilter
interface StoreSearchFilterProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onFilterChange: (filters: StoreFilterState) => void;
  onSortChange: (sort: StoreSortOption) => void;
}
```

#### **Features Layer**
```typescript
// features/StoreFollowing
interface StoreFollowingState {
  followedStores: string[];
  isFollowing: (storeId: string) => boolean;
  followStore: (storeId: string) => void;
  unfollowStore: (storeId: string) => void;
}

// features/StoreSearch
interface StoreSearchState {
  searchQuery: string;
  searchResults: Store[];
  isSearching: boolean;
  performSearch: (query: string) => void;
  clearSearch: () => void;
}

// features/StoreFiltering
interface StoreFilterState {
  categories: string[];
  status: 'all' | 'active' | 'inactive';
  rating: number;
  sortBy: StoreSortOption;
}

// features/StoreSorting
type StoreSortOption = 'alphabetical' | 'rating' | 'products-count' | 'newest';
```

#### **Entities Layer**
```typescript
// entities/Store
interface Store {
  id: string;
  name: string;
  logo: string;
  category: string;
  rating: number;
  reviewCount: number;
  productCount: number;
  isActive: boolean;
  isFollowing: boolean;
  description?: string;
  contactInfo: StoreContactInfo;
  socialLinks: SocialLinks;
  workingHours?: WorkingHours;
}

// entities/StoreProduct
interface StoreProduct {
  id: string;
  storeId: string;
  name: string;
  price: number;
  originalPrice?: number;
  discount?: number;
  images: string[];
  rating: number;
  reviewCount: number;
  isInStock: boolean;
  installmentPrice?: number;
  deliveryDate?: string;
  pickupAvailable: boolean;
}

// entities/StoreContact
interface StoreContactInfo {
  phone?: string;
  email?: string;
  address?: string;
  website?: string;
}

// entities/SocialLinks
interface SocialLinks {
  instagram?: string;
  facebook?: string;
  telegram?: string;
  whatsapp?: string;
}
```

## shadcn/ui компоненты для магазинов

### Карточка магазина с shadcn/ui
```typescript
// entities/store/ui/StoreCard.tsx
import { Card, CardContent, CardHeader } from "@/shared/ui/card"
import { Button } from "@/shared/ui/button"
import { Badge } from "@/shared/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/shared/ui/avatar"
import { Heart, Star, MapPin, Phone, Mail, Globe } from "lucide-react"
import { useStoreStore } from "@/entities/store/store"
import { useState } from "react"

interface StoreCardProps {
  store: Store
  onViewStore: (store: Store) => void
}

export function StoreCard({ store, onViewStore }: StoreCardProps) {
  const { followStore, unfollowStore } = useStoreStore()
  const [isFollowing, setIsFollowing] = useState(store.isFollowed || false)
  const [loading, setLoading] = useState(false)

  const handleToggleFollow = async () => {
    setLoading(true)
    try {
      if (isFollowing) {
        await unfollowStore(store.id)
        setIsFollowing(false)
      } else {
        await followStore(store.id)
        setIsFollowing(true)
      }
    } catch (error) {
      console.error('Error toggling follow:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <Card className="group hover:shadow-lg transition-shadow">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex items-center space-x-3">
            <Avatar className="w-12 h-12">
              <AvatarImage src={store.logo} alt={store.name} />
              <AvatarFallback>{store.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div>
              <h3 className="font-semibold text-lg">{store.name}</h3>
              <p className="text-sm text-gray-600">{store.category}</p>
            </div>
          </div>
          
          <Button
            variant="ghost"
            size="sm"
            onClick={handleToggleFollow}
            disabled={loading}
            className={`h-8 w-8 p-0 ${
              isFollowing ? 'text-red-500' : 'text-gray-400'
            }`}
          >
            <Heart className={`h-4 w-4 ${isFollowing ? 'fill-current' : ''}`} />
          </Button>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Рейтинг и отзывы */}
        <div className="flex items-center space-x-2">
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-4 h-4 ${
                  i < Math.floor(store.rating) 
                    ? 'text-yellow-400 fill-current' 
                    : 'text-gray-300'
                }`}
              />
            ))}
          </div>
          <span className="text-sm text-gray-600">
            {store.rating.toFixed(1)} ({store.reviewCount} отзывов)
          </span>
        </div>

        {/* Статистика */}
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center space-x-4">
            <span className="text-gray-600">
              {store.productCount} товаров
            </span>
            <Badge 
              variant={store.isOnline ? "default" : "secondary"}
              className={store.isOnline ? "bg-green-100 text-green-800" : ""}
            >
              {store.isOnline ? "Онлайн" : "Офлайн"}
            </Badge>
          </div>
        </div>

        {/* Контактная информация */}
        {store.contact && (
          <div className="space-y-2">
            {store.contact.address && (
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <MapPin className="w-4 h-4" />
                <span>{store.contact.address}</span>
              </div>
            )}
            {store.contact.phone && (
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <Phone className="w-4 h-4" />
                <span>{store.contact.phone}</span>
              </div>
            )}
            {store.contact.email && (
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <Mail className="w-4 h-4" />
                <span>{store.contact.email}</span>
              </div>
            )}
            {store.contact.website && (
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <Globe className="w-4 h-4" />
                <a 
                  href={store.contact.website} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:underline"
                >
                  {store.contact.website}
                </a>
              </div>
            )}
          </div>
        )}

        {/* Социальные сети */}
        {store.socialLinks && (
          <div className="flex items-center space-x-2">
            {store.socialLinks.instagram && (
              <Button variant="outline" size="sm" asChild>
                <a href={store.socialLinks.instagram} target="_blank" rel="noopener noreferrer">
                  Instagram
                </a>
              </Button>
            )}
            {store.socialLinks.facebook && (
              <Button variant="outline" size="sm" asChild>
                <a href={store.socialLinks.facebook} target="_blank" rel="noopener noreferrer">
                  Facebook
                </a>
              </Button>
            )}
            {store.socialLinks.telegram && (
              <Button variant="outline" size="sm" asChild>
                <a href={store.socialLinks.telegram} target="_blank" rel="noopener noreferrer">
                  Telegram
                </a>
              </Button>
            )}
          </div>
        )}

        {/* Кнопка просмотра магазина */}
        <Button 
          onClick={() => onViewStore(store)} 
          className="w-full"
        >
          Смотреть товары магазина
        </Button>
      </CardContent>
    </Card>
  )
}
```

### Модальное окно поиска магазинов
```typescript
// features/store-search/ui/StoreSearchModal.tsx
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/shared/ui/dialog"
import { Input } from "@/shared/ui/input"
import { Button } from "@/shared/ui/button"
import { Label } from "@/shared/ui/label"
import { Search, X } from "lucide-react"
import { useStoreStore } from "@/entities/store/store"
import { useState, useEffect } from "react"

interface StoreSearchModalProps {
  isOpen: boolean
  onClose: () => void
  onSelectStore: (store: Store) => void
}

export function StoreSearchModal({ isOpen, onClose, onSelectStore }: StoreSearchModalProps) {
  const { searchStores, searchResults, loading } = useStoreStore()
  const [query, setQuery] = useState("")

  const handleSearch = async () => {
    if (query.trim()) {
      await searchStores(query)
    }
  }

  const handleSelectStore = (store: Store) => {
    onSelectStore(store)
    onClose()
  }

  useEffect(() => {
    if (isOpen) {
      setQuery("")
    }
  }, [isOpen])

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center justify-between">
            Поиск среди магазинов
            <Button variant="ghost" size="sm" onClick={onClose}>
              <X className="w-4 h-4" />
            </Button>
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          {/* Поисковая строка */}
          <div className="space-y-2">
            <Label htmlFor="search">Название магазина</Label>
            <div className="flex space-x-2">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  id="search"
                  placeholder="Введите название магазина"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="pl-10"
                  onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                />
              </div>
              <Button onClick={handleSearch} disabled={loading || !query.trim()}>
                {loading ? "Поиск..." : "Найти"}
              </Button>
            </div>
          </div>

          {/* Результаты поиска */}
          {searchResults.length > 0 && (
            <div className="space-y-2">
              <h3 className="font-medium">Результаты поиска:</h3>
              <div className="max-h-96 overflow-y-auto space-y-2">
                {searchResults.map((store) => (
                  <div
                    key={store.id}
                    className="flex items-center space-x-3 p-3 border rounded-lg hover:bg-gray-50 cursor-pointer"
                    onClick={() => handleSelectStore(store)}
                  >
                    <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center">
                      {store.logo ? (
                        <img src={store.logo} alt={store.name} className="w-full h-full rounded-full object-cover" />
                      ) : (
                        <span className="text-sm font-medium">{store.name.charAt(0)}</span>
                      )}
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium">{store.name}</h4>
                      <p className="text-sm text-gray-600">{store.category}</p>
                      <div className="flex items-center space-x-2">
                        <div className="flex">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`w-3 h-3 ${
                                i < Math.floor(store.rating) 
                                  ? 'text-yellow-400 fill-current' 
                                  : 'text-gray-300'
                              }`}
                            />
                          ))}
                        </div>
                        <span className="text-xs text-gray-500">
                          {store.rating.toFixed(1)} ({store.reviewCount})
                        </span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-600">{store.productCount} товаров</p>
                      <Badge variant={store.isOnline ? "default" : "secondary"}>
                        {store.isOnline ? "Онлайн" : "Офлайн"}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {searchResults.length === 0 && query && !loading && (
            <div className="text-center py-8 text-gray-500">
              Магазины не найдены
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
```

#### **Shared Layer**
```typescript
// shared/ui/StoreCard
interface StoreCardProps {
  store: Store;
  onFollow: (store: Store) => void;
  onUnfollow: (store: Store) => void;
  onViewStore: (store: Store) => void;
}

// shared/ui/StoreSearchModal
interface StoreSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSearch: (query: string) => void;
  searchResults: Store[];
  loading: boolean;
}

// shared/ui/StoreFilterModal
interface StoreFilterModalProps {
  isOpen: boolean;
  onClose: () => void;
  filters: StoreFilterState;
  onApply: (filters: StoreFilterState) => void;
  onReset: () => void;
}
```

### 🎨 **Дизайн-система**

#### **Цветовая палитра**
- **Основной**: Белый (#FFFFFF)
- **Акцентный**: Зеленый (#00C851)
- **Вторичный**: Оранжевый (#FF6B35)
- **Текст**: Темно-серый (#333333)
- **Фон**: Светло-серый (#F5F5F5)
- **Брендинг**: Розовый (#E91E63) + Зеленый (#00C851)

#### **Типографика**
- **Заголовки магазина**: Bold, 24px-32px
- **Названия товаров**: Medium, 16px-18px
- **Цены**: Bold, 18px-24px
- **Описания**: Regular, 14px-16px

#### **Компоненты**
- **Карточки магазинов**: Закругленные углы (12px), тени
- **Кнопки**: Закругленные углы (8px), градиенты
- **Модальные окна**: Полупрозрачный фон, анимации
- **Иконки**: Единый стиль, размеры 16px-24px

### ⚡ **Функциональность**

#### **Управление избранными магазинами**
```typescript
// features/StoreFollowing
const useStoreFollowing = () => {
  const [followedStores, setFollowedStores] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  const followStore = async (storeId: string) => {
    try {
      setLoading(true);
      await storeAPI.followStore(storeId);
      setFollowedStores(prev => [...prev, storeId]);
      toast.success('Магазин добавлен в избранное');
    } catch (error) {
      toast.error('Ошибка при добавлении в избранное');
    } finally {
      setLoading(false);
    }
  };

  const unfollowStore = async (storeId: string) => {
    try {
      setLoading(true);
      await storeAPI.unfollowStore(storeId);
      setFollowedStores(prev => prev.filter(id => id !== storeId));
      toast.success('Магазин удален из избранного');
    } catch (error) {
      toast.error('Ошибка при удалении из избранного');
    } finally {
      setLoading(false);
    }
  };

  const isFollowing = (storeId: string) => followedStores.includes(storeId);

  return { followedStores, loading, followStore, unfollowStore, isFollowing };
};
```

#### **Поиск магазинов**
```typescript
// features/StoreSearch
const useStoreSearch = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<Store[]>([]);
  const [isSearching, setIsSearching] = useState(false);

  const performSearch = async (query: string) => {
    if (!query.trim()) {
      setSearchResults([]);
      return;
    }

    try {
      setIsSearching(true);
      const results = await storeAPI.searchStores(query);
      setSearchResults(results);
    } catch (error) {
      toast.error('Ошибка при поиске магазинов');
    } finally {
      setIsSearching(false);
    }
  };

  const clearSearch = () => {
    setSearchQuery('');
    setSearchResults([]);
  };

  return { searchQuery, searchResults, isSearching, performSearch, clearSearch };
};
```

#### **Фильтрация и сортировка**
```typescript
// features/StoreFiltering
const useStoreFiltering = () => {
  const [filters, setFilters] = useState<StoreFilterState>({
    categories: [],
    status: 'all',
    rating: 0,
    sortBy: 'alphabetical'
  });

  const applyFilters = (newFilters: StoreFilterState) => {
    setFilters(newFilters);
    // API call to fetch filtered stores
  };

  const resetFilters = () => {
    setFilters(initialFilters);
  };

  return { filters, applyFilters, resetFilters };
};
```

## Zustand Store для магазинов с Supabase интеграцией

### Store для магазинов
```typescript
// entities/store/store/useStoreStore.ts
import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { supabase } from '@/shared/api/supabase'

interface Store {
  id: string
  name: string
  slug: string
  logo?: string
  category: string
  rating: number
  reviewCount: number
  productCount: number
  isOnline: boolean
  isFollowed?: boolean
  contact?: {
    phone?: string
    email?: string
    address?: string
    website?: string
  }
  socialLinks?: {
    instagram?: string
    facebook?: string
    telegram?: string
    whatsapp?: string
  }
  created_at: string
  updated_at: string
}

interface StoreStore {
  stores: Store[]
  currentStore: Store | null
  searchResults: Store[]
  followedStores: string[]
  loading: boolean
  error: string | null
  
  fetchStores: (filters?: StoreFilters) => Promise<void>
  fetchStoreById: (storeId: string) => Promise<void>
  searchStores: (query: string) => Promise<void>
  followStore: (storeId: string) => Promise<void>
  unfollowStore: (storeId: string) => Promise<void>
  getStoreProducts: (storeId: string, filters?: ProductFilters) => Promise<Product[]>
  clearError: () => void
}

interface StoreFilters {
  category?: string
  status?: 'all' | 'online' | 'offline'
  rating?: number
  sortBy?: 'alphabetical' | 'rating' | 'products' | 'newest'
}

export const useStoreStore = create<StoreStore>()(
  persist(
    (set, get) => ({
      stores: [],
      currentStore: null,
      searchResults: [],
      followedStores: [],
      loading: false,
      error: null,

      fetchStores: async (filters) => {
        set({ loading: true, error: null })
        
        try {
          let query = supabase
            .from('stores')
            .select(`
              *,
              contact_info (
                phone,
                email,
                address,
                website
              ),
              social_links (
                instagram,
                facebook,
                telegram,
                whatsapp
              )
            `)
            .eq('is_active', true)

          // Применяем фильтры
          if (filters?.category) {
            query = query.eq('category', filters.category)
          }

          if (filters?.status === 'online') {
            query = query.eq('is_online', true)
          } else if (filters?.status === 'offline') {
            query = query.eq('is_online', false)
          }

          if (filters?.rating && filters.rating > 0) {
            query = query.gte('rating', filters.rating)
          }

          // Сортировка
          switch (filters?.sortBy) {
            case 'rating':
              query = query.order('rating', { ascending: false })
              break
            case 'products':
              query = query.order('product_count', { ascending: false })
              break
            case 'newest':
              query = query.order('created_at', { ascending: false })
              break
            default:
              query = query.order('name', { ascending: true })
          }

          const { data, error } = await query

          if (error) throw error

          set({ stores: data || [], loading: false })
        } catch (error: any) {
          set({ error: error.message, loading: false })
        }
      },

      fetchStoreById: async (storeId) => {
        set({ loading: true, error: null })
        
        try {
          const { data, error } = await supabase
            .from('stores')
            .select(`
              *,
              contact_info (
                phone,
                email,
                address,
                website
              ),
              social_links (
                instagram,
                facebook,
                telegram,
                whatsapp
              )
            `)
            .eq('id', storeId)
            .single()

          if (error) throw error

          set({ currentStore: data, loading: false })
        } catch (error: any) {
          set({ error: error.message, loading: false })
        }
      },

      searchStores: async (query) => {
        set({ loading: true, error: null })
        
        try {
          const { data, error } = await supabase
            .from('stores')
            .select(`
              *,
              contact_info (
                phone,
                email,
                address,
                website
              ),
              social_links (
                instagram,
                facebook,
                telegram,
                whatsapp
              )
            `)
            .or(`name.ilike.%${query}%,category.ilike.%${query}%`)
            .eq('is_active', true)
            .order('name', { ascending: true })

          if (error) throw error

          set({ searchResults: data || [], loading: false })
        } catch (error: any) {
          set({ error: error.message, loading: false })
        }
      },

      followStore: async (storeId) => {
        try {
          const { error } = await supabase
            .from('user_followed_stores')
            .insert({ store_id: storeId })

          if (error) throw error

          set((state) => ({
            followedStores: [...state.followedStores, storeId]
          }))
        } catch (error: any) {
          set({ error: error.message })
          throw error
        }
      },

      unfollowStore: async (storeId) => {
        try {
          const { error } = await supabase
            .from('user_followed_stores')
            .delete()
            .eq('store_id', storeId)

          if (error) throw error

          set((state) => ({
            followedStores: state.followedStores.filter(id => id !== storeId)
          }))
        } catch (error: any) {
          set({ error: error.message })
          throw error
        }
      },

      getStoreProducts: async (storeId, filters) => {
        try {
          let query = supabase
            .from('products')
            .select(`
              *,
              product_images (
                id,
                url,
                alt_text
              ),
              categories (
                id,
                name,
                slug
              )
            `)
            .eq('store_id', storeId)
            .eq('is_active', true)

          // Применяем фильтры товаров
          if (filters?.priceRange) {
            query = query
              .gte('price', filters.priceRange[0])
              .lte('price', filters.priceRange[1])
          }

          if (filters?.brands && filters.brands.length > 0) {
            query = query.in('brand', filters.brands)
          }

          if (filters?.categories && filters.categories.length > 0) {
            query = query.in('category_id', filters.categories)
          }

          // Сортировка
          switch (filters?.sortBy) {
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

          const { data, error } = await query

          if (error) throw error

          return data || []
        } catch (error: any) {
          set({ error: error.message })
          throw error
        }
      },

      clearError: () => set({ error: null })
    }),
    {
      name: 'store-store',
      partialize: (state) => ({ 
        followedStores: state.followedStores,
        currentStore: state.currentStore
      }),
    }
  )
)
```

#### **Управление состоянием**
```typescript
// app/store/storeStore
interface StoreState {
  stores: Store[];
  currentStore: Store | null;
  followedStores: string[];
  searchResults: Store[];
  filters: StoreFilterState;
  loading: boolean;
  error: string | null;
}

const useStoreStore = create<StoreState>((set, get) => ({
  stores: [],
  currentStore: null,
  followedStores: [],
  searchResults: [],
  filters: initialFilters,
  loading: false,
  error: null,

  setStores: (stores) => set({ stores }),
  setCurrentStore: (store) => set({ currentStore: store }),
  setFollowedStores: (stores) => set({ followedStores: stores }),
  setSearchResults: (results) => set({ searchResults: results }),
  setFilters: (filters) => set({ filters }),
  setLoading: (loading) => set({ loading }),
  setError: (error) => set({ error }),
}));
```

### 🔄 **API интеграция**

#### **Эндпоинты**
```typescript
// API endpoints
const storeAPI = {
  getStores: (params: StoreParams) => 
    GET('/api/stores', params),
  
  getStore: (storeId: string) => 
    GET(`/api/stores/${storeId}`),
  
  getStoreProducts: (storeId: string, params: ProductParams) => 
    GET(`/api/stores/${storeId}/products`, params),
  
  searchStores: (query: string) => 
    GET('/api/stores/search', { query }),
  
  followStore: (storeId: string) => 
    POST(`/api/stores/${storeId}/follow`),
  
  unfollowStore: (storeId: string) => 
    DELETE(`/api/stores/${storeId}/follow`),
  
  getFollowedStores: () => 
    GET('/api/stores/followed')
};

// Types
interface StoreParams {
  category?: string;
  status?: 'all' | 'active' | 'inactive';
  rating?: number;
  sortBy?: StoreSortOption;
  page?: number;
  limit?: number;
}

interface ProductParams {
  storeId: string;
  filters: ProductFilterState;
  sortBy: ProductSortOption;
  page: number;
  limit: number;
}
```

#### **Обработка состояний**
```typescript
// features/StoreLoading
const useStoreLoading = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchStores = async (params: StoreParams) => {
    try {
      setLoading(true);
      setError(null);
      const stores = await storeAPI.getStores(params);
      return stores;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { loading, error, fetchStores };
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

// Store grid system
.store-grid {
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

// Store card responsive
.store-card {
  @media (max-width: $tablet) {
    padding: 12px;
    font-size: 14px;
  }
  
  @media (min-width: $tablet) {
    padding: 16px;
    font-size: 16px;
  }
}
```

#### **Мобильные модальные окна**
```typescript
// features/MobileStoreModals
const useMobileStoreModals = () => {
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);

  const openSearchModal = () => {
    setIsSearchModalOpen(true);
  };

  const closeSearchModal = () => {
    setIsSearchModalOpen(false);
  };

  const openFilterModal = () => {
    setIsFilterModalOpen(true);
  };

  const closeFilterModal = () => {
    setIsFilterModalOpen(false);
  };

  return {
    isSearchModalOpen,
    isFilterModalOpen,
    openSearchModal,
    closeSearchModal,
    openFilterModal,
    closeFilterModal
  };
};
```

### 🎯 **Пользовательские сценарии**

#### **1. Просмотр магазинов**
1. Пользователь заходит на страницу "Магазины"
2. Видит список всех доступных магазинов
3. Может просматривать информацию о каждом магазине
4. Может добавить магазин в избранное

#### **2. Поиск магазинов**
1. Пользователь вводит название магазина в поисковую строку
2. Видит результаты поиска в реальном времени
3. Может выбрать нужный магазин из результатов
4. Переходит на страницу магазина

#### **3. Фильтрация магазинов**
1. Пользователь открывает фильтры
2. Выбирает категорию, статус, рейтинг
3. Применяет фильтры
4. Видит отфильтрованный список магазинов

#### **4. Просмотр товаров магазина**
1. Пользователь выбирает магазин
2. Переходит на страницу магазина
3. Видит все товары этого магазина
4. Может фильтровать и сортировать товары

### 🚀 **Оптимизация производительности**

#### **Виртуализация списка магазинов**
```typescript
// features/StoreVirtualization
const useStoreVirtualization = () => {
  const [visibleStores, setVisibleStores] = useState<Store[]>([]);
  const [startIndex, setStartIndex] = useState(0);
  const [endIndex, setEndIndex] = useState(20);

  const updateVisibleStores = (stores: Store[], scrollTop: number) => {
    const newStartIndex = Math.floor(scrollTop / itemHeight);
    const newEndIndex = Math.min(newStartIndex + visibleCount, stores.length);
    
    setStartIndex(newStartIndex);
    setEndIndex(newEndIndex);
    setVisibleStores(stores.slice(newStartIndex, newEndIndex));
  };

  return { visibleStores, updateVisibleStores };
};
```

#### **Ленивая загрузка изображений**
```typescript
// shared/ui/LazyStoreImage
const LazyStoreImage: React.FC<LazyStoreImageProps> = ({ src, alt, ...props }) => {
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
    <h1>Магазины</h1>
    <nav aria-label="Breadcrumb">
      <ol>
        <li><a href="/">Главная</a></li>
        <li aria-current="page">Магазины</li>
      </ol>
    </nav>
  </header>
  
  <section aria-label="Поиск и фильтры">
    <h2>Поиск магазинов</h2>
    <!-- Search and filter controls -->
  </section>
  
  <section aria-label="Список магазинов">
    <h2>Доступные магазины</h2>
    <!-- Store grid -->
  </section>
</main>
```

#### **ARIA атрибуты**
```typescript
// Accessibility attributes
const StoreCard: React.FC<StoreCardProps> = ({ store }) => (
  <article
    role="article"
    aria-labelledby={`store-${store.id}-name`}
    aria-describedby={`store-${store.id}-description`}
  >
    <h3 id={`store-${store.id}-name`}>{store.name}</h3>
    <div id={`store-${store.id}-description`}>
      {/* Store details */}
    </div>
    <button
      aria-label={`Добавить ${store.name} в избранное`}
      onClick={() => onFollow(store)}
    >
      <HeartIcon />
    </button>
  </article>
);
```

## Заключение

Страница магазинов представляет собой ключевой компонент marketplace платформы с:

- **Интуитивной навигацией** по магазинам и продавцам
- **Продвинутой системой поиска** с модальными окнами
- **Удобным управлением избранными** магазинами
- **Адаптивным дизайном** для всех устройств
- **Оптимизированной производительностью** с виртуализацией
- **SEO-оптимизированной структурой**
- **Доступностью для всех пользователей**

Страница обеспечивает отличный пользовательский опыт при поиске и выборе магазинов, с возможностью детальной настройки параметров поиска и удобной навигацией по результатам.
