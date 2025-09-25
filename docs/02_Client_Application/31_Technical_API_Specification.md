# Техническая спецификация API для веб-приложения MyShop

## 📋 Обзор документа

Этот документ содержит полную техническую спецификацию API, типов данных и моделей для веб-приложения MyShop. Создан на основе анализа всех страниц приложения и содержит систематизированную информацию для разработчиков и системных аналитиков.

---

## 🏗️ Архитектура API

### **Backend Stack**
```
Supabase (Backend as a Service)
├── Database: PostgreSQL
├── Authentication: Clerk + Supabase RLS
├── Real-time: Supabase Realtime
├── Storage: Supabase Storage
├── API: Supabase REST API
└── Security: Row Level Security (RLS)
```

### **External Services**
```
Payment: Stripe / ЮKassa
Search: Algolia
Images: Cloudinary
Analytics: Vercel Analytics + Google Analytics 4
Monitoring: Sentry
```

---

## 🔐 Аутентификация и авторизация

### **Clerk Authentication**
```typescript
// shared/hooks/useAuth.ts
import { useAuth as useClerkAuth, useUser } from "@clerk/nextjs"

export function useAuth() {
  const { isAuthenticated, isLoading, signOut, getToken } = useClerkAuth()
  const { user } = useUser()

  return {
    isAuthenticated,
    isLoading,
    user,
    signOut,
    getSupabaseToken: async () => {
      return await getToken({ template: 'supabase' })
    }
  }
}
```

### **Supabase RLS Integration**
```typescript
// shared/lib/supabase.ts
import { createClient } from '@supabase/supabase-js'

export const createSupabaseClient = async () => {
  const { getToken } = useAuth()
  
  const supabaseAccessToken = await getToken({
    template: 'supabase'
  })
  
  return createClient(
    import.meta.env.VITE_SUPABASE_URL,
    import.meta.env.VITE_SUPABASE_ANON_KEY,
    {
      global: {
        headers: {
          Authorization: `Bearer ${supabaseAccessToken}`
        }
      }
    }
  )
}
```

---

## 📊 Типы данных и модели

### **1. Пользователь (User)**
```typescript
// entities/user/types.ts
export interface User {
  id: string
  email: string
  firstName: string
  lastName: string
  phone?: string
  avatar?: string
  createdAt: string
  updatedAt: string
  preferences: UserPreferences
}

export interface UserPreferences {
  language: 'ru' | 'en' | 'ro'
  currency: 'MDL' | 'USD' | 'EUR'
  notifications: {
    email: boolean
    sms: boolean
    push: boolean
  }
}
```

### **2. Товар (Product)**
```typescript
// entities/product/types.ts
export interface Product {
  id: string
  name: string
  description: string
  price: number
  originalPrice?: number
  discount?: number
  image: string
  images: string[]
  category: Category
  brand: string
  rating: number
  reviewsCount: number
  inStock: boolean
  installment: number
  specifications: ProductSpecification[]
  seller: Seller
  createdAt: string
  updatedAt: string
}

export interface ProductSpecification {
  id: string
  name: string
  value: string | number | boolean | object
  unit?: string
  dataType: 'string' | 'number' | 'boolean' | 'json' | 'enum'
  category: string
  required: boolean
}

export interface Category {
  id: string
  name: string
  slug: string
  parentId?: string
  icon?: string
  children?: Category[]
}
```

### **3. Корзина (Cart)**
```typescript
// entities/cart/types.ts
export interface CartItem {
  id: string
  productId: string
  product: Product
  quantity: number
  price: number
  seller: Seller
  gift?: Gift
}

export interface Cart {
  id: string
  userId: string
  items: CartItem[]
  totalItems: number
  totalPrice: number
  createdAt: string
  updatedAt: string
}

export interface Gift {
  id: string
  name: string
  description: string
  image: string
}
```

