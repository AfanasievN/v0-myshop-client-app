# Система оптимизации производительности MyShop

## 🚀 Обзор системы

Этот документ описывает комплексную систему оптимизации производительности для веб-приложения MyShop, обеспечивающую максимальную скорость загрузки и отклика для пользователей.

---

## ⚡ Критические метрики производительности

### **Core Web Vitals**
- **LCP (Largest Contentful Paint)**: < 2.5s
- **FID (First Input Delay)**: < 100ms
- **CLS (Cumulative Layout Shift)**: < 0.1
- **TTFB (Time to First Byte)**: < 600ms
- **FCP (First Contentful Paint)**: < 1.8s

### **Дополнительные метрики**
- **API Response Time**: < 200ms
- **Database Query Time**: < 50ms
- **Cache Hit Rate**: > 90%
- **Image Load Time**: < 1s
- **Bundle Size**: < 500KB (gzipped)

---

## 🗄️ Система кэширования

### **1. Многоуровневое кэширование**

#### **L1 Cache - In-Memory (Redis)**
```typescript
// shared/cache/redis-cache.ts
import Redis from 'ioredis'

export class RedisCache {
  private redis: Redis
  
  constructor() {
    this.redis = new Redis({
      host: process.env.REDIS_HOST,
      port: parseInt(process.env.REDIS_PORT || '6379'),
      password: process.env.REDIS_PASSWORD,
      retryDelayOnFailover: 100,
      maxRetriesPerRequest: 3,
      lazyConnect: true
    })
  }

  // Кэширование товаров
  async cacheProducts(products: Product[], ttl: number = 300): Promise<void> {
    const key = 'products:all'
    await this.redis.setex(key, ttl, JSON.stringify(products))
  }

  // Кэширование категорий
  async cacheCategories(categories: Category[], ttl: number = 3600): Promise<void> {
    const key = 'categories:tree'
    await this.redis.setex(key, ttl, JSON.stringify(categories))
  }

  // Кэширование пользовательских данных
  async cacheUserData(userId: string, data: any, ttl: number = 1800): Promise<void> {
    const key = `user:${userId}:data`
    await this.redis.setex(key, ttl, JSON.stringify(data))
  }

  // Кэширование результатов поиска
  async cacheSearchResults(query: string, results: Product[], ttl: number = 600): Promise<void> {
    const key = `search:${Buffer.from(query).toString('base64')}`
    await this.redis.setex(key, ttl, JSON.stringify(results))
  }

  // Получение из кэша
  async getFromCache<T>(key: string): Promise<T | null> {
    const data = await this.redis.get(key)
    return data ? JSON.parse(data) : null
  }

  // Инвалидация кэша
  async invalidateCache(pattern: string): Promise<void> {
    const keys = await this.redis.keys(pattern)
    if (keys.length > 0) {
      await this.redis.del(...keys)
    }
  }
}
```

#### **L2 Cache - Browser Cache**
```typescript
// shared/cache/browser-cache.ts
export class BrowserCache {
  // Кэширование в localStorage
  static setLocal(key: string, data: any, ttl: number = 3600000): void {
    const item = {
      data,
      timestamp: Date.now(),
      ttl
    }
    localStorage.setItem(key, JSON.stringify(item))
  }

  // Получение из localStorage
  static getLocal<T>(key: string): T | null {
    const item = localStorage.getItem(key)
    if (!item) return null

    const parsed = JSON.parse(item)
    if (Date.now() - parsed.timestamp > parsed.ttl) {
      localStorage.removeItem(key)
      return null
    }

    return parsed.data
  }

  // Кэширование в sessionStorage
  static setSession(key: string, data: any): void {
    sessionStorage.setItem(key, JSON.stringify(data))
  }

  // Получение из sessionStorage
  static getSession<T>(key: string): T | null {
    const item = sessionStorage.getItem(key)
    return item ? JSON.parse(item) : null
  }

  // Кэширование в IndexedDB
  static async setIndexedDB(key: string, data: any): Promise<void> {
    const db = await this.openDB()
    const transaction = db.transaction(['cache'], 'readwrite')
    const store = transaction.objectStore('cache')
    await store.put({ key, data, timestamp: Date.now() })
  }

  // Получение из IndexedDB
  static async getIndexedDB<T>(key: string): Promise<T | null> {
    const db = await this.openDB()
    const transaction = db.transaction(['cache'], 'readonly')
    const store = transaction.objectStore('cache')
    const result = await store.get(key)
    return result ? result.data : null
  }
}
```

