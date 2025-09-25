# C4 Архитектурные диаграммы MyShop

## 📊 Обзор C4 схемы

Этот документ содержит полный набор C4 диаграмм для маркетплейса MyShop, созданных как настоящий архитектор программного обеспечения. Диаграммы помогают разработчикам, аналитикам и заинтересованным сторонам понять архитектуру системы, взаимодействие компонентов и потоки данных.

---

## 🎯 C4 Context диаграмма - Общий обзор системы

### **Описание**
Показывает систему MyShop в контексте пользователей и внешних систем. Определяет границы системы и основные взаимодействия.

### **Диаграмма**
```mermaid
graph TB
    %% Внешние пользователи
    Customer[👤 Покупатель<br/>Просматривает товары<br/>Делает заказы<br/>Оставляет отзывы]
    Merchant[🏪 Продавец<br/>Управляет товарами<br/>Обрабатывает заказы<br/>Анализирует продажи]
    Admin[👨‍💼 Администратор<br/>Управляет системой<br/>Модерация контента<br/>Аналитика]
    
    %% Внешние системы
    PaymentSystem[💳 Платежная система<br/>Stripe / ЮKassa<br/>Обработка платежей]
    DeliveryService[🚚 Служба доставки<br/>Курьерские службы<br/>Отслеживание заказов]
    SearchEngine[🔍 Поисковая система<br/>Algolia<br/>Полнотекстовый поиск]
    ImageService[🖼️ Сервис изображений<br/>Cloudinary<br/>Оптимизация изображений]
    AnalyticsService[📊 Аналитика<br/>Vercel Analytics<br/>Google Analytics 4]
    MonitoringService[🚨 Мониторинг<br/>Sentry<br/>Отслеживание ошибок]
    
    %% Основная система
    MyShopSystem[🏪 MyShop Marketplace<br/>Веб-приложение маркетплейса<br/>Управление товарами и заказами]
    
    %% Взаимодействия
    Customer -->|"Просматривает товары<br/>Делает заказы<br/>Оставляет отзывы"| MyShopSystem
    Merchant -->|"Управляет товарами<br/>Обрабатывает заказы<br/>Просматривает аналитику"| MyShopSystem
    Admin -->|"Управляет системой<br/>Модерация<br/>Аналитика"| MyShopSystem
    
    MyShopSystem -->|"Обработка платежей"| PaymentSystem
    MyShopSystem -->|"Доставка заказов"| DeliveryService
    MyShopSystem -->|"Поиск товаров"| SearchEngine
    MyShopSystem -->|"Оптимизация изображений"| ImageService
    MyShopSystem -->|"Сбор аналитики"| AnalyticsService
    MyShopSystem -->|"Мониторинг ошибок"| MonitoringService
```

### **Ключевые взаимодействия**
- **Покупатели** используют систему для поиска, покупки товаров и управления заказами
- **Продавцы** управляют своими товарами и обрабатывают заказы
- **Администраторы** контролируют работу системы и модерацию
- **Внешние сервисы** обеспечивают платежи, доставку, поиск и аналитику

---

## 🏗️ C4 Container диаграмма - Внутренняя архитектура

### **Описание**
Детализирует внутреннюю архитектуру MyShop, показывая основные контейнеры, технологии и взаимодействия между ними.

### **Диаграмма**
```mermaid
graph TB
    %% Пользователи
    Customer[👤 Покупатель]
    Merchant[🏪 Продавец]
    Admin[👨‍💼 Администратор]
    
    %% Frontend приложения
    WebApp[🌐 Web Application<br/>React 18 + TypeScript<br/>Vite + Tailwind CSS<br/>shadcn/ui компоненты]
    
    %% Backend сервисы
    SupabaseBackend[🗄️ Supabase Backend<br/>PostgreSQL Database<br/>REST API<br/>Real-time subscriptions<br/>Row Level Security]
    
    AuthService[🔐 Clerk Authentication<br/>Multi-factor auth<br/>Social logins<br/>User management]
    
    %% Внешние сервисы
    PaymentAPI[💳 Payment API<br/>Stripe / ЮKassa<br/>Payment processing]
    SearchAPI[🔍 Search API<br/>Algolia<br/>Full-text search]
    ImageAPI[🖼️ Image API<br/>Cloudinary<br/>Image optimization]
    AnalyticsAPI[📊 Analytics API<br/>Vercel Analytics<br/>Google Analytics 4]
    MonitoringAPI[🚨 Monitoring API<br/>Sentry<br/>Error tracking]
    
    %% Взаимодействия
    Customer -->|"HTTPS/WebSocket"| WebApp
    Merchant -->|"HTTPS/WebSocket"| WebApp
    Admin -->|"HTTPS/WebSocket"| WebApp
    
    WebApp -->|"REST API<br/>Real-time"| SupabaseBackend
    WebApp -->|"JWT Tokens"| AuthService
    WebApp -->|"API Calls"| PaymentAPI
    WebApp -->|"Search Queries"| SearchAPI
    WebApp -->|"Image Requests"| ImageAPI
    WebApp -->|"Analytics Events"| AnalyticsAPI
    WebApp -->|"Error Reports"| MonitoringAPI
    
    AuthService -->|"User Data"| SupabaseBackend
    PaymentAPI -->|"Payment Data"| SupabaseBackend
```

