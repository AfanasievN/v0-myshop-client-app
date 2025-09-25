# API интеграция клиентского приложения

## Обзор
Документ описывает интеграцию клиентского приложения с API маркетплейса, включая эндпоинты, аутентификацию, обработку ошибок и оптимизацию.

## 📋 Связанные документы

### 🔧 **Техническая спецификация**
- [31_Technical_API_Specification.md](31_Technical_API_Specification.md) - Полная техническая спецификация API, типов и моделей данных

### 🏗️ **Архитектура**
- [01_App_Architecture.md](01_App_Architecture.md) - Общая архитектура и FSD
- [04_Modern_Tech_Stack.md](04_Modern_Tech_Stack.md) - Технологический стек
- [06_Web_Application_Structure.md](06_Web_Application_Structure.md) - Структура приложения

## Связанные документы

### 🏗️ **Архитектура**
- [Архитектура приложения](01_App_Architecture.md) - Общая архитектура и FSD
- [Структура веб-приложения](06_Web_Application_Structure.md) - Навигационная структура
- [Современный технический стек](04_Modern_Tech_Stack.md) - Технологии

### 🔗 **Связанные страницы**
- [Авторизация](15_Auth_Popup_Analysis.md) - Аутентификация пользователей
- [Оформление заказа](16_Order_Placement_Page_Analysis.md) - API для заказов
- [Мои заказы](19_My_Orders_Page_Analysis.md) - API для управления заказами
- [Возвраты](20_Returns_Page_Analysis.md) - API для возвратов
- [Корзина](11_Cart_Page_Analysis.md) - API для корзины

### 🔧 **Технические документы**
- [Обновленные компоненты](./22_Updated_Tech_Stack_Components.md) - Современные компоненты с Supabase

## Архитектура API

### Supabase Backend
**Базовый URL**: `https://your-project.supabase.co/rest/v1`

**Основные принципы**:
- Supabase REST API
- PostgreSQL база данных
- Row Level Security (RLS)
- Real-time subscriptions
- Автоматическая типизация

### Supabase Client
```typescript
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
```

## Аутентификация

### Clerk Authentication
```typescript
import { ClerkProvider, useAuth, useUser } from '@clerk/clerk-react'

// Инициализация Clerk
const clerkPubKey = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY

export function App() {
  return (
    <ClerkProvider publishableKey={clerkPubKey}>
      <AppContent />
    </ClerkProvider>
  )
}

// Использование аутентификации
export function useAuthStore() {
  const { isSignedIn, userId, getToken } = useAuth()
  const { user } = useUser()
  
  return {
    isAuthenticated: isSignedIn,
    user,
    userId,
    getToken
  }
}
```

### Supabase RLS Integration
```typescript
// Интеграция Clerk с Supabase RLS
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

### Защищенные маршруты
```typescript
import { SignedIn, SignedOut, RedirectToSignIn } from '@clerk/clerk-react'

export function ProtectedRoute({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SignedIn>{children}</SignedIn>
      <SignedOut>
        <RedirectToSignIn />
      </SignedOut>
    </>
  )
}
```

## Основные эндпоинты

### 1. Аутентификация
```typescript
// POST /auth/login
interface LoginRequest {
  email: string;
  password: string;
}

interface LoginResponse {
  user: User;
  tokens: AuthTokens;
}

// POST /auth/register
interface RegisterRequest {
  name: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
}

// POST /auth/refresh
interface RefreshRequest {
  refreshToken: string;
}

// POST /auth/logout
// POST /auth/forgot-password
// POST /auth/reset-password
```

### 2. Каталог товаров
```typescript
// GET /catalog/categories
interface Category {
  id: string;
  name: string;
  slug: string;
  parentId?: string;
  children?: Category[];
  imageUrl?: string;
}

// GET /catalog/products
interface ProductsRequest {
  category?: string;
  search?: string;
  page?: number;
  limit?: number;
  sort?: 'price_asc' | 'price_desc' | 'rating' | 'newest';
  filters?: ProductFilters;
}

interface ProductFilters {
  priceMin?: number;
  priceMax?: number;
  brands?: string[];
  rating?: number;
  inStock?: boolean;
  attributes?: Record<string, string[]>;
}