### **2. Умное кэширование данных**

#### **Кэширование товаров**
```typescript
// entities/product/services/product-cache.ts
export class ProductCacheService {
  private cache: RedisCache
  private cacheKeys = {
    products: 'products:',
    categories: 'categories:',
    search: 'search:',
    filters: 'filters:'
  }

  // Кэширование товаров с индексами
  async cacheProductsWithIndexes(products: Product[]): Promise<void> {
    // Основной кэш товаров
    await this.cache.set('products:all', products, 300)
    
    // Индексы для быстрого поиска
    const categoryIndex = this.buildCategoryIndex(products)
    const brandIndex = this.buildBrandIndex(products)
    const priceIndex = this.buildPriceIndex(products)
    
    await Promise.all([
      this.cache.set('products:by_category', categoryIndex, 300),
      this.cache.set('products:by_brand', brandIndex, 300),
      this.cache.set('products:by_price', priceIndex, 300)
    ])
  }

  // Получение товаров по категории
  async getProductsByCategory(categoryId: string): Promise<Product[]> {
    const cacheKey = `products:category:${categoryId}`
    let products = await this.cache.getFromCache<Product[]>(cacheKey)
    
    if (!products) {
      products = await this.fetchProductsFromDB(categoryId)
      await this.cache.set(cacheKey, products, 300)
    }
    
    return products
  }

  // Получение товаров по бренду
  async getProductsByBrand(brand: string): Promise<Product[]> {
    const cacheKey = `products:brand:${brand}`
    let products = await this.cache.getFromCache<Product[]>(cacheKey)
    
    if (!products) {
      products = await this.fetchProductsByBrandFromDB(brand)
      await this.cache.set(cacheKey, products, 300)
    }
    
    return products
  }

  // Инвалидация кэша при обновлении товара
  async invalidateProductCache(productId: string): Promise<void> {
    const patterns = [
      'products:*',
      `products:product:${productId}`,
      'search:*',
      'filters:*'
    ]
    
    await Promise.all(
      patterns.map(pattern => this.cache.invalidateCache(pattern))
    )
  }
}
```

---

## 🗃️ Оптимизация базы данных

### **1. Индексы для производительности**

#### **Критические индексы**
```sql
-- Индексы для товаров
CREATE INDEX CONCURRENTLY idx_products_category_price ON products (category_id, price) WHERE in_stock = true;
CREATE INDEX CONCURRENTLY idx_products_brand_rating ON products (brand, rating) WHERE rating > 0;
CREATE INDEX CONCURRENTLY idx_products_created_at ON products (created_at DESC);
CREATE INDEX CONCURRENTLY idx_products_search ON products USING gin(to_tsvector('english', name || ' ' || description));

-- Индексы для поиска
CREATE INDEX CONCURRENTLY idx_products_name_trgm ON products USING gin (name gin_trgm_ops);
CREATE INDEX CONCURRENTLY idx_products_brand_trgm ON products USING gin (brand gin_trgm_ops);

-- Индексы для фильтрации
CREATE INDEX CONCURRENTLY idx_products_price_range ON products (price) WHERE price BETWEEN 0 AND 100000;
CREATE INDEX CONCURRENTLY idx_products_in_stock ON products (in_stock) WHERE in_stock = true;
CREATE INDEX CONCURRENTLY idx_products_discount ON products (discount) WHERE discount > 0;

-- Индексы для характеристик
CREATE INDEX CONCURRENTLY idx_product_specifications_product ON product_specifications (product_id);
CREATE INDEX CONCURRENTLY idx_product_specifications_type ON product_specifications (specification_type_id);
CREATE INDEX CONCURRENTLY idx_product_specifications_value ON product_specifications (value_text);

-- Индексы для заказов
CREATE INDEX CONCURRENTLY idx_orders_user_status ON orders (user_id, status);
CREATE INDEX CONCURRENTLY idx_orders_created_at ON orders (created_at DESC);
CREATE INDEX CONCURRENTLY idx_order_items_order ON order_items (order_id);

-- Индексы для корзины
CREATE INDEX CONCURRENTLY idx_cart_items_user ON cart_items (user_id);
CREATE INDEX CONCURRENTLY idx_cart_items_product ON cart_items (product_id);
```