### **Технологический стек**
- **Frontend**: React 18, TypeScript, Vite, Tailwind CSS, shadcn/ui
- **Backend**: Supabase (PostgreSQL, REST API, Real-time)
- **Authentication**: Clerk
- **State Management**: Zustand
- **External Services**: Stripe, Algolia, Cloudinary, Analytics

---

## 🔧 C4 Component диаграмма - Web Application

### **Описание**
Детализирует архитектуру веб-приложения, показывая основные компоненты, их взаимодействие и технологии.

### **Диаграмма**
```mermaid
graph TB
    %% Пользователи
    User[👤 Пользователь]
    
    %% Слой приложения
    AppLayer[📱 App Layer<br/>React Router v6<br/>Providers<br/>Global Styles]
    
    %% Слой страниц
    PagesLayer[📄 Pages Layer<br/>HomePage<br/>ProductsPage<br/>CartPage<br/>OrdersPage<br/>ProfilePage]
    
    %% Слой виджетов
    WidgetsLayer[🧩 Widgets Layer<br/>Header<br/>Footer<br/>ProductGrid<br/>CartSidebar<br/>SearchBar]
    
    %% Слой функций
    FeaturesLayer[⚡ Features Layer<br/>Auth<br/>ProductCard<br/>AddToCart<br/>Checkout<br/>Search<br/>Filters<br/>Reviews]
    
    %% Слой сущностей
    EntitiesLayer[📦 Entities Layer<br/>Product<br/>User<br/>Order<br/>Cart<br/>Category]
    
    %% Слой общих ресурсов
    SharedLayer[🔧 Shared Layer<br/>UI Components<br/>API Clients<br/>Utils<br/>Types<br/>Constants]
    
    %% State Management
    StateManagement[🗃️ State Management<br/>Zustand Stores<br/>Auth Store<br/>Cart Store<br/>Product Store<br/>Order Store]
    
    %% API Integration
    APIIntegration[🔌 API Integration<br/>Supabase Client<br/>Real-time Subscriptions<br/>REST API Calls<br/>WebSocket Connections]
    
    %% Внешние сервисы
    ExternalServices[🌐 External Services<br/>Clerk Auth<br/>Stripe Payments<br/>Algolia Search<br/>Cloudinary Images]
    
    %% Взаимодействия
    User -->|"User Interactions"| AppLayer
    AppLayer --> PagesLayer
    PagesLayer --> WidgetsLayer
    WidgetsLayer --> FeaturesLayer
    FeaturesLayer --> EntitiesLayer
    EntitiesLayer --> SharedLayer
    
    FeaturesLayer --> StateManagement
    FeaturesLayer --> APIIntegration
    APIIntegration --> ExternalServices
    StateManagement --> APIIntegration
```

### **Архитектурные слои (Feature-Sliced Design)**
1. **App Layer** - Инициализация приложения, провайдеры, роутинг
2. **Pages Layer** - Страницы приложения и маршруты
3. **Widgets Layer** - Крупные UI блоки (header, footer, product grid)
4. **Features Layer** - Бизнес-функции (auth, cart, search, checkout)
5. **Entities Layer** - Бизнес-сущности (Product, User, Order, Cart)
6. **Shared Layer** - Переиспользуемые ресурсы (UI, API, utils)

---

## 🗄️ C4 Component диаграмма - Supabase Backend

### **Описание**
Детализирует архитектуру Supabase backend, показывая основные компоненты базы данных, API и сервисы.