interface ProductsResponse {
  products: Product[];
  pagination: Pagination;
  filters: AvailableFilters;
}

// GET /catalog/products/{id}
interface Product {
  id: string;
  title: string;
  description: string;
  brand: string;
  category: Category;
  images: ProductImage[];
  variants: ProductVariant[];
  price: Price;
  rating: Rating;
  reviews: Review[];
  inStock: boolean;
  delivery: DeliveryInfo;
}

interface ProductVariant {
  id: string;
  sku: string;
  attributes: Record<string, string>;
  price: Price;
  inStock: boolean;
  weight: number;
  dimensions: Dimensions;
}

interface Price {
  amount: number;
  currency: string;
  originalAmount?: number;
  discount?: number;
}
```

### 3. Корзина
```typescript
// GET /cart
interface Cart {
  id: string;
  items: CartItem[];
  total: Price;
  delivery: DeliveryOption[];
}

interface CartItem {
  id: string;
  product: Product;
  variant: ProductVariant;
  quantity: number;
  price: Price;
}

// POST /cart/items
interface AddToCartRequest {
  productId: string;
  variantId: string;
  quantity: number;
}

// PUT /cart/items/{itemId}
interface UpdateCartItemRequest {
  quantity: number;
}

// DELETE /cart/items/{itemId}
// POST /cart/apply-promo
// DELETE /cart/clear
```

### 4. Заказы
```typescript
// POST /orders
interface CreateOrderRequest {
  items: CartItem[];
  deliveryAddress: Address;
  deliveryOption: DeliveryOption;
  paymentMethod: PaymentMethod;
  promoCode?: string;
}

interface Address {
  id?: string;
  name: string;
  phone: string;
  country: string;
  city: string;
  street: string;
  building: string;
  apartment?: string;
  zipCode: string;
  isDefault?: boolean;
}

interface DeliveryOption {
  id: string;
  name: string;
  cost: Price;
  estimatedDays: number;
  type: 'courier' | 'pickup' | 'post';
}

// GET /orders
interface OrdersResponse {
  orders: Order[];
  pagination: Pagination;
}

// GET /orders/{id}
interface Order {
  id: string;
  number: string;
  status: OrderStatus;
  items: OrderItem[];
  delivery: OrderDelivery;
  payment: OrderPayment;
  total: Price;
  createdAt: string;
  updatedAt: string;
}

interface OrderItem {
  id: string;
  product: Product;
  variant: ProductVariant;
  quantity: number;
  price: Price;
  status: OrderItemStatus;
}

interface OrderDelivery {
  address: Address;
  option: DeliveryOption;
  trackingNumber?: string;
  status: DeliveryStatus;
  estimatedDelivery?: string;
  actualDelivery?: string;
}

interface OrderPayment {
  method: PaymentMethod;
  status: PaymentStatus;
  amount: Price;
  transactionId?: string;
}
```

### 5. Профиль пользователя
```typescript
// GET /profile
interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar?: string;
  addresses: Address[];
  paymentMethods: PaymentMethod[];
  preferences: UserPreferences;
}

// PUT /profile
interface UpdateProfileRequest {
  name?: string;
  phone?: string;
  avatar?: string;
  preferences?: UserPreferences;
}

// GET /profile/addresses
// POST /profile/addresses
// PUT /profile/addresses/{id}
// DELETE /profile/addresses/{id}

// GET /profile/payment-methods
// POST /profile/payment-methods
// DELETE /profile/payment-methods/{id}
```

### 6. Поиск
```typescript
// GET /search
interface SearchRequest {
  query: string;
  category?: string;
  page?: number;
  limit?: number;
  sort?: string;
  filters?: ProductFilters;
}

interface SearchResponse {
  products: Product[];
  suggestions: string[];
  filters: AvailableFilters;
  pagination: Pagination;
}

// GET /search/suggestions
interface SuggestionsRequest {
  query: string;
  limit?: number;
}