#### **Партиционирование таблиц**
```sql
-- Партиционирование по дате для заказов
CREATE TABLE orders_2024 PARTITION OF orders
FOR VALUES FROM ('2024-01-01') TO ('2025-01-01');

CREATE TABLE orders_2025 PARTITION OF orders
FOR VALUES FROM ('2025-01-01') TO ('2026-01-01');

-- Партиционирование по категориям для товаров
CREATE TABLE products_electronics PARTITION OF products
FOR VALUES IN ('electronics');

CREATE TABLE products_clothing PARTITION OF products
FOR VALUES IN ('clothing');
```

### **2. Оптимизация запросов**

#### **Query Builder с оптимизацией**
```typescript
// shared/database/query-builder.ts
export class OptimizedQueryBuilder {
  // Оптимизированный запрос товаров
  async getProductsOptimized(filters: ProductFilters): Promise<Product[]> {
    const query = supabase
      .from('products')
      .select(`
        id,
        name,
        price,
        image,
        rating,
        in_stock,
        brand,
        category:categories(name, slug),
        seller:stores(name, rating)
      `)
      .eq('in_stock', true)
      .order('created_at', { ascending: false })
      .limit(20)

    // Применение фильтров с индексами
    if (filters.category) {
      query.eq('category_id', filters.category)
    }
    
    if (filters.brand) {
      query.eq('brand', filters.brand)
    }
    
    if (filters.priceRange) {
      query
        .gte('price', filters.priceRange[0])
        .lte('price', filters.priceRange[1])
    }
    
    if (filters.search) {
      query.textSearch('name', filters.search)
    }

    const { data, error } = await query
    if (error) throw error
    
    return data || []
  }

  // Оптимизированный поиск
  async searchProductsOptimized(query: string): Promise<Product[]> {
    // Использование полнотекстового поиска
    const { data, error } = await supabase
      .from('products')
      .select(`
        id,
        name,
        price,
        image,
        rating,
        brand,
        category:categories(name)
      `)
      .textSearch('name', query)
      .eq('in_stock', true)
      .order('rating', { ascending: false })
      .limit(10)

    if (error) throw error
    return data || []
  }

  // Пакетная загрузка товаров
  async getProductsBatch(productIds: string[]): Promise<Product[]> {
    const { data, error } = await supabase
      .from('products')
      .select(`
        id,
        name,
        price,
        image,
        rating,
        brand,
        category:categories(name)
      `)
      .in('id', productIds)
      .eq('in_stock', true)

    if (error) throw error
    return data || []
  }
}
```

---

## 🚀 Ленивая загрузка и виртуализация

### **1. Виртуализация списков**

#### **Виртуализация товаров**
```typescript
// features/product-list/ui/VirtualizedProductList.tsx
import { FixedSizeList as List } from 'react-window'
import { useVirtualizer } from '@tanstack/react-virtual'

export function VirtualizedProductList({ products }: { products: Product[] }) {
  const parentRef = useRef<HTMLDivElement>(null)
  
  const virtualizer = useVirtualizer({
    count: products.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 300, // Высота карточки товара
    overscan: 5 // Количество элементов для предзагрузки
  })

  return (
    <div
      ref={parentRef}
      className="h-96 overflow-auto"
      style={{ contain: 'strict' }}
    >
      <div
        style={{
          height: `${virtualizer.getTotalSize()}px`,
          width: '100%',
          position: 'relative'
        }}
      >
        {virtualizer.getVirtualItems().map((virtualItem) => (
          <div
            key={virtualItem.key}
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: `${virtualItem.size}px`,
              transform: `translateY(${virtualItem.start}px)`
            }}
          >
            <ProductCard product={products[virtualItem.index]} />
          </div>
        ))}
      </div>
    </div>
  )
}
```