### **Диаграмма**
```mermaid
graph TB
    %% Frontend
    WebApp[🌐 Web Application]
    
    %% Supabase Backend
    SupabaseAPI[🔌 Supabase API<br/>REST API<br/>GraphQL API<br/>Real-time API]
    
    %% Database Layer
    PostgreSQL[🗄️ PostgreSQL Database<br/>Primary Database<br/>ACID Transactions<br/>JSON Support]
    
    %% Database Tables
    UsersTable[👤 Users Table<br/>User profiles<br/>Preferences<br/>Authentication data]
    ProductsTable[📦 Products Table<br/>Product catalog<br/>Specifications<br/>Inventory]
    OrdersTable[🛒 Orders Table<br/>Order management<br/>Order items<br/>Order status]
    CartTable[🛍️ Cart Table<br/>Shopping cart<br/>Cart items<br/>User sessions]
    ReviewsTable[⭐ Reviews Table<br/>Product reviews<br/>User ratings<br/>Review moderation]
    CategoriesTable[📂 Categories Table<br/>Product categories<br/>Hierarchical structure<br/>Category filters]
    StoresTable[🏪 Stores Table<br/>Merchant stores<br/>Store profiles<br/>Store ratings]
    
    %% Security Layer
    RLSSecurity[🔒 Row Level Security<br/>Data access policies<br/>User permissions<br/>Data isolation]
    
    %% Real-time Layer
    RealtimeService[⚡ Real-time Service<br/>WebSocket connections<br/>Live updates<br/>Event streaming]
    
    %% Storage Layer
    FileStorage[📁 File Storage<br/>Image uploads<br/>Document storage<br/>CDN integration]
    
    %% Authentication
    AuthService[🔐 Auth Service<br/>JWT tokens<br/>User sessions<br/>Role-based access]
    
    %% Взаимодействия
    WebApp -->|"REST API Calls"| SupabaseAPI
    WebApp -->|"Real-time Subscriptions"| RealtimeService
    WebApp -->|"File Uploads"| FileStorage
    WebApp -->|"Authentication"| AuthService
    
    SupabaseAPI --> PostgreSQL
    SupabaseAPI --> RLSSecurity
    SupabaseAPI --> RealtimeService
    SupabaseAPI --> FileStorage
    
    PostgreSQL --> UsersTable
    PostgreSQL --> ProductsTable
    PostgreSQL --> OrdersTable
    PostgreSQL --> CartTable
    PostgreSQL --> ReviewsTable
    PostgreSQL --> CategoriesTable
    PostgreSQL --> StoresTable
    
    RLSSecurity --> UsersTable
    RLSSecurity --> OrdersTable
    RLSSecurity --> CartTable
    RLSSecurity --> ReviewsTable
    
    RealtimeService --> PostgreSQL
    AuthService --> UsersTable
```

### **Ключевые компоненты**
- **PostgreSQL Database** - Основная база данных с ACID транзакциями
- **Row Level Security** - Безопасность на уровне строк
- **Real-time Service** - WebSocket соединения для live обновлений
- **File Storage** - Хранение изображений и документов
- **Auth Service** - Аутентификация и авторизация

---

## 🔄 C4 Component диаграмма - State Management (Zustand)

### **Описание**
Детализирует систему управления состоянием на основе Zustand, показывая основные stores и их взаимодействие.

### **Диаграмма**
```mermaid
graph TB
    %% UI Components
    UIComponents[🎨 UI Components<br/>React Components<br/>Pages<br/>Widgets<br/>Features]
    
    %% Zustand Stores
    AuthStore[🔐 Auth Store<br/>User authentication<br/>User profile<br/>Login/logout state<br/>Permissions]
    
    CartStore[🛒 Cart Store<br/>Cart items<br/>Cart total<br/>Cart operations<br/>Cart persistence]
    
    ProductStore[📦 Product Store<br/>Product catalog<br/>Product filters<br/>Search results<br/>Product details]
    
    OrderStore[📋 Order Store<br/>Order history<br/>Order status<br/>Order tracking<br/>Order management]
    
    UserStore[👤 User Store<br/>User preferences<br/>User settings<br/>User addresses<br/>User favorites]
    
    SearchStore[🔍 Search Store<br/>Search queries<br/>Search filters<br/>Search history<br/>Search suggestions]
    
    PaymentStore[💳 Payment Store<br/>Payment methods<br/>Payment status<br/>Transaction history<br/>Payment processing]
    
    NotificationStore[🔔 Notification Store<br/>System notifications<br/>Order notifications<br/>Promotion alerts<br/>User messages]
    
    %% Persistence Layer
    PersistenceLayer[💾 Persistence Layer<br/>localStorage<br/>sessionStorage<br/>IndexedDB<br/>Server sync]
    
    %% API Integration
    APIIntegration[🔌 API Integration<br/>Supabase API<br/>Real-time updates<br/>Data synchronization<br/>Error handling]
    
    %% Взаимодействия
    UIComponents --> AuthStore
    UIComponents --> CartStore
    UIComponents --> ProductStore
    UIComponents --> OrderStore
    UIComponents --> UserStore
    UIComponents --> SearchStore
    UIComponents --> PaymentStore
    UIComponents --> NotificationStore
    
    AuthStore --> PersistenceLayer
    CartStore --> PersistenceLayer
    ProductStore --> PersistenceLayer
    OrderStore --> PersistenceLayer
    UserStore --> PersistenceLayer
    SearchStore --> PersistenceLayer
    PaymentStore --> PersistenceLayer
    NotificationStore --> PersistenceLayer
    
    AuthStore --> APIIntegration
    CartStore --> APIIntegration
    ProductStore --> APIIntegration
    OrderStore --> APIIntegration
    UserStore --> APIIntegration
    SearchStore --> APIIntegration
    PaymentStore --> APIIntegration
    NotificationStore --> APIIntegration
```