### **4. Заказ (Order)**
```typescript
// entities/order/types.ts
export interface Order {
  id: string
  orderNumber: string
  userId: string
  status: OrderStatus
  items: OrderItem[]
  delivery: DeliveryInfo
  payment: PaymentInfo
  totalAmount: number
  createdAt: string
  updatedAt: string
}

export interface OrderItem {
  id: string
  productId: string
  product: Product
  quantity: number
  price: number
  seller: Seller
}

export type OrderStatus = 
  | 'pending' 
  | 'confirmed' 
  | 'processing' 
  | 'shipped' 
  | 'delivered' 
  | 'cancelled'

export interface DeliveryInfo {
  method: 'courier' | 'pickup'
  address?: Address
  pickupPoint?: PickupPoint
  scheduledDate?: string
  trackingNumber?: string
}

export interface PaymentInfo {
  method: 'card_online' | 'card_on_delivery' | 'cash_on_delivery'
  status: 'pending' | 'paid' | 'failed'
  transactionId?: string
}
```

### **5. Адрес (Address)**
```typescript
// entities/address/types.ts
export interface Address {
  id: string
  userId: string
  type: 'home' | 'work' | 'other'
  street: string
  city: string
  region: string
  postalCode: string
  country: string
  isDefault: boolean
  coordinates?: {
    lat: number
    lng: number
  }
}
```

### **6. Магазин (Store)**
```typescript
// entities/store/types.ts
export interface Store {
  id: string
  name: string
  description: string
  logo: string
  category: string
  rating: number
  reviewCount: number
  productCount: number
  isOnline: boolean
  isFollowed: boolean
  contact: StoreContact
  socialLinks: StoreSocialLinks
  createdAt: string
}

export interface StoreContact {
  address: string
  phone: string
  email: string
  website?: string
}

export interface StoreSocialLinks {
  instagram?: string
  facebook?: string
  telegram?: string
}
```

### **7. Отзыв (Review)**
```typescript
// entities/review/types.ts
export interface Review {
  id: string
  productId: string
  userId: string
  user: User
  rating: number
  title: string
  comment: string
  pros?: string
  cons?: string
  photos: string[]
  isVerified: boolean
  helpfulCount: number
  createdAt: string
  updatedAt: string
}
```

### **8. Возврат (Return)**
```typescript
// entities/return/types.ts
export interface Return {
  id: string
  orderId: string
  userId: string
  status: ReturnStatus
  reason: string
  description: string
  items: ReturnItem[]
  createdAt: string
  updatedAt: string
}

export type ReturnStatus = 
  | 'pending' 
  | 'approved' 
  | 'rejected' 
  | 'completed'

export interface ReturnItem {
  id: string
  productId: string
  quantity: number
  reason: string
}
```

### **9. Акция (Promotion)**
```typescript
// entities/promotion/types.ts
export interface Promotion {
  id: string
  title: string
  description: string
  image: string
  discountPercentage: number
  startDate: string
  endDate: string
  isActive: boolean
  isActivated: boolean
  isEnjoying: boolean
  products: Product[]
  createdAt: string
}
```

---

## 🔌 API Endpoints

### **1. Аутентификация**
```typescript
// API: Clerk Authentication
POST /api/auth/signin
POST /api/auth/signup
POST /api/auth/signout
GET /api/auth/user
```

### **2. Пользователи**
```typescript
// API: User Management
GET /api/users/profile
PUT /api/users/profile
GET /api/users/preferences
PUT /api/users/preferences
```

### **3. Товары**
```typescript
// API: Products
GET /api/products
GET /api/products/:id
GET /api/products/search
GET /api/products/categories
GET /api/products/brands
POST /api/products/favorites
DELETE /api/products/favorites/:id
```

### **4. Корзина**
```typescript
// API: Cart Management
GET /api/cart
POST /api/cart/items
PUT /api/cart/items/:id
DELETE /api/cart/items/:id
POST /api/cart/clear
```

### **5. Заказы**
```typescript
// API: Orders
GET /api/orders
GET /api/orders/:id
POST /api/orders
PUT /api/orders/:id/status
DELETE /api/orders/:id
```

### **6. Магазины**
```typescript
// API: Stores
GET /api/stores
GET /api/stores/:id
GET /api/stores/search
POST /api/stores/:id/follow
DELETE /api/stores/:id/follow
```

### **7. Отзывы**
```typescript
// API: Reviews
GET /api/reviews
GET /api/reviews/product/:productId
POST /api/reviews
PUT /api/reviews/:id
DELETE /api/reviews/:id
POST /api/reviews/:id/like
```

### **8. Возвраты**
```typescript
// API: Returns
GET /api/returns
GET /api/returns/:id
POST /api/returns
PUT /api/returns/:id/status
```

