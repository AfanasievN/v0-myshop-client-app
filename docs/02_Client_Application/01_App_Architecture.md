# Архитектура веб-приложения маркетплейса

## Обзор
Документ описывает архитектуру веб-приложения маркетплейса для молдавского рынка, включая технический стек, Feature-Sliced Design архитектуру, паттерны разработки и интеграции.

## Связанные документы

### 📋 **Основные документы**
- [Структура веб-приложения](06_Web_Application_Structure.md) - Общая структура и навигация
- [API интеграция](03_API_Integration.md) - Интеграция с backend
- [Современный технический стек](04_Modern_Tech_Stack.md) - Детальный стек технологий
- [Дизайн-система](05_Design_System.md) - UI компоненты и стили

### 🏠 **Страницы приложения**
- [Главная страница](08_Homepage_Analysis.md) - Анализ главной страницы
- [Каталог (pop-up)](09_Catalog_Popup_Analysis.md) - Всплывающий каталог
- [Страница товара](10_Product_Page_Reviews_Analysis.md) - Детальная страница товара
- [Корзина](11_Cart_Page_Analysis.md) - Страница корзины покупок
- [Каталог товаров](12_Catalog_Page_Analysis.md) - Страница каталога
- [Магазины](13_Store_Page_Analysis.md) - Страница магазинов
- [Акции](14_Promotions_Page_Analysis.md) - Страница промо-акций
- [Авторизация](15_Auth_Popup_Analysis.md) - Popup авторизации
- [Оформление заказа](16_Order_Placement_Page_Analysis.md) - Процесс оформления
- [Условия возврата](17_Return_Policy_Page_Analysis.md) - Политика возврата
- [О нас](18_About_Us_Page_Analysis.md) - Информация о компании
- [Мои заказы](19_My_Orders_Page_Analysis.md) - История заказов
- [Возвраты](20_Returns_Page_Analysis.md) - Управление возвратами
- [Доставка и оплата](21_Delivery_Payment_Page_Analysis.md) - Условия доставки

### 🔧 **Технические документы**
- [Техническая спецификация API](31_Technical_API_Specification.md) - Полная спецификация API и типов данных
- [Схема базы данных](32_Database_Schema_Diagram.md) - Схема БД и связей
- [Система характеристик товаров](33_Product_Specifications_System.md) - Расширенная система характеристик
- [Архитектура масштабируемости](34_System_Scalability_Architecture.md) - Алгоритмы и масштабируемость
- [Оптимизация производительности](35_Performance_Optimization_System.md) - Система оптимизации скорости
- [Общие компоненты](29_Common_Components_Reference.md) - Справочник общих компонентов
- [Итоговое руководство](36_Final_Implementation_Guide.md) - Полное руководство по реализации

## Технический стек

### Frontend
- **Vite** - Быстрый сборщик и dev-сервер
- **React 18** - UI библиотека с Concurrent Features
- **TypeScript 5** - Типизированный JavaScript
- **Tailwind CSS 3** - Utility-first CSS фреймворк
- **shadcn/ui** - Готовые компоненты на основе Radix UI
- **Zustand** - Легковесное управление состоянием
- **React Hook Form** - Управление формами
- **Zod** - Валидация схем
- **React Router v6** - Клиентская маршрутизация
- **react-i18next** - Интернационализация и локализация

### Backend Integration
- **Supabase** - База данных, API, real-time
- **Clerk** - Аутентификация и управление пользователями
- **REST API** - Основной способ коммуникации
- **WebSocket** - Real-time обновления через Supabase
- **Server-Sent Events** - Уведомления

### UI/UX библиотеки
- **shadcn/ui** - Основная библиотека компонентов
- **Radix UI** - Примитивы для доступности
- **Lucide React** - Современные иконки
- **Framer Motion** - Продвинутые анимации
- **React Spring** - Физические анимации
- **@tanstack/react-virtual** - Виртуализация списков
- **React Intersection Observer** - Ленивая загрузка

### Современные библиотеки
- **@hookform/resolvers** - Интеграция Zod с React Hook Form
- **@radix-ui/react-*** - Компоненты Radix UI
- **class-variance-authority** - Управление вариантами стилей
- **clsx** - Условные CSS классы
- **tailwind-merge** - Объединение Tailwind классов
- **date-fns** - Современная работа с датами
- **sonner** - Современные уведомления
- **zustand** - Управление состоянием
- **@tanstack/react-table** - Мощные таблицы
- **vaul** - Современные модальные окна

