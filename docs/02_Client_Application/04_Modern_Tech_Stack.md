# Современный технический стек с BaaS решениями

## Обзор
Документ описывает обновленный технический стек маркетплейса с использованием готовых BaaS (Backend as a Service) решений для ускорения разработки MVP.

## Frontend

### Web Application (Mobile-First)
- **Vite** - Быстрый сборщик и dev-сервер
- **React 18** - UI библиотека с Concurrent Features
- **TypeScript 5** - Типизированный JavaScript
- **Tailwind CSS 3** - Utility-first CSS фреймворк
- **shadcn/ui** - Готовые компоненты на основе Radix UI
- **Zustand** - Легковесное управление состоянием
- **React Hook Form** - Управление формами
- **Zod** - Валидация схем
- **React Router v6** - Клиентская маршрутизация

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
- **lighthouse** - Аудит производительности

### Algorithms & Data Structures
- **Tree Algorithms** - Иерархические структуры для категорий
- **Graph Algorithms** - Связи товаров и акций
- **Search Algorithms** - Полнотекстовый поиск и фильтрация
- **Recommendation Engine** - Коллаборативная и контентная фильтрация
- **Caching Strategies** - Многоуровневое кэширование
- **Performance Monitoring** - Real-time метрики производительности

## Backend as a Service (BaaS)

### 1. Supabase - Основная платформа
**Что включает**:
- **PostgreSQL** - Основная база данных
- **Real-time subscriptions** - WebSocket подключения
- **Row Level Security (RLS)** - Безопасность на уровне строк
- **Edge Functions** - Serverless функции
- **Storage** - Файловое хранилище
- **Auth** - Аутентификация (опционально, можно заменить на Clerk)

**Преимущества**:
- Полнофункциональная база данных
- Real-time обновления из коробки
- Встроенная безопасность
- Автоматические API
- Хорошая документация

### 2. Clerk - Аутентификация и пользователи
**Что включает**:
- **Multi-factor authentication** - 2FA, биометрия
- **Social logins** - Google, Apple, VK, Telegram
- **User management** - Управление пользователями
- **Organization management** - Управление организациями (для продавцов)
- **Session management** - Управление сессиями
- **Webhooks** - Интеграции

**Преимущества**:
- Готовые UI компоненты
- Отличная безопасность
- Простая интеграция
- Хорошая поддержка React Native

### 3. Универсальная платежная система (Молдова)
**Поддерживаемые провайдеры**:
- **Stripe** - Международные платежи, split payments
- **Moldova Agroindbank** - Банковские карты MDL
- **Moldindconbank** - Банковские карты MDL
- **Victoriabank** - Банковские карты MDL
- **PayPal** - Международные платежи
- **Apple Pay / Google Pay** - Мобильные платежи
- **Moldova Card** - Национальная платежная система
- **Криптовалюты** - Bitcoin, Ethereum, USDT

**Преимущества для молдавского рынка**:
- Поддержка MDL валюты
- Интеграция с молдавскими банками
- Соответствие местному законодательству
- Локальные способы оплаты
- Оптимизация комиссий для MDL

### 4. Vercel - Деплой и хостинг
**Что включает**:
- **Edge Functions** - Serverless функции
- **CDN** - Content Delivery Network
- **Analytics** - Аналитика
- **Preview deployments** - Превью деплои
- **Git integration** - Интеграция с Git

## Дополнительные сервисы

### 5. Cloudinary - Медиа файлы
**Что включает**:
- **Image optimization** - Оптимизация изображений
- **Video processing** - Обработка видео
- **CDN** - Быстрая доставка контента
- **Transformations** - Автоматические трансформации
- **AI features** - ИИ функции для медиа

### 6. SendGrid - Email уведомления
**Что включает**:
- **Transactional emails** - Транзакционные письма
- **Email templates** - Шаблоны писем
- **Analytics** - Аналитика писем
- **Webhooks** - Уведомления о доставке

### 7. Twilio - SMS и коммуникации
**Что включает**:
- **SMS messaging** - SMS сообщения
- **WhatsApp Business** - WhatsApp интеграция
- **Voice calls** - Голосовые звонки
- **Verify API** - Верификация номеров

### 8. Algolia - Поиск
**Что включает**:
- **Search API** - Поиск по товарам
- **Autocomplete** - Автодополнение
- **Faceted search** - Фасетный поиск
- **Analytics** - Аналитика поиска

### 9. Firebase - Push уведомления
**Что включает**:
- **Cloud Messaging** - Push уведомления
- **Analytics** - Аналитика приложения
- **Crashlytics** - Отчеты о крашах
- **Remote Config** - Удаленная конфигурация

## Архитектура с BaaS

### Схема интеграции
```
┌─────────────────────────────────────────────────────────┐
│                    Vite + React App                    │
│                 (Mobile-First Design)                  │
├─────────────────────────────────────────────────────────┤
│  Clerk Auth  │  Supabase  │  Payment  │  Cloudinary   │
│  (Users)     │  (Data)    │  Gateway  │  (Media)      │
├─────────────────────────────────────────────────────────┤
│  SendGrid    │  Twilio    │  Algolia  │  Vercel       │
│  (Email)     │  (SMS)     │  (Search) │  (Analytics)  │
├─────────────────────────────────────────────────────────┤
│  Stripe │ ЮKassa │ Сбербанк │ PayPal │ Apple/Google Pay │
│  (Payment Providers)                                    │
├─────────────────────────────────────────────────────────┤
│                    Vercel (Hosting)                    │
└─────────────────────────────────────────────────────────┘
```

