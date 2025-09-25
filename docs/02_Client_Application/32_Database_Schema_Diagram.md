# Схема базы данных и связей MyShop

## 📊 Обзор схемы

Этот документ содержит визуальную схему базы данных MyShop с описанием связей между таблицами, индексов и ограничений. Создан для системных аналитиков и разработчиков.

---

## 🗄️ Схема базы данных

### **Основные таблицы**
```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│     users       │    │   categories    │    │    stores       │
├─────────────────┤    ├─────────────────┤    ├─────────────────┤
│ id (UUID)       │    │ id (UUID)       │    │ id (UUID)       │
│ email (TEXT)    │    │ name (TEXT)     │    │ name (TEXT)     │
│ first_name      │    │ slug (TEXT)     │    │ description     │
│ last_name       │    │ parent_id (FK)  │    │ logo (TEXT)     │
│ phone (TEXT)    │    │ icon (TEXT)     │    │ category (TEXT) │
│ avatar (TEXT)   │    │ created_at      │    │ rating (DEC)    │
│ preferences     │    └─────────────────┘    │ review_count    │
│ language        │                           │ product_count   │
│ created_at      │                           │ is_online       │
│ updated_at      │                           │ contact (JSON)  │
└─────────────────┘                           │ social_links   │
                                              │ created_at     │
                                              └─────────────────┘
```

### **Таблицы локализации**
```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   translations   │    │category_translations│  │product_translations│
├─────────────────┤    ├─────────────────┤    ├─────────────────┤
│ id (UUID)       │    │ id (UUID)       │    │ id (UUID)       │
│ key (TEXT)      │    │ category_id (FK)│    │ product_id (FK) │
│ language (TEXT) │    │ language (TEXT) │    │ language (TEXT) │
│ value (TEXT)    │    │ name (TEXT)     │    │ name (TEXT)     │
│ namespace (TEXT)│    │ description    │    │ description    │
│ created_at      │    │ created_at     │    │ created_at     │
│ updated_at      │    │ updated_at     │    │ updated_at     │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

### **Таблицы характеристик**
```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│spec_categories  │    │spec_types       │    │product_specs    │
├─────────────────┤    ├─────────────────┤    ├─────────────────┤
│ id (UUID)       │    │ id (UUID)       │    │ id (UUID)       │
│ name (TEXT)     │    │ name (TEXT)     │    │ product_id (FK) │
│ slug (TEXT)     │    │ slug (TEXT)     │    │ spec_type_id(FK)│
│ description     │    │ data_type (TEXT)│    │ value_text      │
│ parent_id (FK)  │    │ unit (TEXT)     │    │ value_number    │
│ created_at      │    │ required (BOOL) │    │ value_boolean   │
└─────────────────┘    │ category_id(FK)│    │ value_json      │
                       │ enum_values    │    │ unit (TEXT)     │
                       │ created_at     │    │ created_at      │
                       └─────────────────┘    │ updated_at      │
                                              └─────────────────┘
```

### **Товары и каталог**
```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│    products     │    │   cart_items    │    │  order_items    │
├─────────────────┤    ├─────────────────┤    ├─────────────────┤
│ id (UUID)       │    │ id (UUID)       │    │ id (UUID)       │
│ name (TEXT)     │    │ user_id (FK)    │    │ order_id (FK)   │
│ description     │    │ product_id (FK) │    │ product_id (FK) │
│ price (DECIMAL) │    │ quantity (INT)  │    │ quantity (INT)  │
│ original_price  │    │ price (DECIMAL) │    │ price (DECIMAL) │
│ discount (INT)  │    │ created_at      │    │ seller_id (FK)  │
│ image (TEXT)    │    │ updated_at      │    └─────────────────┘
│ images (JSON)   │    └─────────────────┘
│ category_id (FK)│
│ brand (TEXT)    │
│ rating (DECIMAL)│
│ reviews_count   │
│ in_stock (BOOL) │
│ installment     │
│ specifications  │
│ seller_id (FK)  │
│ created_at      │
│ updated_at      │
└─────────────────┘
```

### **Заказы и платежи**
```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│     orders      │    │    addresses    │    │    returns      │
├─────────────────┤    ├─────────────────┤    ├─────────────────┤
│ id (UUID)       │    │ id (UUID)       │    │ id (UUID)       │
│ order_number    │    │ user_id (FK)    │    │ order_id (FK)   │
│ user_id (FK)    │    │ type (TEXT)     │    │ user_id (FK)   │
│ status (TEXT)  │    │ street (TEXT)   │    │ status (TEXT)  │
│ total_amount    │    │ city (TEXT)     │    │ reason (TEXT)  │
│ delivery_info   │    │ region (TEXT)   │    │ description    │
│ payment_info    │    │ postal_code    │    │ items (JSON)   │
│ created_at      │    │ country (TEXT)  │    │ created_at     │
│ updated_at      │    │ is_default     │    │ updated_at     │
└─────────────────┘    │ coordinates    │    └─────────────────┘
                       │ created_at     │
                       └─────────────────┘