### Performance & Optimization
- **Redis** - In-Memory кэширование для быстрого доступа
- **Cloudinary** - Оптимизация изображений и CDN
- **@tanstack/react-virtual** - Виртуализация больших списков
- **react-window** - Эффективная виртуализация
- **@tanstack/react-query** - Кэширование и синхронизация данных
- **workbox** - Service Worker для офлайн функциональности
- **web-vitals** - Мониторинг Core Web Vitals

### Algorithms & Data Structures
- **Tree Algorithms** - Иерархические структуры для категорий
- **Graph Algorithms** - Связи товаров и акций
- **Search Algorithms** - Полнотекстовый поиск и фильтрация
- **Recommendation Engine** - Коллаборативная и контентная фильтрация
- **Caching Strategies** - Многоуровневое кэширование
- **Performance Monitoring** - Real-time метрики производительности

## Feature-Sliced Design (FSD) архитектура

### Принципы FSD
1. **Слои** - четкое разделение по уровням абстракции
2. **Слайсы** - группировка по бизнес-логике
3. **Сегменты** - разделение внутри слайса по назначению
4. **Публичный API** - контролируемые импорты между слоями

### Структура проекта (FSD)
```
src/
├── app/                 # Инициализация приложения
│   ├── providers/       # Провайдеры (Clerk, Supabase, etc.)
│   ├── router/          # Конфигурация роутера
│   └── styles/          # Глобальные стили
├── pages/               # Страницы приложения
│   ├── home/           # Главная страница
│   ├── products/       # Страница товаров
│   ├── cart/           # Корзина
│   ├── orders/         # Заказы
│   └── profile/        # Профиль
├── widgets/            # Крупные UI блоки
│   ├── header/         # Шапка сайта
│   ├── footer/         # Подвал
│   ├── product-grid/   # Сетка товаров
│   ├── cart-sidebar/   # Боковая панель корзины
│   └── search-bar/     # Поисковая строка
├── features/           # Бизнес-функции
│   ├── auth/           # Аутентификация
│   ├── product-card/   # Карточка товара
│   ├── add-to-cart/    # Добавление в корзину
│   ├── checkout/       # Оформление заказа
│   ├── search/         # Поиск товаров
│   ├── filters/        # Фильтры
│   └── reviews/        # Отзывы
├── entities/           # Бизнес-сущности
│   ├── product/        # Товар
│   ├── user/           # Пользователь
│   ├── order/          # Заказ
│   ├── cart/           # Корзина
│   └── category/       # Категория
├── shared/             # Переиспользуемые ресурсы
│   ├── ui/             # UI компоненты (shadcn/ui)
│   ├── lib/            # Утилиты
│   ├── api/            # API клиенты
│   ├── config/         # Конфигурация
│   ├── constants/      # Константы
│   └── types/          # Общие типы
└── public/             # Статические файлы
```

### Слои архитектуры
```
┌─────────────────────────────────────┐
│              App Layer              │
│    (Providers, Router, Styles)      │
├─────────────────────────────────────┤
│             Pages Layer             │
│        (Route Components)           │
├─────────────────────────────────────┤
│            Widgets Layer            │
│      (Complex UI Components)        │
├─────────────────────────────────────┤
│           Features Layer            │
│        (Business Features)          │
├─────────────────────────────────────┤
│            Entities Layer           │
│        (Business Entities)          │
├─────────────────────────────────────┤
│            Shared Layer             │
│    (Reusable Resources)             │
└─────────────────────────────────────┘
```

## Управление состоянием

### Zustand
**Основные stores**:
- `useAuthStore` - Аутентификация пользователя
- `useCatalogStore` - Каталог товаров и кэширование
- `useCartStore` - Корзина покупок
- `useOrdersStore` - Заказы пользователя
- `useUserStore` - Профиль пользователя
- `useSearchStore` - Поиск и фильтры
- `usePaymentStore` - Платежи

**Zustand возможности**:
- Кэширование данных каталога
- Синхронизация с сервером
- Оптимистичные обновления
- Фоновое обновление данных
- Управление серверным состоянием
- Persist middleware для сохранения состояния

### Локальное хранение
- **localStorage** - Токены, настройки
- **sessionStorage** - Временные данные
- **IndexedDB** - Кэш товаров, история поиска
- **Zustand persist** - Сохранение состояния

## Навигация