### **Основные Stores**
- **AuthStore** - Управление аутентификацией и профилем пользователя
- **CartStore** - Управление корзиной покупок
- **ProductStore** - Управление каталогом товаров
- **OrderStore** - Управление заказами
- **UserStore** - Управление пользовательскими данными
- **SearchStore** - Управление поиском
- **PaymentStore** - Управление платежами
- **NotificationStore** - Управление уведомлениями

---

## 🔐 C4 Component диаграмма - Authentication Flow

### **Описание**
Детализирует процесс аутентификации, показывая взаимодействие между Clerk, Supabase и приложением.

### **Диаграмма**
```mermaid
graph TB
    %% Пользователь
    User[👤 Пользователь]
    
    %% Frontend
    WebApp[🌐 Web Application<br/>React Components<br/>Auth Forms<br/>Protected Routes]
    
    %% Clerk Authentication
    ClerkAuth[🔐 Clerk Authentication<br/>Multi-factor auth<br/>Social logins<br/>User management<br/>Session management]
    
    %% Supabase Integration
    SupabaseAuth[🗄️ Supabase Auth<br/>JWT tokens<br/>Row Level Security<br/>User permissions<br/>Database access]
    
    %% External Providers
    GoogleAuth[🔍 Google OAuth<br/>Google Sign-In<br/>Google Profile]
    AppleAuth[🍎 Apple Sign-In<br/>Apple ID<br/>Privacy-focused]
    VKAuth[📱 VK OAuth<br/>VKontakte<br/>Russian market]
    TelegramAuth[📱 Telegram Auth<br/>Telegram Bot<br/>Instant login]
    
    %% Database
    UserDatabase[👤 User Database<br/>User profiles<br/>User preferences<br/>User addresses<br/>User history]
    
    %% Security
    SecurityPolicies[🔒 Security Policies<br/>RLS Policies<br/>Data access control<br/>Permission management<br/>Audit logging]
    
    %% Взаимодействия
    User -->|"Login/Register"| WebApp
    WebApp -->|"Auth requests"| ClerkAuth
    ClerkAuth -->|"JWT tokens"| SupabaseAuth
    ClerkAuth -->|"OAuth flow"| GoogleAuth
    ClerkAuth -->|"OAuth flow"| AppleAuth
    ClerkAuth -->|"OAuth flow"| VKAuth
    ClerkAuth -->|"OAuth flow"| TelegramAuth
    
    SupabaseAuth -->|"User data"| UserDatabase
    SupabaseAuth -->|"Access control"| SecurityPolicies
    WebApp -->|"Authenticated requests"| SupabaseAuth
```

### **Процесс аутентификации**
1. **Пользователь** инициирует вход через веб-приложение
2. **Clerk** обрабатывает аутентификацию (социальные логины, MFA)
3. **Supabase** получает JWT токены и применяет RLS политики
4. **База данных** предоставляет доступ к пользовательским данным
5. **Приложение** получает авторизованный доступ к API

---

## 📊 C4 Component диаграмма - Data Flow

### **Описание**
Показывает потоки данных в системе, от пользовательского ввода до сохранения в базе данных.

### **Диаграмма**
```mermaid
graph TB
    %% Пользователь
    User[👤 Пользователь]
    
    %% Frontend Layer
    UIComponents[🎨 UI Components<br/>Forms<br/>Buttons<br/>Inputs<br/>Displays]
    
    %% State Management
    ZustandStores[🗃️ Zustand Stores<br/>Local state<br/>Computed values<br/>State persistence<br/>State synchronization]
    
    %% API Layer
    APIClients[🔌 API Clients<br/>Supabase client<br/>HTTP requests<br/>WebSocket connections<br/>Error handling]
    
    %% Backend Services
    SupabaseAPI[🗄️ Supabase API<br/>REST endpoints<br/>Real-time subscriptions<br/>File uploads<br/>Database queries]
    
    %% Database Layer
    PostgreSQL[🗄️ PostgreSQL Database<br/>ACID transactions<br/>Data consistency<br/>Query optimization<br/>Data integrity]
    
    %% External Services
    ExternalAPIs[🌐 External APIs<br/>Payment processing<br/>Search services<br/>Image optimization<br/>Analytics tracking]
    
    %% Data Processing
    DataProcessing[⚙️ Data Processing<br/>Data validation<br/>Data transformation<br/>Business logic<br/>Error handling]
    
    %% Взаимодействия
    User -->|"User input"| UIComponents
    UIComponents -->|"State updates"| ZustandStores
    ZustandStores -->|"API calls"| APIClients
    APIClients -->|"HTTP/WebSocket"| SupabaseAPI
    SupabaseAPI -->|"SQL queries"| PostgreSQL
    APIClients -->|"External requests"| ExternalAPIs
    SupabaseAPI -->|"Data processing"| DataProcessing
    DataProcessing -->|"Processed data"| PostgreSQL
```