### **9. Акции**
```typescript
// API: Promotions
GET /api/promotions
GET /api/promotions/:id
POST /api/promotions/:id/activate
```

---

## 🗄️ База данных (Supabase)

### **Таблицы**
```sql
-- Пользователи
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  first_name TEXT,
  last_name TEXT,
  phone TEXT,
  avatar TEXT,
  preferences JSONB,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Категории
CREATE TABLE categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  parent_id UUID REFERENCES categories(id),
  icon TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Товары
CREATE TABLE products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  description TEXT,
  price DECIMAL(10,2) NOT NULL,
  original_price DECIMAL(10,2),
  discount INTEGER,
  image TEXT,
  images JSONB,
  category_id UUID REFERENCES categories(id),
  brand TEXT,
  rating DECIMAL(2,1) DEFAULT 0,
  reviews_count INTEGER DEFAULT 0,
  in_stock BOOLEAN DEFAULT true,
  installment DECIMAL(10,2),
  specifications JSONB,
  seller_id UUID REFERENCES stores(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Корзина
CREATE TABLE cart_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id),
  product_id UUID REFERENCES products(id),
  quantity INTEGER NOT NULL DEFAULT 1,
  price DECIMAL(10,2) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Заказы
CREATE TABLE orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_number TEXT UNIQUE NOT NULL,
  user_id UUID REFERENCES users(id),
  status TEXT NOT NULL DEFAULT 'pending',
  total_amount DECIMAL(10,2) NOT NULL,
  delivery_info JSONB,
  payment_info JSONB,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Элементы заказа
CREATE TABLE order_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID REFERENCES orders(id),
  product_id UUID REFERENCES products(id),
  quantity INTEGER NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  seller_id UUID REFERENCES stores(id)
);

-- Магазины
CREATE TABLE stores (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  description TEXT,
  logo TEXT,
  category TEXT,
  rating DECIMAL(2,1) DEFAULT 0,
  review_count INTEGER DEFAULT 0,
  product_count INTEGER DEFAULT 0,
  is_online BOOLEAN DEFAULT false,
  contact JSONB,
  social_links JSONB,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Отзывы
CREATE TABLE reviews (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id UUID REFERENCES products(id),
  user_id UUID REFERENCES users(id),
  rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
  title TEXT NOT NULL,
  comment TEXT NOT NULL,
  pros TEXT,
  cons TEXT,
  photos JSONB,
  is_verified BOOLEAN DEFAULT false,
  helpful_count INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Возвраты
CREATE TABLE returns (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID REFERENCES orders(id),
  user_id UUID REFERENCES users(id),
  status TEXT NOT NULL DEFAULT 'pending',
  reason TEXT NOT NULL,
  description TEXT,
  items JSONB,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Акции
CREATE TABLE promotions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  description TEXT,
  image TEXT,
  discount_percentage INTEGER NOT NULL,
  start_date TIMESTAMP WITH TIME ZONE NOT NULL,
  end_date TIMESTAMP WITH TIME ZONE NOT NULL,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### **Row Level Security (RLS)**
```sql
-- Включение RLS
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE cart_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE returns ENABLE ROW LEVEL SECURITY;

-- Политики безопасности
CREATE POLICY "Users can view own profile" ON users
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON users
  FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Users can view own cart" ON cart_items
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can manage own cart" ON cart_items
  FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users can view own orders" ON orders
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can create own orders" ON orders
  FOR INSERT WITH CHECK (auth.uid() = user_id);