### Supabase схема данных
```sql
-- Пользователи (синхронизируется с Clerk)
CREATE TABLE profiles (
  id UUID REFERENCES auth.users(id) PRIMARY KEY,
  email TEXT,
  full_name TEXT,
  avatar_url TEXT,
  phone TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Продавцы
CREATE TABLE merchants (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id),
  legal_name TEXT NOT NULL,
  inn TEXT,
  kyc_status TEXT DEFAULT 'pending',
  payout_scheme TEXT DEFAULT 'agency',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Магазины
CREATE TABLE stores (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  merchant_id UUID REFERENCES merchants(id),
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  description TEXT,
  logo_url TEXT,
  status TEXT DEFAULT 'active',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Категории
CREATE TABLE categories (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  parent_id UUID REFERENCES categories(id),
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  image_url TEXT,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Товары
CREATE TABLE products (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  store_id UUID REFERENCES stores(id),
  category_id UUID REFERENCES categories(id),
  title TEXT NOT NULL,
  description TEXT,
  brand TEXT,
  barcode TEXT,
  status TEXT DEFAULT 'draft',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- SKU
CREATE TABLE skus (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  product_id UUID REFERENCES products(id),
  sku_code TEXT UNIQUE NOT NULL,
  variant_attributes JSONB,
  weight_g INTEGER,
  dimensions JSONB,
  price_cents INTEGER NOT NULL,
  stock_quantity INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Корзина
CREATE TABLE cart_items (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id),
  sku_id UUID REFERENCES skus(id),
  quantity INTEGER NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, sku_id)
);

-- Заказы
CREATE TABLE orders (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id),
  total_cents INTEGER NOT NULL,
  currency TEXT DEFAULT 'RUB',
  status TEXT DEFAULT 'pending',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Элементы заказа
CREATE TABLE order_items (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  order_id UUID REFERENCES orders(id),
  sku_id UUID REFERENCES skus(id),
  quantity INTEGER NOT NULL,
  price_cents INTEGER NOT NULL,
  merchant_id UUID REFERENCES merchants(id)
);

-- RLS политики
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE cart_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

-- Политики безопасности
CREATE POLICY "Users can view own profile" ON profiles
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON profiles
  FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Users can view own cart" ON cart_items
  FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users can view own orders" ON orders
  FOR ALL USING (auth.uid() = user_id);
```

## Интеграция с Clerk

### Настройка Clerk
```typescript
// main.tsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import { ClerkProvider } from '@clerk/clerk-react';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import './index.css';

const publishableKey = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;

if (!publishableKey) {
  throw new Error('Missing Clerk Publishable Key');
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ClerkProvider publishableKey={publishableKey}>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </ClerkProvider>
  </React.StrictMode>
);
```

### Защищенные маршруты
```typescript
// components/ProtectedRoute.tsx
import { useAuth } from '@clerk/clerk-react';
import { Navigate } from 'react-router-dom';

interface ProtectedRouteProps {
  children: React.ReactNode;
}

export function ProtectedRoute({ children }: ProtectedRouteProps) {
  const { isSignedIn, isLoaded } = useAuth();

  if (!isLoaded) {
    return <div>Loading...</div>;
  }

  if (!isSignedIn) {
    return <Navigate to="/sign-in" replace />;
  }

  return <>{children}</>;
}
```

### Router конфигурация
```typescript
// router/index.tsx
import { createBrowserRouter } from 'react-router-dom';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { HomePage } from '@/pages/HomePage';
import { ProductsPage } from '@/pages/ProductsPage';
import { CartPage } from '@/pages/CartPage';
import { OrdersPage } from '@/pages/OrdersPage';
import { ProfilePage } from '@/pages/ProfilePage';
import { SignInPage } from '@/pages/SignInPage';
import { SignUpPage } from '@/pages/SignUpPage';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <HomePage />,
  },
  {
    path: '/products',
    element: <ProductsPage />,
  },
  {
    path: '/products/:id',
    element: <ProductDetailPage />,
  },
  {
    path: '/sign-in',
    element: <SignInPage />,
  },
  {
    path: '/sign-up',
    element: <SignUpPage />,
  },
  {
    path: '/cart',
    element: (
      <ProtectedRoute>
        <CartPage />
      </ProtectedRoute>
    ),
  },
  {
    path: '/orders',
    element: (
      <ProtectedRoute>
        <OrdersPage />
      </ProtectedRoute>
    ),
  },
  {
    path: '/profile',
    element: (
      <ProtectedRoute>
        <ProfilePage />
      </ProtectedRoute>
    ),
  },
]);
```

### Синхронизация с Supabase
```typescript
// lib/supabase.ts
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
```

### Интеграция Clerk с Supabase
```typescript
// lib/clerk-supabase.ts
import { useAuth } from '@clerk/clerk-react';
import { createClient } from '@supabase/supabase-js';

export const useSupabaseClient = () => {
  const { getToken } = useAuth();
  
  const getSupabaseClient = async () => {
    const token = await getToken({ template: 'supabase' });
    
    const supabase = createClient(
      import.meta.env.VITE_SUPABASE_URL,
      import.meta.env.VITE_SUPABASE_ANON_KEY,
      {
        global: {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      }
    );
    
    return supabase;
  };
  
  return { getSupabaseClient };
};
```

### Vite конфигурация
```typescript
// vite.config.ts
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    port: 3000,
    host: true,
  },
  build: {
    outDir: 'dist',
    sourcemap: true,
  },
});
```