### React Router v6
**Структура маршрутов**:
```
/ (HomePage)
├── /products (ProductsPage)
│   └── /products/:id (ProductDetailPage)
├── /categories (CategoriesPage)
│   └── /categories/:slug (CategoryPage)
├── /search (SearchPage)
├── /cart (CartPage)
├── /checkout (CheckoutPage)
├── /orders (OrdersPage)
│   └── /orders/:id (OrderDetailPage)
├── /profile (ProfilePage)
├── /sign-in (SignInPage)
├── /sign-up (SignUpPage)
└── /merchant (MerchantDashboard)
    ├── /merchant/products
    ├── /merchant/orders
    └── /merchant/analytics
```

### Защищенные маршруты
- **Public routes**: `/`, `/products`, `/categories`, `/search`
- **Protected routes**: `/cart`, `/orders`, `/profile`, `/merchant/*`
- **Auth routes**: `/sign-in`, `/sign-up`

### URL структура
- **Товары**: `/products/electronics/smartphone-iphone-15`
- **Категории**: `/categories/electronics`
- **Поиск**: `/search?q=iphone&category=electronics`
- **Заказы**: `/orders/ORD-123456`

## API Integration

### Supabase Client
```typescript
// shared/api/supabase.ts
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Типизированный клиент
export type Database = {
  public: {
    Tables: {
      products: {
        Row: Product;
        Insert: Omit<Product, 'id' | 'created_at'>;
        Update: Partial<Product>;
      };
      orders: {
        Row: Order;
        Insert: Omit<Order, 'id' | 'created_at'>;
        Update: Partial<Order>;
      };
    };
  };
};
```

### Real-time подписки
```typescript
// shared/api/realtime.ts
import { supabase } from './supabase';

export const subscribeToOrderUpdates = (orderId: string, callback: (order: Order) => void) => {
  return supabase
    .channel(`order-${orderId}`)
    .on('postgres_changes', {
      event: 'UPDATE',
      schema: 'public',
      table: 'orders',
      filter: `id=eq.${orderId}`
    }, (payload) => {
      callback(payload.new as Order);
    })
    .subscribe();
};

export const subscribeToCartUpdates = (userId: string, callback: (cart: CartItem[]) => void) => {
  return supabase
    .channel(`cart-${userId}`)
    .on('postgres_changes', {
      event: '*',
      schema: 'public',
      table: 'cart_items',
      filter: `user_id=eq.${userId}`
    }, () => {
      // Обновить корзину
      fetchCartItems(userId).then(callback);
    })
    .subscribe();
};
```

### Zustand stores с Supabase
```typescript
// entities/product/store/useProductStore.ts
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { supabase } from '@/shared/api/supabase';

interface ProductStore {
  products: Product[];
  loading: boolean;
  error: string | null;
  fetchProducts: (filters?: ProductFilters) => Promise<void>;
  addProduct: (product: Product) => void;
  updateProduct: (id: string, updates: Partial<Product>) => void;
  clearError: () => void;
}

export const useProductStore = create<ProductStore>()(
  persist(
    (set, get) => ({
      products: [],
      loading: false,
      error: null,

      fetchProducts: async (filters) => {
        set({ loading: true, error: null });
        
        try {
          let query = supabase.from('products').select('*');
          
          if (filters?.category) {
            query = query.eq('category_id', filters.category);
          }
          
          if (filters?.search) {
            query = query.ilike('title', `%${filters.search}%`);
          }
          
          const { data, error } = await query;
          
          if (error) throw error;
          
          set({ products: data || [], loading: false });
        } catch (error) {
          set({ error: error.message, loading: false });
        }
      },

      addProduct: (product) => {
        set((state) => ({ products: [...state.products, product] }));
      },

      updateProduct: (id, updates) => {
        set((state) => ({
          products: state.products.map((p) =>
            p.id === id ? { ...p, ...updates } : p
          ),
        }));
      },

      clearError: () => set({ error: null }),
    }),
    {
      name: 'product-store',
      partialize: (state) => ({ products: state.products }),
    }
  )
);

// entities/cart/store/useCartStore.ts
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { supabase } from '@/shared/api/supabase';

interface CartStore {
  items: CartItem[];
  loading: boolean;
  addToCart: (item: CartItem) => Promise<void>;
  removeFromCart: (productId: string) => Promise<void>;
  updateQuantity: (productId: string, quantity: number) => Promise<void>;
  clearCart: () => Promise<void>;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      loading: false,

      addToCart: async (item) => {
        set({ loading: true });
        
        try {
          const { error } = await supabase
            .from('cart_items')
            .insert(item);
          
          if (error) throw error;
          
          set((state) => ({
            items: [...state.items, item],
            loading: false,
          }));
        } catch (error) {
          set({ loading: false });
          throw error;
        }
      },

      removeFromCart: async (productId) => {
        set({ loading: true });
        
        try {
          const { error } = await supabase
            .from('cart_items')
            .delete()
            .eq('product_id', productId);
          
          if (error) throw error;
          
          set((state) => ({
            items: state.items.filter((item) => item.product_id !== productId),
            loading: false,
          }));
        } catch (error) {
          set({ loading: false });
          throw error;
        }
      },

      updateQuantity: async (productId, quantity) => {
        set({ loading: true });
        
        try {
          const { error } = await supabase
            .from('cart_items')
            .update({ quantity })
            .eq('product_id', productId);
          
          if (error) throw error;
          
          set((state) => ({
            items: state.items.map((item) =>
              item.product_id === productId ? { ...item, quantity } : item
            ),
            loading: false,
          }));
        } catch (error) {
          set({ loading: false });
          throw error;
        }
      },

      clearCart: async () => {
        set({ loading: true });
        
        try {
          const { error } = await supabase
            .from('cart_items')
            .delete()
            .neq('id', '00000000-0000-0000-0000-000000000000');
          
          if (error) throw error;
          
          set({ items: [], loading: false });
        } catch (error) {
          set({ loading: false });
          throw error;
        }
      },
    }),
    {
      name: 'cart-store',
    }
  )
);
```