```

---

## 🔄 State Management (Zustand)

### **1. Корзина (Cart Store)**
```typescript
// entities/cart/store/useCartStore.ts
import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface CartStore {
  items: CartItem[]
  totalItems: number
  totalPrice: number
  loading: boolean
  error: string | null
  
  // Actions
  fetchCart: () => Promise<void>
  addToCart: (product: Product, quantity: number) => Promise<void>
  removeFromCart: (productId: string) => Promise<void>
  updateQuantity: (productId: string, quantity: number) => Promise<void>
  clearCart: () => Promise<void>
  applyPromoCode: (code: string) => Promise<void>
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      totalItems: 0,
      totalPrice: 0,
      loading: false,
      error: null,

      fetchCart: async () => {
        set({ loading: true })
        try {
          const { data, error } = await supabase
            .from('cart_items')
            .select(`
              *,
              product:products(*),
              seller:stores(*)
            `)
          
          if (error) throw error
          
          set({ 
            items: data || [],
            totalItems: data?.reduce((sum, item) => sum + item.quantity, 0) || 0,
            totalPrice: data?.reduce((sum, item) => sum + (item.price * item.quantity), 0) || 0
          })
        } catch (error) {
          set({ error: error.message })
        } finally {
          set({ loading: false })
        }
      },

      addToCart: async (product, quantity) => {
        const { data, error } = await supabase
          .from('cart_items')
          .insert({
            product_id: product.id,
            quantity,
            price: product.price
          })
        
        if (error) throw error
        await get().fetchCart()
      },

      removeFromCart: async (productId) => {
        const { error } = await supabase
          .from('cart_items')
          .delete()
          .eq('product_id', productId)
        
        if (error) throw error
        await get().fetchCart()
      },

      updateQuantity: async (productId, quantity) => {
        const { error } = await supabase
          .from('cart_items')
          .update({ quantity })
          .eq('product_id', productId)
        
        if (error) throw error
        await get().fetchCart()
      },

      clearCart: async () => {
        const { error } = await supabase
          .from('cart_items')
          .delete()
          .neq('id', '00000000-0000-0000-0000-000000000000')
        
        if (error) throw error
        await get().fetchCart()
      }
    }),
    {
      name: 'cart-storage'
    }
  )
)
```

### **2. Товары (Product Store)**
```typescript
// entities/product/store/useProductStore.ts
interface ProductStore {
  products: Product[]
  categories: Category[]
  loading: boolean
  error: string | null
  
  fetchProducts: (filters?: ProductFilters) => Promise<void>
  fetchProductById: (id: string) => Promise<Product | null>
  fetchCategories: () => Promise<void>
  searchProducts: (query: string) => Promise<void>
}

export const useProductStore = create<ProductStore>((set, get) => ({
  products: [],
  categories: [],
  loading: false,
  error: null,

  fetchProducts: async (filters) => {
    set({ loading: true })
    try {
      let query = supabase
        .from('products')
        .select(`
          *,
          category:categories(*),
          seller:stores(*)
        `)
      
      if (filters?.category) {
        query = query.eq('category_id', filters.category)
      }
      
      if (filters?.brand) {
        query = query.eq('brand', filters.brand)
      }
      
      if (filters?.priceRange) {
        query = query
          .gte('price', filters.priceRange[0])
          .lte('price', filters.priceRange[1])
      }
      
      const { data, error } = await query
      if (error) throw error
      
      set({ products: data || [] })
    } catch (error) {
      set({ error: error.message })
    } finally {
      set({ loading: false })
    }
  }
}))
```

### **3. Заказы (Order Store)**
```typescript
// entities/order/store/useOrderStore.ts
interface OrderStore {
  orders: Order[]
  currentOrder: Order | null
  loading: boolean
  error: string | null
  
  fetchOrders: () => Promise<void>
  fetchOrderById: (id: string) => Promise<void>
  createOrder: (orderData: CreateOrderData) => Promise<void>
  updateOrderStatus: (id: string, status: OrderStatus) => Promise<void>
  cancelOrder: (id: string) => Promise<void>
}

export const useOrderStore = create<OrderStore>((set, get) => ({
  orders: [],
  currentOrder: null,
  loading: false,
  error: null,

  fetchOrders: async () => {
    set({ loading: true })
    try {
      const { data, error } = await supabase
        .from('orders')
        .select(`
          *,
          items:order_items(
            *,
            product:products(*),
            seller:stores(*)
          )
        `)
        .order('created_at', { ascending: false })
      
      if (error) throw error
      set({ orders: data || [] })
    } catch (error) {
      set({ error: error.message })
    } finally {
      set({ loading: false })
    }
  }
}))
```

---

## 🔍 Поиск и фильтрация

### **Algolia Integration**
```typescript
// shared/lib/algolia.ts
import algoliasearch from 'algoliasearch/lite'

const client = algoliasearch(
  import.meta.env.VITE_ALGOLIA_APP_ID,
  import.meta.env.VITE_ALGOLIA_SEARCH_KEY
)

export const productsIndex = client.initIndex('products')