#### **Ленивая загрузка изображений**
```typescript
// shared/ui/LazyImage.tsx
import { useState, useRef, useEffect } from 'react'
import { useIntersectionObserver } from '@/shared/hooks/useIntersectionObserver'

interface LazyImageProps {
  src: string
  alt: string
  placeholder?: string
  className?: string
}

export function LazyImage({ src, alt, placeholder, className }: LazyImageProps) {
  const [isLoaded, setIsLoaded] = useState(false)
  const [isInView, setIsInView] = useState(false)
  const imgRef = useRef<HTMLImageElement>(null)
  
  useIntersectionObserver(imgRef, (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        setIsInView(true)
      }
    })
  })

  useEffect(() => {
    if (isInView && !isLoaded) {
      const img = new Image()
      img.onload = () => setIsLoaded(true)
      img.src = src
    }
  }, [isInView, src, isLoaded])

  return (
    <div ref={imgRef} className={className}>
      {isLoaded ? (
        <img src={src} alt={alt} className="w-full h-full object-cover" />
      ) : (
        <div className="w-full h-full bg-muted animate-pulse flex items-center justify-center">
          {placeholder || 'Загрузка...'}
        </div>
      )}
    </div>
  )
}
```

### **2. Code Splitting и Lazy Loading**

#### **Динамическая загрузка компонентов**
```typescript
// shared/utils/lazy-imports.ts
import { lazy } from 'react'

// Ленивая загрузка страниц
export const HomePage = lazy(() => import('@/pages/home/HomePage'))
export const ProductPage = lazy(() => import('@/pages/product/ProductPage'))
export const CartPage = lazy(() => import('@/pages/cart/CartPage'))
export const OrdersPage = lazy(() => import('@/pages/orders/OrdersPage'))

// Ленивая загрузка виджетов
export const ProductGrid = lazy(() => import('@/widgets/product-grid/ProductGrid'))
export const CartSidebar = lazy(() => import('@/widgets/cart-sidebar/CartSidebar'))
export const ProductFilters = lazy(() => import('@/widgets/product-filters/ProductFilters'))

// Ленивая загрузка модальных окон
export const AuthModal = lazy(() => import('@/widgets/auth-modal/AuthModal'))
export const ProductModal = lazy(() => import('@/widgets/product-modal/ProductModal'))
```

#### **Route-based Code Splitting**
```typescript
// app/router/AppRouter.tsx
import { Suspense, lazy } from 'react'
import { Routes, Route } from 'react-router-dom'
import { LoadingSpinner } from '@/shared/ui/loading-spinner'

const HomePage = lazy(() => import('@/pages/home/HomePage'))
const ProductPage = lazy(() => import('@/pages/product/ProductPage'))
const CartPage = lazy(() => import('@/pages/cart/CartPage'))

export function AppRouter() {
  return (
    <Suspense fallback={<LoadingSpinner />}>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/product/:id" element={<ProductPage />} />
        <Route path="/cart" element={<CartPage />} />
      </Routes>
    </Suspense>
  )
}
```

---

## 🖼️ Оптимизация изображений

### **1. CDN и оптимизация изображений**

#### **Cloudinary интеграция**
```typescript
// shared/lib/cloudinary.ts
import { Cloudinary } from '@cloudinary/url-gen'

const cld = new Cloudinary({
  cloud: {
    cloudName: process.env.VITE_CLOUDINARY_CLOUD_NAME
  }
})

export class ImageOptimizer {
  // Оптимизация изображений товаров
  static getOptimizedProductImage(
    publicId: string,
    width: number,
    height: number,
    quality: 'auto' | number = 'auto'
  ): string {
    return cld.image(publicId)
      .resize(`w_${width},h_${height},c_fill`)
      .quality(quality)
      .format('auto')
      .delivery('q_auto,f_auto')
      .toURL()
  }

  // Адаптивные изображения
  static getResponsiveImage(publicId: string, sizes: number[]): string {
    const srcSet = sizes.map(size => 
      `${this.getOptimizedProductImage(publicId, size, size)} ${size}w`
    ).join(', ')
    
    return srcSet
  }

  // Ленивая загрузка с placeholder
  static getLazyImage(publicId: string, width: number, height: number): {
    src: string
    placeholder: string
    srcSet: string
  } {
    return {
      src: this.getOptimizedProductImage(publicId, width, height),
      placeholder: this.getOptimizedProductImage(publicId, 50, 50, 10),
      srcSet: this.getResponsiveImage(publicId, [300, 600, 900, 1200])
    }
  }
}
```