## Безопасность

### Аутентификация (Clerk)
- **Multi-factor authentication** - 2FA, биометрия
- **Social logins** - Google, Apple, VK, Telegram
- **User management** - Управление пользователями
- **Session management** - Управление сессиями
- **Organization management** - Управление организациями (для продавцов)

### Защита данных
- **Row Level Security (RLS)** - Безопасность на уровне строк в Supabase
- **HTTPS only** - Только защищенные соединения
- **Environment variables** - Безопасное хранение ключей
- **CSP headers** - Content Security Policy

### API Security
- **Supabase RLS** - Автоматическая защита данных
- **Clerk JWT** - Безопасные токены
- **Rate limiting** - Ограничение запросов
- **CORS** - Настройка Cross-Origin запросов

## Производительность

### Оптимизация изображений
- **Cloudinary** - Автоматическая оптимизация и трансформация
- **Lazy loading** - Ленивая загрузка с Intersection Observer
- **WebP/AVIF** - Современные форматы изображений
- **Responsive images** - Адаптивные изображения

### Оптимизация списков
- **@tanstack/react-virtual** - Виртуализация больших списков
- **Pagination** - Пагинация с Zustand
- **Infinite scroll** - Бесконечная прокрутка
- **React.memo** - Мемоизация компонентов

### Кэширование
- **Zustand persist** - Кэширование состояния в localStorage
- **Vite** - Быстрая сборка и HMR
- **Service Worker** - Кэширование статических ресурсов
- **Supabase** - Встроенное кэширование
- **Browser Cache** - Кэширование API ответов

## Тестирование

### Unit Testing
- **Vitest** - Быстрый тестовый фреймворк (совместим с Vite)
- **React Testing Library** - Тестирование компонентов
- **MSW** - Мокирование API запросов

### Integration Testing
- **Playwright** - E2E тестирование
- **Cypress** - Альтернатива для E2E
- **API testing** - Тестирование Supabase API
- **Zustand testing** - Тестирование stores

### Performance Testing
- **Lighthouse** - Аудит производительности
- **Web Vitals** - Метрики производительности
- **React DevTools Profiler** - Профилирование компонентов

## Мониторинг и аналитика

### Error Monitoring
- **Sentry** - Мониторинг ошибок
- **Vercel Analytics** - Встроенная аналитика
- **Console logging** - Логирование в консоль

### Analytics
- **Vercel Analytics** - Аналитика использования
- **Google Analytics 4** - Детальная аналитика
- **Custom events** - Кастомные события
- **User journey** - Путь пользователя

### Performance Monitoring
- **Web Vitals** - Core Web Vitals
- **Lighthouse CI** - Автоматический аудит
- **Real User Monitoring** - Мониторинг реальных пользователей

## Деплой и CI/CD

### Build Process
- **Vite** - Быстрая сборка
- **TypeScript** - Проверка типов
- **ESLint/Prettier** - Проверка качества кода
- **Vercel** - Автоматический деплой