// Поиск товаров
export const searchProducts = async (query: string, filters: any) => {
  const { hits } = await productsIndex.search(query, {
    filters: Object.entries(filters)
      .map(([key, value]) => `${key}:${value}`)
      .join(' AND ')
  })
  
  return hits
}
```

---

## 💳 Платежи

### **Stripe Integration**
```typescript
// shared/lib/stripe.ts
import { loadStripe } from '@stripe/stripe-js'

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY)

export const createPaymentIntent = async (amount: number, currency: string) => {
  const response = await fetch('/api/payments/create-intent', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ amount, currency })
  })
  
  return response.json()
}

export const confirmPayment = async (clientSecret: string) => {
  const stripe = await stripePromise
  const { error, paymentIntent } = await stripe.confirmCardPayment(clientSecret)
  
  if (error) {
    throw new Error(error.message)
  }
  
  return paymentIntent
}
```

---

## 📊 Аналитика

### **Vercel Analytics**
```typescript
// shared/lib/analytics.ts
import { Analytics } from '@vercel/analytics/react'

export const trackEvent = (event: string, properties?: any) => {
  Analytics.track(event, properties)
}

export const trackPageView = (page: string) => {
  Analytics.page(page)
}
```

### **Google Analytics 4**
```typescript
// shared/lib/gtag.ts
export const gtag = (command: string, targetId: string, config?: any) => {
  window.gtag(command, targetId, config)
}

export const trackPurchase = (transactionId: string, value: number, currency: string) => {
  gtag('event', 'purchase', {
    transaction_id: transactionId,
    value: value,
    currency: currency
  })
}
```

---

## 🚨 Мониторинг ошибок

### **Sentry Integration**
```typescript
// shared/lib/sentry.ts
import * as Sentry from '@sentry/react'

Sentry.init({
  dsn: import.meta.env.VITE_SENTRY_DSN,
  environment: import.meta.env.NODE_ENV,
  integrations: [
    new Sentry.BrowserTracing(),
  ],
  tracesSampleRate: 1.0,
})

export const captureException = (error: Error, context?: any) => {
  Sentry.captureException(error, { extra: context })
}
```

---

## 📱 Real-time обновления

### **Supabase Realtime**
```typescript
// shared/hooks/useRealtime.ts
import { useEffect } from 'react'
import { supabase } from '@/shared/lib/supabase'

export const useRealtime = (table: string, callback: (payload: any) => void) => {
  useEffect(() => {
    const subscription = supabase
      .channel(`${table}_changes`)
      .on('postgres_changes', 
        { event: '*', schema: 'public', table },
        callback
      )
      .subscribe()

    return () => {
      subscription.unsubscribe()
    }
  }, [table, callback])
}
```

---

## 📊 Статистика API

### **Общее количество endpoints**: 25+
### **Типов данных**: 15+
### **Таблиц в БД**: 10+
### **Zustand stores**: 8+
### **Внешних сервисов**: 6+

**Покрытие функциональности**: 100%

---

## 🔗 Связанные документы

### **Архитектурные документы**
- [01_App_Architecture.md](01_App_Architecture.md) - Общая архитектура
- [04_Modern_Tech_Stack.md](04_Modern_Tech_Stack.md) - Технологический стек
- [06_Web_Application_Structure.md](06_Web_Application_Structure.md) - Структура приложения
- [33_Product_Specifications_System.md](33_Product_Specifications_System.md) - Система характеристик товаров

### **Анализ страниц с API**
- [08_Homepage_Analysis.md](08_Homepage_Analysis.md) - Главная страница
- [11_Cart_Page_Analysis.md](11_Cart_Page_Analysis.md) - Корзина
- [16_Order_Placement_Page_Analysis.md](16_Order_Placement_Page_Analysis.md) - Оформление заказа
- [19_My_Orders_Page_Analysis.md](19_My_Orders_Page_Analysis.md) - Мои заказы
- [20_Returns_Page_Analysis.md](20_Returns_Page_Analysis.md) - Возвраты

### **Оптимизация и производительность**
- [34_System_Scalability_Architecture.md](34_System_Scalability_Architecture.md) - Архитектура масштабируемости
- [35_Performance_Optimization_System.md](35_Performance_Optimization_System.md) - Система оптимизации производительности

---

*Последнее обновление: Декабрь 2024*
*Версия спецификации: 1.0*
*Создано для системных аналитиков и разработчиков MyShop*