#### **WebP и современные форматы**
```typescript
// shared/utils/image-utils.ts
export class ImageUtils {
  // Проверка поддержки WebP
  static supportsWebP(): boolean {
    const canvas = document.createElement('canvas')
    canvas.width = 1
    canvas.height = 1
    return canvas.toDataURL('image/webp').indexOf('data:image/webp') === 0
  }

  // Получение оптимального формата
  static getOptimalFormat(): 'webp' | 'avif' | 'jpeg' {
    if (this.supportsAVIF()) return 'avif'
    if (this.supportsWebP()) return 'webp'
    return 'jpeg'
  }

  // Проверка поддержки AVIF
  static supportsAVIF(): boolean {
    const canvas = document.createElement('canvas')
    canvas.width = 1
    canvas.height = 1
    return canvas.toDataURL('image/avif').indexOf('data:image/avif') === 0
  }
}
```

---

## 📊 Мониторинг производительности

### **1. Real-time мониторинг**

#### **Performance Observer**
```typescript
// shared/monitoring/performance-monitor.ts
export class PerformanceMonitor {
  private observer: PerformanceObserver | null = null
  
  constructor() {
    this.initPerformanceObserver()
  }

  private initPerformanceObserver(): void {
    if (typeof window === 'undefined') return

    this.observer = new PerformanceObserver((list) => {
      list.getEntries().forEach((entry) => {
        this.handlePerformanceEntry(entry)
      })
    })

    // Наблюдение за Core Web Vitals
    this.observer.observe({ entryTypes: ['largest-contentful-paint', 'first-input', 'layout-shift'] })
  }

  private handlePerformanceEntry(entry: PerformanceEntry): void {
    switch (entry.entryType) {
      case 'largest-contentful-paint':
        this.trackLCP(entry as PerformanceEntry)
        break
      case 'first-input':
        this.trackFID(entry as PerformanceEntry)
        break
      case 'layout-shift':
        this.trackCLS(entry as PerformanceEntry)
        break
    }
  }

  // Отслеживание LCP
  private trackLCP(entry: PerformanceEntry): void {
    const lcp = entry.startTime
    if (lcp > 2500) {
      this.reportPerformanceIssue('LCP', lcp, 'Poor LCP performance')
    }
  }

  // Отслеживание FID
  private trackFID(entry: PerformanceEntry): void {
    const fid = entry.processingStart - entry.startTime
    if (fid > 100) {
      this.reportPerformanceIssue('FID', fid, 'Poor FID performance')
    }
  }

  // Отслеживание CLS
  private trackCLS(entry: PerformanceEntry): void {
    const cls = (entry as any).value
    if (cls > 0.1) {
      this.reportPerformanceIssue('CLS', cls, 'Poor CLS performance')
    }
  }

  // Отправка метрик
  private reportPerformanceIssue(metric: string, value: number, message: string): void {
    // Отправка в аналитику
    if (typeof gtag !== 'undefined') {
      gtag('event', 'performance_issue', {
        metric,
        value,
        message
      })
    }
  }
}
```

#### **API Performance Monitoring**
```typescript
// shared/monitoring/api-monitor.ts
export class APIMonitor {
  // Обертка для API вызовов
  static async monitorAPICall<T>(
    apiCall: () => Promise<T>,
    endpoint: string
  ): Promise<T> {
    const startTime = performance.now()
    
    try {
      const result = await apiCall()
      const endTime = performance.now()
      const duration = endTime - startTime
      
      // Логирование успешных запросов
      this.logAPISuccess(endpoint, duration)
      
      return result
    } catch (error) {
      const endTime = performance.now()
      const duration = endTime - startTime
      
      // Логирование ошибок
      this.logAPIError(endpoint, duration, error)
      
      throw error
    }
  }

  private static logAPISuccess(endpoint: string, duration: number): void {
    if (duration > 1000) {
      console.warn(`Slow API call: ${endpoint} took ${duration}ms`)
    }
  }

  private static logAPIError(endpoint: string, duration: number, error: any): void {
    console.error(`API Error: ${endpoint} failed after ${duration}ms`, error)
  }
}
```