### Environment переменные (Молдова)
```bash
# .env.local
VITE_CLERK_PUBLISHABLE_KEY=pk_test_...
VITE_SUPABASE_URL=https://...
VITE_SUPABASE_ANON_KEY=eyJ...

# Платежные системы
VITE_STRIPE_PUBLISHABLE_KEY=pk_test_...
VITE_MOLDOVA_AGROINDBANK_API_URL=https://api.maib.md
VITE_MOLDOVA_AGROINDBANK_MERCHANT_ID=your_merchant_id
VITE_MOLDOVA_AGROINDBANK_API_KEY=your_api_key

VITE_MOLDINDCONBANK_API_URL=https://api.micb.md
VITE_MOLDINDCONBANK_MERCHANT_ID=your_merchant_id
VITE_MOLDINDCONBANK_API_KEY=your_api_key

VITE_VICTORIABANK_API_URL=https://api.victoriabank.md
VITE_VICTORIABANK_MERCHANT_ID=your_merchant_id
VITE_VICTORIABANK_API_KEY=your_api_key

VITE_MOLDOVA_CARD_API_URL=https://api.moldovacard.md
VITE_MOLDOVA_CARD_MERCHANT_ID=your_merchant_id
VITE_MOLDOVA_CARD_API_KEY=your_api_key

# Другие сервисы
VITE_CLOUDINARY_CLOUD_NAME=...
VITE_ALGOLIA_APP_ID=...
VITE_ALGOLIA_SEARCH_KEY=...

# Локализация
VITE_DEFAULT_CURRENCY=MDL
VITE_DEFAULT_COUNTRY=MD
VITE_DEFAULT_LOCALE=ro-MD
```

## Универсальная платежная система

### Архитектура платежной системы
```typescript
// types/payment.ts
export interface PaymentProvider {
  id: string;
  name: string;
  type: 'card' | 'wallet' | 'bank' | 'crypto';
  region: string[];
  fees: {
    percentage: number;
    fixed: number;
  };
  features: string[];
  isAvailable: (country: string, currency: string) => boolean;
}

export interface PaymentMethod {
  id: string;
  provider: PaymentProvider;
  type: 'card' | 'wallet' | 'bank_transfer' | 'crypto';
  name: string;
  icon: string;
  isEnabled: boolean;
}

export interface PaymentRequest {
  orderId: string;
  amount: number;
  currency: string;
  country: string;
  customerId: string;
  splitPayments: {
    merchantId: string;
    amount: number;
  }[];
}

export interface PaymentResponse {
  success: boolean;
  transactionId?: string;
  provider: string;
  method: string;
  error?: string;
}
```

### Провайдеры платежей
```typescript
// lib/payment-providers.ts
import { PaymentProvider } from '../types/payment';

export const paymentProviders: PaymentProvider[] = [
  {
    id: 'stripe',
    name: 'Stripe',
    type: 'card',
    region: ['MD', 'US', 'EU', 'GB', 'CA', 'AU'],
    fees: { percentage: 2.9, fixed: 30 },
    features: ['split_payments', 'subscriptions', 'international'],
    isAvailable: (country, currency) => 
      ['MD', 'US', 'EU', 'GB', 'CA', 'AU'].includes(country)
  },
  {
    id: 'moldova_agroindbank',
    name: 'Moldova Agroindbank',
    type: 'bank',
    region: ['MD'],
    fees: { percentage: 1.8, fixed: 0 },
    features: ['mdl_cards', 'local_banking'],
    isAvailable: (country, currency) => country === 'MD' && currency === 'MDL'
  },
  {
    id: 'moldindconbank',
    name: 'Moldindconbank',
    type: 'bank',
    region: ['MD'],
    fees: { percentage: 1.9, fixed: 0 },
    features: ['mdl_cards', 'local_banking', 'qr_payments'],
    isAvailable: (country, currency) => country === 'MD' && currency === 'MDL'
  },
  {
    id: 'victoriabank',
    name: 'Victoriabank',
    type: 'bank',
    region: ['MD'],
    fees: { percentage: 1.7, fixed: 0 },
    features: ['mdl_cards', 'local_banking', 'mobile_pay'],
    isAvailable: (country, currency) => country === 'MD' && currency === 'MDL'
  },
  {
    id: 'moldova_card',
    name: 'Moldova Card',
    type: 'card',
    region: ['MD'],
    fees: { percentage: 1.5, fixed: 0 },
    features: ['national_system', 'mdl_cards'],
    isAvailable: (country, currency) => country === 'MD' && currency === 'MDL'
  },
  {
    id: 'paypal',
    name: 'PayPal',
    type: 'wallet',
    region: ['MD', 'US', 'EU', 'GB', 'CA', 'AU'],
    fees: { percentage: 3.4, fixed: 0 },
    features: ['paypal_wallet', 'paypal_credit'],
    isAvailable: (country, currency) => 
      ['MD', 'US', 'EU', 'GB', 'CA', 'AU'].includes(country)
  },
  {
    id: 'apple_pay',
    name: 'Apple Pay',
    type: 'wallet',
    region: ['MD', 'US', 'EU', 'GB', 'CA', 'AU'],
    fees: { percentage: 0, fixed: 0 },
    features: ['biometric', 'nfc'],
    isAvailable: (country, currency) => true
  },
  {
    id: 'google_pay',
    name: 'Google Pay',
    type: 'wallet',
    region: ['MD', 'US', 'EU', 'GB', 'CA', 'AU'],
    fees: { percentage: 0, fixed: 0 },
    features: ['biometric', 'nfc'],
    isAvailable: (country, currency) => true
  }
];
```