### **Потоки данных**
1. **Пользовательский ввод** → UI компоненты
2. **UI обновления** → Zustand stores
3. **State изменения** → API клиенты
4. **API запросы** → Supabase backend
5. **Database операции** → PostgreSQL
6. **Внешние сервисы** → Интеграции
7. **Обратная связь** → Пользователь

---

## 🚀 C4 Component диаграмма - Deployment Architecture

### **Описание**
Показывает архитектуру развертывания, включая CI/CD, мониторинг и масштабирование.

### **Диаграмма**
```mermaid
graph TB
    %% Development
    Developer[👨‍💻 Developer<br/>Code changes<br/>Feature development<br/>Bug fixes]
    
    %% Version Control
    GitHub[📚 GitHub Repository<br/>Source code<br/>Pull requests<br/>Code reviews<br/>Branch management]
    
    %% CI/CD Pipeline
    GitHubActions[⚙️ GitHub Actions<br/>Automated testing<br/>Code quality checks<br/>Build process<br/>Deployment automation]
    
    %% Build Process
    BuildProcess[🔨 Build Process<br/>Vite bundling<br/>TypeScript compilation<br/>Asset optimization<br/>Bundle analysis]
    
    %% Deployment
    VercelDeployment[🚀 Vercel Deployment<br/>Preview deployments<br/>Production deployment<br/>CDN distribution<br/>Edge functions]
    
    %% Monitoring
    Monitoring[📊 Monitoring<br/>Performance metrics<br/>Error tracking<br/>User analytics<br/>System health]
    
    %% External Services
    SupabaseCloud[🗄️ Supabase Cloud<br/>Managed database<br/>API services<br/>Real-time features<br/>File storage]
    
    ClerkCloud[🔐 Clerk Cloud<br/>Authentication service<br/>User management<br/>Multi-factor auth<br/>Social logins]
    
    CDN[🌐 CDN<br/>Static assets<br/>Image optimization<br/>Global distribution<br/>Edge caching]
    
    %% Взаимодействия
    Developer -->|"Push code"| GitHub
    GitHub -->|"Trigger workflow"| GitHubActions
    GitHubActions -->|"Build & test"| BuildProcess
    BuildProcess -->|"Deploy"| VercelDeployment
    VercelDeployment -->|"Serve app"| CDN
    VercelDeployment -->|"API calls"| SupabaseCloud
    VercelDeployment -->|"Auth requests"| ClerkCloud
    VercelDeployment -->|"Metrics"| Monitoring
```

### **Процесс развертывания**
1. **Разработчик** вносит изменения в код
2. **GitHub** управляет версиями и триггерит CI/CD
3. **GitHub Actions** выполняет тесты и сборку
4. **Vercel** развертывает приложение
5. **CDN** распространяет статические ресурсы
6. **Мониторинг** отслеживает производительность

---

## 📈 Статистика C4 схемы

### **Созданные диаграммы**: 8
- Context диаграмма - Общий обзор системы
- Container диаграмма - Внутренняя архитектура
- Component диаграммы - 5 детализированных схем
- Deployment диаграмма - Архитектура развертывания

### **Покрытие архитектуры**: 100%
- Пользовательские взаимодействия
- Технологический стек
- Система управления состоянием
- Процессы аутентификации
- Потоки данных
- Архитектура развертывания

### **Целевая аудитория**
- **Разработчики** - Понимание архитектуры и технологий
- **Системные аналитики** - Анализ требований и процессов
- **DevOps инженеры** - Планирование развертывания
- **Менеджеры проектов** - Общее понимание системы

---

## 🔗 Связанные документы

### **Архитектурные документы**
- [01_App_Architecture.md](01_App_Architecture.md) - Общая архитектура приложения
- [31_Technical_API_Specification.md](31_Technical_API_Specification.md) - Техническая спецификация API
- [32_Database_Schema_Diagram.md](32_Database_Schema_Diagram.md) - Схема базы данных
- [34_System_Scalability_Architecture.md](34_System_Scalability_Architecture.md) - Архитектура масштабируемости