interface SuggestionsResponse {
  suggestions: string[];
  popular: string[];
  categories: Category[];
}
```

## Обработка ошибок

### HTTP статус коды
```typescript
enum HttpStatus {
  OK = 200,
  CREATED = 201,
  NO_CONTENT = 204,
  BAD_REQUEST = 400,
  UNAUTHORIZED = 401,
  FORBIDDEN = 403,
  NOT_FOUND = 404,
  CONFLICT = 409,
  UNPROCESSABLE_ENTITY = 422,
  TOO_MANY_REQUESTS = 429,
  INTERNAL_SERVER_ERROR = 500,
  SERVICE_UNAVAILABLE = 503,
}
```

### Структура ошибки
```typescript
interface ApiError {
  code: string;
  message: string;
  details?: Record<string, any>;
  field?: string;
  timestamp: string;
}

// Пример ответа с ошибкой
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Неверные данные",
    "details": {
      "email": "Неверный формат email",
      "password": "Пароль должен содержать минимум 8 символов"
    },
    "timestamp": "2024-01-15T10:30:00Z"
  }
}
```

### Обработка ошибок в приложении
```typescript
class ApiErrorHandler {
  static handle(error: ApiError): void {
    switch (error.code) {
      case 'VALIDATION_ERROR':
        this.showValidationErrors(error.details);
        break;
      case 'UNAUTHORIZED':
        this.redirectToLogin();
        break;
      case 'NETWORK_ERROR':
        this.showNetworkError();
        break;
      default:
        this.showGenericError(error.message);
    }
  }

  private static showValidationErrors(details: Record<string, any>): void {
    // Показать ошибки валидации
  }

  private static redirectToLogin(): void {
    // Перенаправить на экран входа
  }

  private static showNetworkError(): void {
    // Показать ошибку сети
  }

  private static showGenericError(message: string): void {
    // Показать общую ошибку
  }
}
```

## Кэширование и оптимизация

### React Query для кэширования
```typescript
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

// Кэширование списка товаров
const useProducts = (params: ProductsRequest) => {
  return useQuery({
    queryKey: ['products', params],
    queryFn: () => api.getProducts(params),
    staleTime: 5 * 60 * 1000, // 5 минут
    cacheTime: 30 * 60 * 1000, // 30 минут
  });
};

// Мутация для добавления в корзину
const useAddToCart = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (data: AddToCartRequest) => api.addToCart(data),
    onSuccess: () => {
      // Инвалидировать кэш корзины
      queryClient.invalidateQueries({ queryKey: ['cart'] });
    },
  });
};
```

### Оптимистичные обновления
```typescript
const useUpdateCartItem = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ itemId, quantity }: UpdateCartItemRequest) => 
      api.updateCartItem(itemId, quantity),
    onMutate: async ({ itemId, quantity }) => {
      // Отменить текущие запросы
      await queryClient.cancelQueries({ queryKey: ['cart'] });
      
      // Сохранить предыдущее состояние
      const previousCart = queryClient.getQueryData(['cart']);
      
      // Оптимистично обновить
      queryClient.setQueryData(['cart'], (old: Cart) => ({
        ...old,
        items: old.items.map(item =>
          item.id === itemId ? { ...item, quantity } : item
        ),
      }));
      
      return { previousCart };
    },
    onError: (err, variables, context) => {
      // Откатить изменения при ошибке
      if (context?.previousCart) {
        queryClient.setQueryData(['cart'], context.previousCart);
      }
    },
    onSettled: () => {
      // Обновить данные с сервера
      queryClient.invalidateQueries({ queryKey: ['cart'] });
    },
  });
};
```

### Офлайн поддержка
```typescript
import NetInfo from '@react-native-community/netinfo';

const useOfflineSupport = () => {
  const [isOnline, setIsOnline] = useState(true);
  
  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener(state => {
      setIsOnline(state.isConnected ?? false);
    });
    
    return unsubscribe;
  }, []);
  
  return { isOnline };
};

// Очередь запросов для офлайн режима
class OfflineQueue {
  private queue: any[] = [];
  
  add(request: any) {
    this.queue.push(request);
  }
  