### Универсальный платежный клиент
```typescript
// lib/payment-client.ts
import { PaymentRequest, PaymentResponse, PaymentMethod } from '../types/payment';
import { StripeProvider } from './providers/stripe';
import { YooKassaProvider } from './providers/yookassa';
import { SberbankProvider } from './providers/sberbank';
import { PayPalProvider } from './providers/paypal';
import { ApplePayProvider } from './providers/apple-pay';
import { GooglePayProvider } from './providers/google-pay';

export class PaymentClient {
  private providers: Map<string, any> = new Map();

  constructor() {
    this.providers.set('stripe', new StripeProvider());
    this.providers.set('yookassa', new YooKassaProvider());
    this.providers.set('sberbank', new SberbankProvider());
    this.providers.set('paypal', new PayPalProvider());
    this.providers.set('apple_pay', new ApplePayProvider());
    this.providers.set('google_pay', new GooglePayProvider());
  }

  async getAvailableMethods(country: string, currency: string): Promise<PaymentMethod[]> {
    const methods: PaymentMethod[] = [];
    
    for (const [providerId, provider] of this.providers) {
      if (provider.isAvailable(country, currency)) {
        const providerMethods = await provider.getPaymentMethods();
        methods.push(...providerMethods);
      }
    }
    
    return methods;
  }

  async processPayment(
    request: PaymentRequest,
    method: PaymentMethod
  ): Promise<PaymentResponse> {
    const provider = this.providers.get(method.provider);
    
    if (!provider) {
      throw new Error(`Provider ${method.provider} not found`);
    }

    try {
      const result = await provider.processPayment(request, method);
      return {
        success: true,
        transactionId: result.transactionId,
        provider: method.provider,
        method: method.type
      };
    } catch (error) {
      return {
        success: false,
        provider: method.provider,
        method: method.type,
        error: error.message
      };
    }
  }

  async getPaymentStatus(transactionId: string, provider: string): Promise<any> {
    const paymentProvider = this.providers.get(provider);
    
    if (!paymentProvider) {
      throw new Error(`Provider ${provider} not found`);
    }

    return await paymentProvider.getPaymentStatus(transactionId);
  }
}
```

### Zustand интеграция
```typescript
// stores/paymentStore.ts
import { create } from 'zustand';
import { PaymentClient } from '../lib/payment-client';
import { PaymentMethod, PaymentRequest, PaymentResponse } from '../types/payment';

interface PaymentState {
  availableMethods: PaymentMethod[];
  selectedMethod: PaymentMethod | null;
  isLoading: boolean;
  error: string | null;
  paymentClient: PaymentClient;
  
  // Actions
  loadPaymentMethods: (country: string, currency: string) => Promise<void>;
  selectPaymentMethod: (method: PaymentMethod) => void;
  processPayment: (request: PaymentRequest) => Promise<PaymentResponse>;
  clearError: () => void;
}

export const usePaymentStore = create<PaymentState>((set, get) => ({
  availableMethods: [],
  selectedMethod: null,
  isLoading: false,
  error: null,
  paymentClient: new PaymentClient(),

  loadPaymentMethods: async (country: string, currency: string) => {
    set({ isLoading: true, error: null });
    try {
      const { paymentClient } = get();
      const methods = await paymentClient.getAvailableMethods(country, currency);
      set({ availableMethods: methods, isLoading: false });
    } catch (error) {
      set({ 
        error: error.message, 
        isLoading: false 
      });
    }
  },

  selectPaymentMethod: (method: PaymentMethod) => {
    set({ selectedMethod: method });
  },

  processPayment: async (request: PaymentRequest) => {
    const { selectedMethod, paymentClient } = get();
    
    if (!selectedMethod) {
      throw new Error('No payment method selected');
    }

    set({ isLoading: true, error: null });
    try {
      const result = await paymentClient.processPayment(request, selectedMethod);
      set({ isLoading: false });
      return result;
    } catch (error) {
      set({ 
        error: error.message, 
        isLoading: false 
      });
      return {
        success: false,
        error: error.message
      };
    }
  },

  clearError: () => {
    set({ error: null });
  },
}));
```

### Использование в компонентах
```typescript
// components/PaymentScreen.tsx
import React, { useEffect } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { usePaymentStore } from '../stores/paymentStore';

export const PaymentScreen = () => {
  const {
    availableMethods,
    selectedMethod,
    isLoading,
    error,
    loadPaymentMethods,
    selectPaymentMethod,
    processPayment,
    clearError
  } = usePaymentStore();

  useEffect(() => {
    loadPaymentMethods('MD', 'MDL');
  }, []);

  const handlePayment = async () => {
    const request = {
      orderId: 'order-123',
      amount: 1000,
      currency: 'MDL',
      country: 'MD',
      customerId: 'customer-123',
      splitPayments: []
    };

    const result = await processPayment(request);
    if (result.success) {
      // Обработка успешного платежа
    }
  };

  return (
    <View>
      {availableMethods.map((method) => (
        <TouchableOpacity
          key={method.id}
          onPress={() => selectPaymentMethod(method)}
          style={[
            styles.methodItem,
            selectedMethod?.id === method.id && styles.selectedMethod
          ]}
        >
          <Text>{method.name}</Text>
        </TouchableOpacity>
      ))}
      
      {error && (
        <Text style={styles.error}>{error}</Text>
      )}
      
      <TouchableOpacity
        onPress={handlePayment}
        disabled={!selectedMethod || isLoading}
        style={styles.payButton}
      >
        <Text>{isLoading ? 'Обработка...' : 'Оплатить'}</Text>
      </TouchableOpacity>
    </View>
  );
};
```

### Компонент выбора способа оплаты
```typescript
// components/PaymentMethodSelector.tsx
import React from 'react';
import { View, Text, TouchableOpacity, FlatList } from 'react-native';
import { PaymentMethod } from '../types/payment';

interface PaymentMethodSelectorProps {
  methods: PaymentMethod[];
  selectedMethod?: PaymentMethod;
  onSelect: (method: PaymentMethod) => void;
}

export const PaymentMethodSelector: React.FC<PaymentMethodSelectorProps> = ({
  methods,
  selectedMethod,
  onSelect
}) => {
  const renderMethod = ({ item }: { item: PaymentMethod }) => (
    <TouchableOpacity
      style={[
        styles.methodItem,
        selectedMethod?.id === item.id && styles.selectedMethod
      ]}
      onPress={() => onSelect(item)}
    >
      <View style={styles.methodInfo}>
        <Text style={styles.methodName}>{item.name}</Text>
        <Text style={styles.providerName}>{item.provider.name}</Text>
      </View>
      <View style={styles.methodIcon}>
        {/* Иконка способа оплаты */}
      </View>
    </TouchableOpacity>
  );

  return (
    <FlatList
      data={methods}
      renderItem={renderMethod}
      keyExtractor={(item) => item.id}
      style={styles.container}
    />
  );
};
```