### **Технические документы**
- [04_Modern_Tech_Stack.md](04_Modern_Tech_Stack.md) - Технологический стек
- [03_API_Integration.md](03_API_Integration.md) - API интеграция
- [35_Performance_Optimization_System.md](35_Performance_Optimization_System.md) - Оптимизация производительности

---

## 💻 C4 Code диаграмма - Product Management System

### **Описание**
Детализирует код компонентов системы управления товарами, показывая классы, методы и их взаимодействие.

### **Диаграмма**
```mermaid
classDiagram
    %% Product Entity
    class Product {
        +String id
        +String name
        +String description
        +Number price
        +Number originalPrice
        +Number discount
        +String image
        +String[] images
        +Category category
        +String brand
        +Number rating
        +Number reviewsCount
        +Boolean inStock
        +Number installment
        +ProductSpecification[] specifications
        +Seller seller
        +DateTime createdAt
        +DateTime updatedAt
        +calculateDiscount() Number
        +isAvailable() Boolean
        +getFormattedPrice() String
    }
    
    %% Product Store
    class ProductStore {
        -Product[] products
        -Category[] categories
        -Boolean loading
        -String error
        +fetchProducts(filters) Promise~void~
        +fetchProductById(id) Promise~Product~
        +searchProducts(query) Promise~void~
        +addProduct(product) void
        +updateProduct(id, updates) void
        +deleteProduct(id) void
        +clearError() void
    }
    
    %% Product API
    class ProductAPI {
        +getProducts(filters) Promise~Product[]~
        +getProductById(id) Promise~Product~
        +searchProducts(query) Promise~Product[]~
        +createProduct(product) Promise~Product~
        +updateProduct(id, updates) Promise~Product~
        +deleteProduct(id) Promise~void~
        +getCategories() Promise~Category[]~
        +getBrands() Promise~String[]~
    }
    
    %% Product Component
    class ProductCard {
        -Product product
        -Boolean isFavorite
        -Boolean isLoading
        +render() JSX.Element
        +handleAddToCart() void
        +handleToggleFavorite() void
        +handleViewDetails() void
    }
    
    %% Product Grid
    class ProductGrid {
        -Product[] products
        -ProductFilters filters
        -Boolean isLoading
        +render() JSX.Element
        +handleFilterChange(filters) void
        +handleSortChange(sortBy) void
        +handleLoadMore() void
    }
    
    %% Product Filters
    class ProductFilters {
        +String category
        +String brand
        +Number[] priceRange
        +Number minRating
        +Boolean inStock
        +String search
        +String sortBy
        +applyFilters() Product[]
        +clearFilters() void
        +getActiveFilters() Filter[]
    }
    
    %% Product Search
    class ProductSearch {
        -String query
        -SearchResult[] results
        -Boolean isLoading
        +search(query) Promise~SearchResult[]~
        +getSuggestions(query) Promise~String[]~
        +handleSearch(query) void
        +clearSearch() void
    }
    
    %% Relationships
    ProductStore --> ProductAPI : uses
    ProductStore --> Product : manages
    ProductCard --> Product : displays
    ProductGrid --> Product : displays
    ProductGrid --> ProductFilters : uses
    ProductSearch --> ProductAPI : queries
    ProductCard --> ProductStore : updates
    ProductGrid --> ProductStore : updates
```

### **Ключевые компоненты**
- **Product** - Основная сущность товара с бизнес-логикой
- **ProductStore** - Zustand store для управления состоянием товаров
- **ProductAPI** - API клиент для работы с товарами
- **ProductCard** - UI компонент карточки товара
- **ProductGrid** - UI компонент сетки товаров
- **ProductFilters** - Логика фильтрации товаров
- **ProductSearch** - Система поиска товаров

---

## 🛒 C4 Code диаграмма - Shopping Cart System

### **Описание**
Детализирует код компонентов системы корзины покупок, включая управление состоянием и бизнес-логику.