  async process() {
    while (this.queue.length > 0) {
      const request = this.queue.shift();
      try {
        await request();
      } catch (error) {
        // Вернуть в очередь при ошибке
        this.queue.unshift(request);
        break;
      }
    }
  }
}
```

## WebSocket интеграция

### Подключение к WebSocket
```typescript
class WebSocketClient {
  private ws: WebSocket | null = null;
  private reconnectAttempts = 0;
  private maxReconnectAttempts = 5;
  
  connect(token: string) {
    this.ws = new WebSocket(`wss://api.marketplace.com/ws?token=${token}`);
    
    this.ws.onopen = () => {
      console.log('WebSocket connected');
      this.reconnectAttempts = 0;
    };
    
    this.ws.onmessage = (event) => {
      const data = JSON.parse(event.data);
      this.handleMessage(data);
    };
    
    this.ws.onclose = () => {
      console.log('WebSocket disconnected');
      this.handleReconnect();
    };
    
    this.ws.onerror = (error) => {
      console.error('WebSocket error:', error);
    };
  }
  
  private handleMessage(data: any) {
    switch (data.type) {
      case 'order_status_update':
        this.handleOrderStatusUpdate(data.payload);
        break;
      case 'delivery_update':
        this.handleDeliveryUpdate(data.payload);
        break;
      case 'notification':
        this.handleNotification(data.payload);
        break;
    }
  }
  
  private handleReconnect() {
    if (this.reconnectAttempts < this.maxReconnectAttempts) {
      setTimeout(() => {
        this.reconnectAttempts++;
        this.connect(this.token);
      }, 1000 * this.reconnectAttempts);
    }
  }
}
```

## Безопасность

### Защита от атак
```typescript
// Rate limiting
class RateLimiter {
  private requests: Map<string, number[]> = new Map();
  
  isAllowed(key: string, limit: number, window: number): boolean {
    const now = Date.now();
    const requests = this.requests.get(key) || [];
    
    // Удалить старые запросы
    const validRequests = requests.filter(time => now - time < window);
    
    if (validRequests.length >= limit) {
      return false;
    }
    
    validRequests.push(now);
    this.requests.set(key, validRequests);
    return true;
  }
}

// Валидация входных данных
import Joi from 'joi';

const productSchema = Joi.object({
  title: Joi.string().min(1).max(200).required(),
  description: Joi.string().max(5000),
  price: Joi.number().positive().required(),
  categoryId: Joi.string().uuid().required(),
});

const validateProduct = (data: any) => {
  const { error, value } = productSchema.validate(data);
  if (error) {
    throw new ValidationError(error.details[0].message);
  }
  return value;
};
```

### Шифрование чувствительных данных
```typescript
import CryptoJS from 'crypto-js';

class EncryptionService {
  private key: string;
  
  constructor(key: string) {
    this.key = key;
  }
  
  encrypt(data: string): string {
    return CryptoJS.AES.encrypt(data, this.key).toString();
  }
  
  decrypt(encryptedData: string): string {
    const bytes = CryptoJS.AES.decrypt(encryptedData, this.key);
    return bytes.toString(CryptoJS.enc.Utf8);
  }
}
```

## Мониторинг и аналитика

### Отслеживание API вызовов
```typescript
class ApiMonitor {
  static trackRequest(endpoint: string, method: string, duration: number, status: number) {
    // Отправить метрики в аналитику
    analytics.track('api_request', {
      endpoint,
      method,
      duration,
      status,
      timestamp: new Date().toISOString(),
    });
  }
  
  static trackError(endpoint: string, error: string) {
    analytics.track('api_error', {
      endpoint,
      error,
      timestamp: new Date().toISOString(),
    });
  }
}
```

### Логирование
```typescript
class Logger {
  static info(message: string, data?: any) {
    console.log(`[INFO] ${message}`, data);
  }
  
  static error(message: string, error?: any) {
    console.error(`[ERROR] ${message}`, error);
  }
  
  static warn(message: string, data?: any) {
    console.warn(`[WARN] ${message}`, data);
  }
}
```

## Следующие шаги
1. **Реализация API клиента** - Создание базового клиента
2. **Тестирование** - Unit и integration тесты
3. **Оптимизация** - Кэширование и производительность
4. **Мониторинг** - Настройка аналитики и логирования
5. **Безопасность** - Аудит безопасности и тестирование