### Интеграция с молдавскими банками
```typescript
// lib/providers/moldova-agroindbank.ts
export class MoldovaAgroindbankProvider {
  private apiUrl: string;
  private merchantId: string;

  constructor() {
    this.apiUrl = import.meta.env.VITE_MOLDOVA_AGROINDBANK_API_URL;
    this.merchantId = import.meta.env.VITE_MOLDOVA_AGROINDBANK_MERCHANT_ID;
  }

  async getPaymentMethods(): Promise<PaymentMethod[]> {
    return [
      {
        id: 'maib_card',
        provider: { id: 'moldova_agroindbank', name: 'Moldova Agroindbank' },
        type: 'card',
        name: 'Карта MAIB',
        icon: 'credit-card',
        isEnabled: true
      },
      {
        id: 'maib_mobile',
        provider: { id: 'moldova_agroindbank', name: 'Moldova Agroindbank' },
        type: 'wallet',
        name: 'MAIB Mobile',
        icon: 'smartphone',
        isEnabled: true
      }
    ];
  }

  async processPayment(request: PaymentRequest, method: PaymentMethod) {
    const paymentData = {
      merchantId: this.merchantId,
      amount: request.amount,
      currency: request.currency,
      orderId: request.orderId,
      customerId: request.customerId,
      paymentMethod: method.type,
      returnUrl: `${window.location.origin}/payment/success`,
      cancelUrl: `${window.location.origin}/payment/cancel`
    };

    const response = await fetch(`${this.apiUrl}/payments/create`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${this.getApiKey()}`
      },
      body: JSON.stringify(paymentData)
    });

    const result = await response.json();
    
    if (!response.ok) {
      throw new Error(result.message || 'Payment failed');
    }

    return { 
      transactionId: result.transactionId,
      redirectUrl: result.redirectUrl 
    };
  }

  private getApiKey(): string {
    return import.meta.env.VITE_MOLDOVA_AGROINDBANK_API_KEY;
  }
}

// lib/providers/moldova-card.ts
export class MoldovaCardProvider {
  private apiUrl: string;
  private merchantId: string;

  constructor() {
    this.apiUrl = import.meta.env.VITE_MOLDOVA_CARD_API_URL;
    this.merchantId = import.meta.env.VITE_MOLDOVA_CARD_MERCHANT_ID;
  }

  async getPaymentMethods(): Promise<PaymentMethod[]> {
    return [
      {
        id: 'moldova_card',
        provider: { id: 'moldova_card', name: 'Moldova Card' },
        type: 'card',
        name: 'Moldova Card',
        icon: 'credit-card',
        isEnabled: true
      }
    ];
  }

  async processPayment(request: PaymentRequest, method: PaymentMethod) {
    // Интеграция с национальной платежной системой Молдовы
    const paymentData = {
      merchantId: this.merchantId,
      amount: request.amount,
      currency: request.currency,
      orderId: request.orderId,
      description: `Order ${request.orderId}`,
      customerEmail: request.customerId
    };

    const response = await fetch(`${this.apiUrl}/payment`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-API-Key': this.getApiKey()
      },
      body: JSON.stringify(paymentData)
    });

    const result = await response.json();
    
    if (!response.ok) {
      throw new Error(result.error || 'Payment failed');
    }

    return { 
      transactionId: result.transactionId,
      paymentUrl: result.paymentUrl 
    };
  }

  private getApiKey(): string {
    return import.meta.env.VITE_MOLDOVA_CARD_API_KEY;
  }
}
```

### Конфигурация провайдеров (Молдова)
```typescript
// lib/payment-config.ts
export const paymentConfig = {
  defaultProvider: 'moldova_card',
  fallbackProviders: ['moldova_agroindbank', 'moldindconbank', 'victoriabank'],
  regionSettings: {
    MD: {
      primary: 'moldova_card',
      fallback: ['moldova_agroindbank', 'moldindconbank', 'victoriabank', 'stripe']
    },
    US: {
      primary: 'stripe',
      fallback: ['paypal', 'apple_pay']
    },
    EU: {
      primary: 'stripe',
      fallback: ['paypal', 'apple_pay']
    }
  },
  currencySettings: {
    MDL: ['moldova_card', 'moldova_agroindbank', 'moldindconbank', 'victoriabank'],
    USD: ['stripe', 'paypal'],
    EUR: ['stripe', 'paypal']
  },
  defaultCurrency: 'MDL',
  supportedCurrencies: ['MDL', 'USD', 'EUR']
};
```

## Современные компоненты с shadcn/ui

### Структура проекта (Feature-Sliced Design)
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

## Feature-Sliced Design (FSD) архитектура

### Принципы FSD
1. **Слои** - четкое разделение по уровням абстракции
2. **Слайсы** - группировка по бизнес-логике
3. **Сегменты** - разделение внутри слайса по назначению
4. **Публичный API** - контролируемые импорты между слоями

### Слои архитектуры

#### 1. App Layer (Инициализация)
```typescript
// app/providers/index.tsx
import { ClerkProvider } from '@clerk/clerk-react';
import { Toaster } from 'sonner';

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <ClerkProvider publishableKey={import.meta.env.VITE_CLERK_PUBLISHABLE_KEY}>
      {children}
      <Toaster />
    </ClerkProvider>
  );
}
```

#### 2. Pages Layer (Страницы)
```typescript
// pages/products/ui/ProductsPage.tsx
import { ProductGrid } from '@/widgets/product-grid';
import { SearchBar } from '@/widgets/search-bar';
import { Filters } from '@/features/filters';