---

## 🎯 Оптимизация бандла

### **1. Tree Shaking и Dead Code Elimination**

#### **Оптимизация импортов**
```typescript
// ❌ Плохо - импорт всего модуля
import * as lodash from 'lodash'

// ✅ Хорошо - импорт только нужных функций
import { debounce, throttle } from 'lodash'

// ❌ Плохо - импорт всего компонента
import { Button } from '@radix-ui/react-button'

// ✅ Хорошо - импорт только нужного
import { Button } from '@/shared/ui/button'
```

#### **Оптимизация библиотек**
```typescript
// shared/lib/optimized-imports.ts
// Оптимизированные импорты для lodash
export { debounce, throttle } from 'lodash-es'

// Оптимизированные импорты для date-fns
export { format, parseISO, addDays } from 'date-fns'

// Оптимизированные импорты для Lucide React
export { 
  Search, 
  ShoppingCart, 
  Heart, 
  User 
} from 'lucide-react'
```

### **2. Bundle Analysis**

#### **Webpack Bundle Analyzer**
```typescript
// vite.config.ts
import { defineConfig } from 'vite'
import { visualizer } from 'rollup-plugin-visualizer'

export default defineConfig({
  plugins: [
    visualizer({
      filename: 'dist/stats.html',
      open: true,
      gzipSize: true,
      brotliSize: true
    })
  ],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'],
          ui: ['@radix-ui/react-dialog', '@radix-ui/react-dropdown-menu'],
          utils: ['lodash-es', 'date-fns']
        }
      }
    }
  }
})
```

---

## 📈 Статистика оптимизации

### **Метрики производительности**: 8
- **Core Web Vitals** - LCP, FID, CLS
- **API Performance** - Response Time, Error Rate
- **Cache Performance** - Hit Rate, Miss Rate
- **Image Performance** - Load Time, Format Optimization
- **Bundle Performance** - Size, Load Time
- **Database Performance** - Query Time, Connection Pool
- **CDN Performance** - Cache Hit Rate, Edge Performance
- **User Experience** - Page Load, Interaction Time

### **Технологии оптимизации**: 12
- **Redis** - In-Memory кэширование
- **Cloudinary** - Оптимизация изображений
- **CDN** - Распределение контента
- **Code Splitting** - Разделение кода
- **Lazy Loading** - Ленивая загрузка
- **Virtualization** - Виртуализация списков
- **Tree Shaking** - Удаление неиспользуемого кода
- **Bundle Optimization** - Оптимизация бандла
- **Database Indexing** - Индексы БД
- **Query Optimization** - Оптимизация запросов
- **Performance Monitoring** - Мониторинг производительности
- **Caching Strategies** - Стратегии кэширования

### **Ожидаемые улучшения**:
- **Скорость загрузки**: 3-5x быстрее
- **Время отклика**: 2-3x быстрее
- **Использование памяти**: 40% меньше
- **Размер бандла**: 60% меньше
- **Cache Hit Rate**: 90%+

---

## 🔗 Связанные документы

### **Архитектурные документы**
- [01_App_Architecture.md](01_App_Architecture.md) - Общая архитектура
- [31_Technical_API_Specification.md](31_Technical_API_Specification.md) - Техническая спецификация API
- [34_System_Scalability_Architecture.md](34_System_Scalability_Architecture.md) - Архитектура масштабируемости

### **Оптимизация**
- [04_Modern_Tech_Stack.md](04_Modern_Tech_Stack.md) - Технологический стек
- [28_Design_Tokens_Reference.md](28_Design_Tokens_Reference.md) - Дизайн-токены

---

*Последнее обновление: Декабрь 2024*
*Версия системы оптимизации: 1.0*
*Создано для обеспечения максимальной производительности MyShop*