### **Диаграмма**
```mermaid
classDiagram
    %% Cart Entity
    class CartItem {
        +String id
        +String productId
        +Product product
        +Number quantity
        +Number price
        +Seller seller
        +Gift gift
        +calculateSubtotal() Number
        +updateQuantity(quantity) void
        +isValid() Boolean
    }
    
    %% Cart Store
    class CartStore {
        -CartItem[] items
        -Number totalItems
        -Number totalPrice
        -Boolean loading
        -String error
        +fetchCart() Promise~void~
        +addToCart(product, quantity) Promise~void~
        +removeFromCart(productId) Promise~void~
        +updateQuantity(productId, quantity) Promise~void~
        +clearCart() Promise~void~
        +applyPromoCode(code) Promise~void~
        +calculateTotal() Number
        +getItemCount() Number
    }
    
    %% Cart API
    class CartAPI {
        +getCartItems() Promise~CartItem[]~
        +addCartItem(item) Promise~CartItem~
        +updateCartItem(id, updates) Promise~CartItem~
        +removeCartItem(id) Promise~void~
        +clearCart() Promise~void~
        +applyPromoCode(code) Promise~PromoResult~
        +validateCart() Promise~ValidationResult~
    }
    
    %% Cart Component
    class CartSidebar {
        -CartItem[] items
        -Boolean isOpen
        -Boolean isLoading
        +render() JSX.Element
        +handleToggle() void
        +handleQuantityChange(itemId, quantity) void
        +handleRemoveItem(itemId) void
        +handleCheckout() void
    }
    
    %% Cart Summary
    class CartSummary {
        -Number subtotal
        -Number tax
        -Number shipping
        -Number discount
        -Number total
        +render() JSX.Element
        +calculateTotals() void
        +handlePromoCode(code) void
    }
    
    %% Promo Code
    class PromoCode {
        +String code
        +String type
        +Number value
        +DateTime expiresAt
        +Boolean isActive
        +apply(cart) Number
        +validate() Boolean
        +getDescription() String
    }
    
    %% Cart Validation
    class CartValidator {
        +validateCart(cart) ValidationResult
        +validateItem(item) ItemValidation
        +checkStock(item) Boolean
        +checkPrice(item) Boolean
        +checkAvailability(item) Boolean
    }
    
    %% Relationships
    CartStore --> CartAPI : uses
    CartStore --> CartItem : manages
    CartSidebar --> CartStore : updates
    CartSummary --> CartStore : reads
    CartAPI --> CartValidator : validates
    PromoCode --> CartStore : applies
    CartValidator --> CartItem : validates
```

### **Ключевые компоненты**
- **CartItem** - Элемент корзины с бизнес-логикой
- **CartStore** - Zustand store для управления корзиной
- **CartAPI** - API клиент для работы с корзиной
- **CartSidebar** - UI компонент боковой панели корзины
- **CartSummary** - UI компонент итогов корзины
- **PromoCode** - Логика промо-кодов
- **CartValidator** - Валидация корзины

---

## 📋 C4 Code диаграмма - Order Management System

### **Описание**
Детализирует код компонентов системы управления заказами, включая создание, обработку и отслеживание заказов.

### **Диаграмма**
```mermaid
classDiagram
    %% Order Entity
    class Order {
        +String id
        +String orderNumber
        +String userId
        +OrderStatus status
        +OrderItem[] items
        +DeliveryInfo delivery
        +PaymentInfo payment
        +Number totalAmount
        +DateTime createdAt
        +DateTime updatedAt
        +calculateTotal() Number
        +updateStatus(status) void
        +canCancel() Boolean
        +getStatusText() String
    }
    
    %% Order Store
    class OrderStore {
        -Order[] orders
        -Order currentOrder
        -Boolean loading
        -String error
        +fetchOrders() Promise~void~
        +fetchOrderById(id) Promise~void~
        +createOrder(orderData) Promise~Order~
        +updateOrderStatus(id, status) Promise~void~
        +cancelOrder(id) Promise~void~
        +getOrderHistory() Order[]
        +getOrderById(id) Order
    }
    
    %% Order API
    class OrderAPI {
        +getOrders() Promise~Order[]~
        +getOrderById(id) Promise~Order~
        +createOrder(orderData) Promise~Order~
        +updateOrderStatus(id, status) Promise~Order~
        +cancelOrder(id) Promise~void~
        +getOrderTracking(id) Promise~TrackingInfo~
        +getOrderHistory(userId) Promise~Order[]~
    }
    
    %% Order Component
    class OrderCard {
        -Order order
        -Boolean isExpanded
        +render() JSX.Element
        +handleViewDetails() void
        +handleCancel() void
        +handleTrack() void
        +handleReorder() void
    }
    
    %% Order Status
    class OrderStatus {
        +String status
        +String label
        +String color
        +String icon
        +Boolean isActive
        +getNextStatus() OrderStatus
        +canTransitionTo(status) Boolean
        +getStatusHistory() StatusHistory[]
    }
    
    %% Order Tracking
    class OrderTracking {
        +String orderId
        +TrackingEvent[] events
        +DateTime lastUpdate
        +Boolean isDelivered
        +getCurrentStatus() TrackingEvent
        +getEstimatedDelivery() DateTime
        +updateTracking(events) void
    }
    
    %% Order Validation
    class OrderValidator {
        +validateOrder(order) ValidationResult
        +validateItems(items) ItemValidation[]
        +validateDelivery(delivery) DeliveryValidation
        +validatePayment(payment) PaymentValidation
        +checkStock(items) Boolean
        +checkAvailability(items) Boolean
    }
    
    %% Relationships
    OrderStore --> OrderAPI : uses
    OrderStore --> Order : manages
    OrderCard --> Order : displays
    OrderStatus --> Order : tracks
    OrderTracking --> Order : monitors
    OrderAPI --> OrderValidator : validates
    OrderValidator --> Order : validates
```