export function ProductsPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <SearchBar />
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <aside className="lg:col-span-1">
          <Filters />
        </aside>
        
        <main className="lg:col-span-3">
          <ProductGrid />
        </main>
      </div>
    </div>
  );
}
```

#### 3. Widgets Layer (Крупные блоки)
```typescript
// widgets/product-grid/ui/ProductGrid.tsx
import { ProductCard } from '@/features/product-card';
import { useProductStore } from '@/entities/product';

export function ProductGrid() {
  const { products, loading } = useProductStore();

  if (loading) {
    return <ProductGridSkeleton />;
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

#### 4. Features Layer (Бизнес-функции)
```typescript
// features/product-card/ui/ProductCard.tsx
import { motion } from 'framer-motion';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Star, ShoppingCart, Heart } from 'lucide-react';
import { useCartStore } from '@/stores/cartStore';
import { useWishlistStore } from '@/stores/wishlistStore';
import { Product } from '@/types/product';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const addToCart = useCartStore((state) => state.addItem);
  const addToWishlist = useWishlistStore((state) => state.addItem);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      whileHover={{ y: -5 }}
    >
      <Card className="group overflow-hidden border-0 shadow-sm hover:shadow-lg transition-all duration-300">
        <div className="relative overflow-hidden">
          <img
            src={product.imageUrl}
            alt={product.title}
            className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <Button
            size="icon"
            variant="secondary"
            className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"
            onClick={() => addToWishlist(product)}
          >
            <Heart className="h-4 w-4" />
          </Button>
          {product.discount && (
            <Badge className="absolute top-2 left-2 bg-red-500">
              -{product.discount}%
            </Badge>
          )}
        </div>
        
        <CardContent className="p-4">
          <h3 className="font-semibold text-sm mb-2 line-clamp-2">
            {product.title}
          </h3>
          
          <div className="flex items-center gap-1 mb-2">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`h-3 w-3 ${
                    i < product.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'
                  }`}
                />
              ))}
            </div>
            <span className="text-xs text-gray-500">({product.reviewsCount})</span>
          </div>
          
          <div className="flex items-center gap-2">
            <span className="font-bold text-lg">
              {product.price.toLocaleString('ro-MD')} MDL
            </span>
            {product.originalPrice && (
              <span className="text-sm text-gray-500 line-through">
                {product.originalPrice.toLocaleString('ro-MD')} MDL
              </span>
            )}
          </div>
        </CardContent>
        
        <CardFooter className="p-4 pt-0">
          <Button
            className="w-full"
            onClick={() => addToCart(product)}
          >
            <ShoppingCart className="h-4 w-4 mr-2" />
            В корзину
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
}
```

### Современная форма с валидацией
```typescript
// components/forms/CheckoutForm.tsx
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';

const checkoutSchema = z.object({
  firstName: z.string().min(2, 'Имя должно содержать минимум 2 символа'),
  lastName: z.string().min(2, 'Фамилия должна содержать минимум 2 символа'),
  email: z.string().email('Неверный формат email'),
  phone: z.string().min(10, 'Неверный формат телефона'),
  address: z.string().min(10, 'Адрес должен содержать минимум 10 символов'),
  city: z.string().min(2, 'Город должен содержать минимум 2 символа'),
  deliveryMethod: z.string().min(1, 'Выберите способ доставки'),
  paymentMethod: z.string().min(1, 'Выберите способ оплаты'),
});

type CheckoutFormData = z.infer<typeof checkoutSchema>;

export function CheckoutForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setValue,
    watch,
  } = useForm<CheckoutFormData>({
    resolver: zodResolver(checkoutSchema),
  });

  const onSubmit = async (data: CheckoutFormData) => {
    try {
      // Обработка заказа
      await processOrder(data);
      toast.success('Заказ успешно оформлен!');
    } catch (error) {
      toast.error('Ошибка при оформлении заказа');
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Оформление заказа</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="firstName">Имя</Label>
              <Input
                id="firstName"
                {...register('firstName')}
                className={errors.firstName ? 'border-red-500' : ''}
              />
              {errors.firstName && (
                <p className="text-sm text-red-500">{errors.firstName.message}</p>
              )}
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="lastName">Фамилия</Label>
              <Input
                id="lastName"
                {...register('lastName')}
                className={errors.lastName ? 'border-red-500' : ''}
              />
              {errors.lastName && (
                <p className="text-sm text-red-500">{errors.lastName.message}</p>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              {...register('email')}
              className={errors.email ? 'border-red-500' : ''}
            />
            {errors.email && (
              <p className="text-sm text-red-500">{errors.email.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="deliveryMethod">Способ доставки</Label>
            <Select onValueChange={(value) => setValue('deliveryMethod', value)}>
              <SelectTrigger>
                <SelectValue placeholder="Выберите способ доставки" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="courier">Курьер</SelectItem>
                <SelectItem value="pickup">Самовывоз</SelectItem>
                <SelectItem value="post">Почта</SelectItem>
              </SelectContent>
            </Select>
            {errors.deliveryMethod && (
              <p className="text-sm text-red-500">{errors.deliveryMethod.message}</p>
            )}
          </div>

          <Button type="submit" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? 'Обработка...' : 'Оформить заказ'}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
```

### Виртуализированный список товаров
```typescript
// components/features/ProductList.tsx
import { useVirtualizer } from '@tanstack/react-virtual';
import { useRef } from 'react';
import { ProductCard } from './ProductCard';
import { Product } from '@/types/product';

interface ProductListProps {
  products: Product[];
}

export function ProductList({ products }: ProductListProps) {
  const parentRef = useRef<HTMLDivElement>(null);

  const virtualizer = useVirtualizer({
    count: products.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 400, // Примерная высота карточки
    overscan: 5,
  });

  return (
    <div
      ref={parentRef}
      className="h-[600px] overflow-auto"
      style={{ contain: 'strict' }}
    >
      <div
        style={{
          height: `${virtualizer.getTotalSize()}px`,
          width: '100%',
          position: 'relative',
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
              transform: `translateY(${virtualItem.start}px)`,
            }}
          >
            <div className="p-2">
              <ProductCard product={products[virtualItem.index]} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
```

## Дополнительные Zustand stores

### Store для аутентификации
```typescript
// stores/authStore.ts
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { User } from '@clerk/clerk-react-native';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  
  // Actions
  setUser: (user: User | null) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      isLoading: false,
      error: null,

      setUser: (user) => set({ 
        user, 
        isAuthenticated: !!user,
        error: null 
      }),

      setLoading: (isLoading) => set({ isLoading }),

      setError: (error) => set({ error }),

      logout: () => set({ 
        user: null, 
        isAuthenticated: false,
        error: null 
      }),
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({ 
        user: state.user,
        isAuthenticated: state.isAuthenticated 
      }),
    }
  )
);
```

### Store для каталога товаров
```typescript
// stores/catalogStore.ts
import { create } from 'zustand';
import { Product, Category, ProductFilters } from '../types/catalog';

interface CatalogState {
  products: Product[];
  categories: Category[];
  currentCategory: Category | null;
  filters: ProductFilters;
  isLoading: boolean;
  error: string | null;
  hasMore: boolean;
  currentPage: number;
  
  // Actions
  setProducts: (products: Product[]) => void;
  addProducts: (products: Product[]) => void;
  setCategories: (categories: Category[]) => void;
  setCurrentCategory: (category: Category | null) => void;
  setFilters: (filters: ProductFilters) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  loadMoreProducts: () => Promise<void>;
  refreshProducts: () => Promise<void>;
}

export const useCatalogStore = create<CatalogState>((set, get) => ({
  products: [],
  categories: [],
  currentCategory: null,
  filters: {},
  isLoading: false,
  error: null,
  hasMore: true,
  currentPage: 1,

  setProducts: (products) => set({ products, currentPage: 1 }),

  addProducts: (newProducts) => set((state) => ({
    products: [...state.products, ...newProducts],
    currentPage: state.currentPage + 1
  })),

  setCategories: (categories) => set({ categories }),

  setCurrentCategory: (category) => set({ 
    currentCategory: category,
    products: [],
    currentPage: 1,
    hasMore: true
  }),

  setFilters: (filters) => set({ 
    filters,
    products: [],
    currentPage: 1,
    hasMore: true
  }),

  setLoading: (isLoading) => set({ isLoading }),

  setError: (error) => set({ error }),

  loadMoreProducts: async () => {
    const { currentPage, hasMore, isLoading, filters, currentCategory } = get();
    
    if (!hasMore || isLoading) return;

    set({ isLoading: true, error: null });
    
    try {
      const response = await fetch('/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          page: currentPage + 1,
          filters,
          categoryId: currentCategory?.id
        })
      });
      
      const data = await response.json();
      
      if (data.products.length === 0) {
        set({ hasMore: false });
      } else {
        get().addProducts(data.products);
      }
    } catch (error) {
      set({ error: error.message });
    } finally {
      set({ isLoading: false });
    }
  },

  refreshProducts: async () => {
    set({ products: [], currentPage: 1, hasMore: true });
    await get().loadMoreProducts();
  },
}));
```

### Store для корзины
```typescript
// stores/cartStore.ts
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { CartItem, Product } from '../types/cart';

interface CartState {
  items: CartItem[];
  total: number;
  itemCount: number;
  
  // Actions
  addItem: (product: Product, quantity?: number) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  calculateTotal: () => void;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      total: 0,
      itemCount: 0,

      addItem: (product, quantity = 1) => {
        const { items } = get();
        const existingItem = items.find(item => item.product.id === product.id);
        
        if (existingItem) {
          get().updateQuantity(product.id, existingItem.quantity + quantity);
        } else {
          const newItem: CartItem = {
            id: `${product.id}-${Date.now()}`,
            product,
            quantity,
            price: product.price
          };
          
          set((state) => ({
            items: [...state.items, newItem]
          }));
        }
        
        get().calculateTotal();
      },

      removeItem: (productId) => {
        set((state) => ({
          items: state.items.filter(item => item.product.id !== productId)
        }));
        get().calculateTotal();
      },

      updateQuantity: (productId, quantity) => {
        if (quantity <= 0) {
          get().removeItem(productId);
          return;
        }

        set((state) => ({
          items: state.items.map(item =>
            item.product.id === productId
              ? { ...item, quantity }
              : item
          )
        }));
        get().calculateTotal();
      },

      clearCart: () => {
        set({ items: [], total: 0, itemCount: 0 });
      },

      calculateTotal: () => {
        const { items } = get();
        const total = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
        
        set({ total, itemCount });
      },
    }),
    {
      name: 'cart-storage',
    }
  )
);
```

### Store для заказов
```typescript
// stores/ordersStore.ts
import { create } from 'zustand';
import { Order, OrderStatus } from '../types/order';

interface OrdersState {
  orders: Order[];
  currentOrder: Order | null;
  isLoading: boolean;
  error: string | null;
  
  // Actions
  setOrders: (orders: Order[]) => void;
  addOrder: (order: Order) => void;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  setCurrentOrder: (order: Order | null) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  loadOrders: () => Promise<void>;
  loadOrder: (orderId: string) => Promise<void>;
}

export const useOrdersStore = create<OrdersState>((set, get) => ({
  orders: [],
  currentOrder: null,
  isLoading: false,
  error: null,

  setOrders: (orders) => set({ orders }),

  addOrder: (order) => set((state) => ({
    orders: [order, ...state.orders]
  })),

  updateOrderStatus: (orderId, status) => {
    set((state) => ({
      orders: state.orders.map(order =>
        order.id === orderId ? { ...order, status } : order
      ),
      currentOrder: state.currentOrder?.id === orderId
        ? { ...state.currentOrder, status }
        : state.currentOrder
    }));
  },

  setCurrentOrder: (order) => set({ currentOrder: order }),

  setLoading: (isLoading) => set({ isLoading }),

  setError: (error) => set({ error }),

  loadOrders: async () => {
    set({ isLoading: true, error: null });
    
    try {
      const response = await fetch('/api/orders');
      const orders = await response.json();
      set({ orders, isLoading: false });
    } catch (error) {
      set({ error: error.message, isLoading: false });
    }
  },

  loadOrder: async (orderId) => {
    set({ isLoading: true, error: null });
    
    try {
      const response = await fetch(`/api/orders/${orderId}`);
      const order = await response.json();
      set({ currentOrder: order, isLoading: false });
    } catch (error) {
      set({ error: error.message, isLoading: false });
    }
  },
}));
```

## Интеграция с Cloudinary

### Загрузка изображений
```typescript
// lib/cloudinary.ts
import { Cloudinary } from '@cloudinary/url-gen';

const cld = new Cloudinary({
  cloud: {
    cloudName: process.env.EXPO_PUBLIC_CLOUDINARY_CLOUD_NAME,
  },
});

export const uploadImage = async (imageUri: string, folder: string) => {
  const formData = new FormData();
  formData.append('file', {
    uri: imageUri,
    type: 'image/jpeg',
    name: 'image.jpg',
  } as any);
  formData.append('upload_preset', process.env.CLOUDINARY_UPLOAD_PRESET!);
  formData.append('folder', folder);

  const response = await fetch(
    `https://api.cloudinary.com/v1_1/${process.env.EXPO_PUBLIC_CLOUDINARY_CLOUD_NAME}/image/upload`,
    {
      method: 'POST',
      body: formData,
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    }
  );

  return response.json();
};