### CI/CD Pipeline
- **GitHub Actions** - Автоматизация
- **Automated testing** - Vitest + Playwright
- **Code quality checks** - ESLint, Prettier, TypeScript
- **Automated deployment** - Vercel Preview + Production
- **Zustand store testing** - Тестирование состояния

### Environment Management
- **Development** - Локальная разработка
- **Preview** - Vercel Preview для PR
- **Staging** - Тестирование
- **Production** - Продакшн на Vercel

## Масштабирование

### Архитектурные решения
- **Microservices** - Микросервисная архитектура
- **CDN** - Content Delivery Network
- **Load balancing** - Балансировка нагрузки
- **Caching layers** - Слои кэширования

### Оптимизация
- **Code splitting** - Разделение кода
- **Bundle optimization** - Оптимизация бандла
- **Tree shaking** - Удаление неиспользуемого кода
- **Lazy loading** - Ленивая загрузка модулей

## 🧠 Алгоритмы и структуры данных

### **Иерархические алгоритмы**
- **CategoryTreeAlgorithm** - Построение дерева категорий товаров
- **SpecificationTreeAlgorithm** - Иерархия характеристик товаров
- **NavigationTreeAlgorithm** - Навигационная структура сайта

### **Графовые алгоритмы**
- **PromotionGraphAlgorithm** - Связи товаров и акций
- **StoreGraphAlgorithm** - Связи товаров и магазинов
- **RecommendationGraphAlgorithm** - Рекомендательная система

### **Алгоритмы поиска и фильтрации**
- **DynamicFiltersAlgorithm** - Динамические фильтры товаров
- **SearchAlgorithm** - Полнотекстовый поиск
- **RecommendationEngine** - Система рекомендаций

### **Алгоритмы кэширования**
- **MultiLevelCache** - Многоуровневое кэширование
- **CacheInvalidation** - Инвалидация кэша
- **CacheOptimization** - Оптимизация кэша

## ⚡ Оптимизация производительности

### **Core Web Vitals**
- **LCP < 2.5s** - Largest Contentful Paint
- **FID < 100ms** - First Input Delay
- **CLS < 0.1** - Cumulative Layout Shift
- **TTFB < 600ms** - Time to First Byte

### **Кэширование**
- **Redis Cache** - In-Memory кэширование
- **Browser Cache** - localStorage/sessionStorage
- **CDN Cache** - Cloudflare для статических ресурсов
- **API Cache** - Кэширование API ответов

### **Оптимизация изображений**
- **Cloudinary** - Автоматическая оптимизация
- **WebP/AVIF** - Современные форматы
- **Lazy Loading** - Ленивая загрузка изображений
- **Responsive Images** - Адаптивные изображения

### **Виртуализация**
- **React Virtual** - Виртуализация списков
- **React Window** - Эффективная виртуализация
- **Infinite Scroll** - Бесконечная прокрутка
- **Pagination** - Пагинация данных

## 📊 Мониторинг и аналитика

### **Performance Monitoring**
- **Web Vitals** - Core Web Vitals
- **Performance Observer** - Real-time метрики
- **API Monitoring** - Мониторинг API
- **Database Monitoring** - Мониторинг БД

### **Analytics**
- **Vercel Analytics** - Веб-аналитика
- **Google Analytics 4** - Пользовательская аналитика
- **Sentry** - Мониторинг ошибок
- **Custom Metrics** - Пользовательские метрики

## 🔄 Масштабируемость системы

### **Горизонтальное масштабирование**
- **Microservices** - Микросервисная архитектура
- **Load Balancing** - Балансировка нагрузки
- **CDN** - Распределение контента
- **Database Sharding** - Шардирование БД

### **Вертикальное масштабирование**
- **Query Optimization** - Оптимизация запросов
- **Index Optimization** - Оптимизация индексов
- **Connection Pooling** - Пул соединений
- **Memory Optimization** - Оптимизация памяти

### **Архитектурная масштабируемость**
- **Feature-Sliced Design** - Модульная архитектура
- **Dependency Injection** - Слабая связанность
- **Event-Driven Architecture** - Событийная архитектура
- **API Versioning** - Версионирование API

## Следующие шаги
1. **Реализация MVP** - Базовая функциональность
2. **Тестирование** - Комплексное тестирование
3. **Оптимизация** - Улучшение производительности
4. **Масштабирование** - Подготовка к росту
5. **Новые функции** - Расширение функциональности
6. **Алгоритмы** - Внедрение алгоритмов связей данных
7. **Мониторинг** - Настройка мониторинга производительности