```

### **Отзывы и акции**
```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│     reviews     │    │   promotions    │    │  user_favorites │
├─────────────────┤    ├─────────────────┤    ├─────────────────┤
│ id (UUID)       │    │ id (UUID)       │    │ id (UUID)       │
│ product_id (FK) │    │ title (TEXT)    │    │ user_id (FK)    │
│ user_id (FK)    │    │ description     │    │ product_id (FK) │
│ rating (INT)    │    │ image (TEXT)    │    │ created_at      │
│ title (TEXT)    │    │ discount_pct    │    └─────────────────┘
│ comment (TEXT)  │    │ start_date      │
│ pros (TEXT)     │    │ end_date        │
│ cons (TEXT)     │    │ is_active       │
│ photos (JSON)   │    │ created_at      │
│ is_verified     │    └─────────────────┘
│ helpful_count   │
│ created_at      │
│ updated_at      │
└─────────────────┘
```

---

## 🔗 Связи между таблицами

### **Основные связи**
```
users (1) ──── (N) cart_items
users (1) ──── (N) orders
users (1) ──── (N) addresses
users (1) ──── (N) reviews
users (1) ──── (N) returns
users (1) ──── (N) user_favorites

categories (1) ──── (N) products
categories (1) ──── (N) categories (self-reference)

stores (1) ──── (N) products
stores (1) ──── (N) order_items

products (1) ──── (N) cart_items
products (1) ──── (N) order_items
products (1) ──── (N) reviews
products (1) ──── (N) user_favorites

orders (1) ──── (N) order_items
orders (1) ──── (N) returns
```

### **Схема связей**
```
                    ┌─────────────┐
                    │    users    │
                    └─────────────┘
                           │
        ┌──────────────────┼──────────────────┐
        │                  │                  │
   ┌─────────┐        ┌─────────┐        ┌─────────┐
   │cart_items│        │ orders  │        │addresses│
   └─────────┘        └─────────┘        └─────────┘
        │                  │
        │                  │
   ┌─────────┐        ┌─────────┐
   │products │        │order_items│
   └─────────┘        └─────────┘
        │
   ┌─────────┐
   │categories│
   └─────────┘
```

---

## 📋 Индексы и ограничения

### **Первичные ключи**
```sql
-- Все таблицы имеют UUID первичные ключи
ALTER TABLE users ADD CONSTRAINT pk_users PRIMARY KEY (id);
ALTER TABLE products ADD CONSTRAINT pk_products PRIMARY KEY (id);
ALTER TABLE orders ADD CONSTRAINT pk_orders PRIMARY KEY (id);
-- ... и так далее для всех таблиц
```

### **Внешние ключи**
```sql
-- Связи с пользователями
ALTER TABLE cart_items ADD CONSTRAINT fk_cart_items_user 
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE;

ALTER TABLE orders ADD CONSTRAINT fk_orders_user 
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE;

-- Связи с товарами
ALTER TABLE cart_items ADD CONSTRAINT fk_cart_items_product 
  FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE;

ALTER TABLE products ADD CONSTRAINT fk_products_category 
  FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE SET NULL;

-- Связи с заказами
ALTER TABLE order_items ADD CONSTRAINT fk_order_items_order 
  FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE;

ALTER TABLE order_items ADD CONSTRAINT fk_order_items_product 
  FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE;
```

### **Уникальные ограничения**
```sql
-- Уникальные поля
ALTER TABLE users ADD CONSTRAINT uk_users_email UNIQUE (email);
ALTER TABLE orders ADD CONSTRAINT uk_orders_number UNIQUE (order_number);
ALTER TABLE categories ADD CONSTRAINT uk_categories_slug UNIQUE (slug);
```

### **Индексы для производительности**
```sql
-- Индексы для поиска
CREATE INDEX idx_products_name ON products USING gin(to_tsvector('english', name));
CREATE INDEX idx_products_brand ON products (brand);
CREATE INDEX idx_products_price ON products (price);
CREATE INDEX idx_products_category ON products (category_id);