export const getOptimizedImageUrl = (publicId: string, width: number, height: number) => {
  return cld.image(publicId).resize(`w_${width},h_${height}`).toURL();
};
```

## Интеграция с Algolia

### Настройка поиска
```typescript
// lib/algolia.ts
import algoliasearch from 'algoliasearch/lite';

const searchClient = algoliasearch(
  process.env.EXPO_PUBLIC_ALGOLIA_APP_ID!,
  process.env.EXPO_PUBLIC_ALGOLIA_SEARCH_KEY!
);

export const productsIndex = searchClient.initIndex('products');

export const searchProducts = async (query: string, filters: any = {}) => {
  const { hits } = await productsIndex.search(query, {
    filters: Object.entries(filters)
      .map(([key, value]) => `${key}:${value}`)
      .join(' AND '),
    hitsPerPage: 20,
  });

  return hits;
};
```

## Интеграция с SendGrid

### Отправка email
```typescript
// lib/email.ts
import sgMail from '@sendgrid/mail';

sgMail.setApiKey(process.env.SENDGRID_API_KEY!);

export const sendOrderConfirmation = async (email: string, order: any) => {
  const msg = {
    to: email,
    from: 'noreply@marketplace.com',
    templateId: 'd-1234567890abcdef',
    dynamicTemplateData: {
      orderNumber: order.number,
      total: order.total,
      items: order.items,
    },
  };

  try {
    await sgMail.send(msg);
    console.log('Email sent successfully');
  } catch (error) {
    console.error('Error sending email:', error);
  }
};
```

## Мониторинг и аналитика

### Vercel Analytics
```typescript
// lib/analytics.ts
import { Analytics } from '@vercel/analytics/react';