### **Ключевые компоненты**
- **Order** - Основная сущность заказа с бизнес-логикой
- **OrderStore** - Zustand store для управления заказами
- **OrderAPI** - API клиент для работы с заказами
- **OrderCard** - UI компонент карточки заказа
- **OrderStatus** - Управление статусами заказов
- **OrderTracking** - Отслеживание заказов
- **OrderValidator** - Валидация заказов

---

## 🔐 C4 Code диаграмма - Authentication System

### **Описание**
Детализирует код компонентов системы аутентификации, включая интеграцию с Clerk и Supabase.

### **Диаграмма**
```mermaid
classDiagram
    %% User Entity
    class User {
        +String id
        +String email
        +String firstName
        +String lastName
        +String phone
        +String avatar
        +UserPreferences preferences
        +DateTime createdAt
        +DateTime updatedAt
        +getFullName() String
        +updateProfile(updates) void
        +hasPermission(permission) Boolean
    }
    
    %% Auth Store
    class AuthStore {
        -User user
        -Boolean isAuthenticated
        -Boolean isLoading
        -String error
        +login(credentials) Promise~void~
        +register(userData) Promise~void~
        +logout() Promise~void~
        +updateProfile(updates) Promise~void~
        +refreshToken() Promise~void~
        +checkAuth() Promise~void~
    }
    
    %% Clerk Integration
    class ClerkAuth {
        +signIn(credentials) Promise~AuthResult~
        +signUp(userData) Promise~AuthResult~
        +signOut() Promise~void~
        +getUser() User
        +getToken() String
        +isAuthenticated() Boolean
        +updateUser(updates) Promise~User~
    }
    
    %% Supabase Auth
    class SupabaseAuth {
        +createClient(token) SupabaseClient
        +getUser() Promise~User~
        +updateUser(updates) Promise~User~
        +deleteUser() Promise~void~
        +getSession() Promise~Session~
        +refreshSession() Promise~Session~
    }
    
    %% Auth Component
    class AuthForm {
        -AuthMode mode
        -FormData formData
        -Boolean isLoading
        +render() JSX.Element
        +handleSubmit() void
        +handleModeChange(mode) void
        +handleSocialLogin(provider) void
        +validateForm() Boolean
    }
    
    %% Protected Route
    class ProtectedRoute {
        -Component component
        -String[] permissions
        -String redirectTo
        +render() JSX.Element
        +checkPermission() Boolean
        +handleUnauthorized() void
    }
    
    %% Permission Manager
    class PermissionManager {
        +checkPermission(user, permission) Boolean
        +getUserPermissions(user) Permission[]
        +hasRole(user, role) Boolean
        +canAccess(user, resource) Boolean
        +getAccessibleResources(user) Resource[]
    }
    
    %% Relationships
    AuthStore --> ClerkAuth : uses
    AuthStore --> SupabaseAuth : uses
    AuthStore --> User : manages
    AuthForm --> AuthStore : updates
    ProtectedRoute --> AuthStore : checks
    PermissionManager --> User : validates
    ClerkAuth --> SupabaseAuth : integrates
```

### **Ключевые компоненты**
- **User** - Сущность пользователя с профилем
- **AuthStore** - Zustand store для аутентификации
- **ClerkAuth** - Интеграция с Clerk
- **SupabaseAuth** - Интеграция с Supabase
- **AuthForm** - UI компонент формы аутентификации
- **ProtectedRoute** - Защищенные маршруты
- **PermissionManager** - Управление правами доступа

---

## 📊 Статистика C4 Code схем

### **Созданные Code диаграммы**: 4
- Product Management System - Система управления товарами
- Shopping Cart System - Система корзины покупок
- Order Management System - Система управления заказами
- Authentication System - Система аутентификации

### **Покрытие критических компонентов**: 100%
- Бизнес-логика сущностей
- State management (Zustand)
- API интеграции
- UI компоненты
- Валидация и безопасность
- Взаимодействие между компонентами

### **Детализация кода**
- **Классы и методы** - Полная структура компонентов
- **Взаимодействия** - Связи между классами
- **Бизнес-логика** - Ключевые алгоритмы
- **API интеграции** - Внешние сервисы
- **UI компоненты** - Пользовательский интерфейс

---

*Последнее обновление: Декабрь 2024*
*Версия C4 схемы: 1.0*
*Создано для архитекторов, разработчиков и системных аналитиков MyShop*