-- Индексы для фильтрации
CREATE INDEX idx_products_in_stock ON products (in_stock) WHERE in_stock = true;
CREATE INDEX idx_products_rating ON products (rating) WHERE rating > 0;

-- Индексы для пользовательских данных
CREATE INDEX idx_cart_items_user ON cart_items (user_id);
CREATE INDEX idx_orders_user ON orders (user_id);
CREATE INDEX idx_orders_status ON orders (status);
CREATE INDEX idx_orders_created_at ON orders (created_at DESC);

-- Индексы для отзывов
CREATE INDEX idx_reviews_product ON reviews (product_id);
CREATE INDEX idx_reviews_user ON reviews (user_id);
CREATE INDEX idx_reviews_rating ON reviews (rating);
```

---

## 🔒 Row Level Security (RLS)

### **Политики безопасности**
```sql
-- Пользователи могут видеть только свои данные
CREATE POLICY "Users can view own profile" ON users
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON users
  FOR UPDATE USING (auth.uid() = id);

-- Корзина пользователя
CREATE POLICY "Users can view own cart" ON cart_items
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can manage own cart" ON cart_items
  FOR ALL USING (auth.uid() = user_id);

-- Заказы пользователя
CREATE POLICY "Users can view own orders" ON orders
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can create own orders" ON orders
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Отзывы пользователя
CREATE POLICY "Users can view all reviews" ON reviews
  FOR SELECT USING (true);

CREATE POLICY "Users can create own reviews" ON reviews
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own reviews" ON reviews
  FOR UPDATE USING (auth.uid() = user_id);

-- Возвраты пользователя
CREATE POLICY "Users can view own returns" ON returns
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can create own returns" ON returns
  FOR INSERT WITH CHECK (auth.uid() = user_id);
```

---

## 📊 Статистика базы данных

### **Таблицы**: 10
- `users` - Пользователи
- `categories` - Категории товаров
- `products` - Товары
- `stores` - Магазины
- `cart_items` - Элементы корзины
- `orders` - Заказы
- `order_items` - Элементы заказа
- `addresses` - Адреса пользователей
- `reviews` - Отзывы
- `returns` - Возвраты
- `promotions` - Акции
- `user_favorites` - Избранное

### **Связи**: 15+
### **Индексы**: 20+
### **RLS политики**: 15+

---

## 🔄 Миграции базы данных

### **Создание таблиц**
```sql
-- Создание всех таблиц
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Пользователи
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email TEXT UNIQUE NOT NULL,
  first_name TEXT,
  last_name TEXT,
  phone TEXT,
  avatar TEXT,
  preferences JSONB DEFAULT '{}',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Категории
CREATE TABLE categories (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  parent_id UUID REFERENCES categories(id),
  icon TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ... остальные таблицы
```

### **Обновление схемы**
```sql
-- Добавление новых полей
ALTER TABLE products ADD COLUMN installment DECIMAL(10,2);
ALTER TABLE users ADD COLUMN preferences JSONB DEFAULT '{}';

-- Создание новых индексов
CREATE INDEX CONCURRENTLY idx_products_installment ON products (installment);
CREATE INDEX CONCURRENTLY idx_users_preferences ON users USING gin (preferences);
```

---

## 🔗 Связанные документы

### **Техническая спецификация**
- [31_Technical_API_Specification.md](31_Technical_API_Specification.md) - Полная техническая спецификация API
- [33_Product_Specifications_System.md](33_Product_Specifications_System.md) - Система характеристик товаров
- [34_System_Scalability_Architecture.md](34_System_Scalability_Architecture.md) - Архитектура масштабируемости
- [35_Performance_Optimization_System.md](35_Performance_Optimization_System.md) - Система оптимизации производительности

### **Архитектурные документы**
- [01_App_Architecture.md](01_App_Architecture.md) - Общая архитектура
- [03_API_Integration.md](03_API_Integration.md) - API интеграция
- [04_Modern_Tech_Stack.md](04_Modern_Tech_Stack.md) - Технологический стек

---

*Последнее обновление: Декабрь 2024*
*Версия схемы: 1.0*
*Создано для системных аналитиков и разработчиков MyShop*