export const trackEvent = (eventName: string, properties: any) => {
  Analytics.track(eventName, properties);
};

export const trackPageView = (pageName: string) => {
  Analytics.track('page_view', { page: pageName });
};
```

### Firebase Analytics
```typescript
// lib/firebase-analytics.ts
import analytics from '@react-native-firebase/analytics';

export const trackPurchase = async (orderId: string, value: number, currency: string) => {
  await analytics().logPurchase({
    transaction_id: orderId,
    value: value,
    currency: currency,
  });
};

export const trackSearch = async (searchTerm: string) => {
  await analytics().logSearch({
    search_term: searchTerm,
  });
};
```

## Преимущества BaaS подхода

### Скорость разработки
- **Готовые решения** - Не нужно разрабатывать с нуля
- **Документация** - Хорошая документация и примеры
- **Сообщество** - Большое сообщество разработчиков
- **Поддержка** - Техническая поддержка от провайдеров

### Масштабируемость
- **Автоматическое масштабирование** - Сервисы масштабируются автоматически
- **CDN** - Быстрая доставка контента
- **Edge computing** - Выполнение кода ближе к пользователям
- **Мониторинг** - Встроенный мониторинг и алерты

### Безопасность
- **Compliance** - Соответствие стандартам безопасности
- **Шифрование** - Шифрование данных в покое и в транзите
- **Аутентификация** - Надежная аутентификация
- **Аудит** - Логирование и аудит действий

### Стоимость
- **Pay-as-you-go** - Оплата только за использование
- **Нет инфраструктуры** - Не нужно управлять серверами
- **Быстрый старт** - Низкие начальные затраты
- **Предсказуемость** - Прозрачное ценообразование

## Следующие шаги
1. **Настройка аккаунтов** - Создание аккаунтов в сервисах
2. **Конфигурация** - Настройка интеграций
3. **Разработка MVP** - Реализация базовой функциональности
4. **Тестирование** - Тестирование интеграций
5. **Деплой** - Развертывание в продакшн
