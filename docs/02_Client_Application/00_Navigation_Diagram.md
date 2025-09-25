# 🗺️ Диаграмма навигационной структуры MyShop

## Mermaid диаграмма навигации

```mermaid
graph TD
    A[🏠 Главная /] --> B[📋 Каталог /catalog]
    A --> C[🏪 Магазины /stores]
    A --> D[🎯 Акции /promotions]
    A --> E[👤 Профиль /profile]
    A --> F[🛒 Корзина /cart]
    
    B --> B1[📱 Электроника /catalog/electronics]
    B --> B2[👕 Одежда /catalog/clothing]
    B --> B3[🏠 Дом и сад /catalog/home-garden]
    B --> B4[🔍 Поиск /search]
    
    B1 --> B1a[📱 Смартфоны /catalog/electronics/smartphones]
    B1 --> B1b[💻 Ноутбуки /catalog/electronics/laptops]
    B1 --> B1c[📺 Телевизоры /catalog/electronics/tvs]
    
    B1a --> B1a1[🍎 Apple /catalog/electronics/smartphones/apple]
    B1a --> B1a2[📱 Samsung /catalog/electronics/smartphones/samsung]
    B1a --> B1a3[📱 Xiaomi /catalog/electronics/smartphones/xiaomi]
    
    B1a1 --> P1[📱 iPhone 15 Pro /product/electronics/smartphones/iphone-15-pro]
    B1a1 --> P2[📱 iPhone 14 /product/electronics/smartphones/iphone-14]
    
    B2 --> B2a[👔 Мужская одежда /catalog/clothing/mens]
    B2 --> B2b[👗 Женская одежда /catalog/clothing/womens]
    B2 --> B2c[👶 Детская одежда /catalog/clothing/kids]
    
    B2a --> B2a1[👕 Рубашки /catalog/clothing/mens/shirts]
    B2a --> B2a2[👖 Брюки /catalog/clothing/mens/pants]
    B2a --> B2a3[👟 Обувь /catalog/clothing/mens/shoes]
    
    C --> C1[🏪 Enter.md /store/enter-md]
    C --> C2[🏪 TechnoMarket /store/technomarket]
    C --> C3[🏪 Fashion Store /store/fashion-store]
    
    C1 --> C1a[📦 Товары Enter.md /store/enter-md/products]
    C1 --> C1b[⭐ Отзывы /store/enter-md/reviews]
    
    D --> D1[🔥 Черная пятница /promotions/black-friday]
    D --> D2[🎄 Новогодние скидки /promotions/new-year]
    D --> D3[💳 Скидки по категориям /promotions/category/electronics]
    
    E --> E1[📦 Мои заказы /profile/orders]
    E --> E2[❤️ Избранное /profile/favorites]
    E --> E3[🔄 Возвраты /profile/returns]
    E --> E4[⚙️ Настройки /profile/settings]
    
    E1 --> E1a[📋 Заказ #12345 /orders/ORD-12345]
    E1 --> E1b[📋 Заказ #12346 /orders/ORD-12346]
    
    E1a --> E1a1[📍 Отслеживание /orders/ORD-12345/tracking]
    E1a --> E1a2[🔄 Возврат /orders/ORD-12345/return]
    
    F --> F1[🛒 Корзина /cart]
    F --> F2[💳 Оформление /cart/checkout]
    F --> F3[🚚 Доставка /cart/checkout/shipping]
    F --> F4[💳 Оплата /cart/checkout/payment]
    F --> F5[✅ Подтверждение /cart/checkout/confirmation]
    
    P1 --> P1a[📝 Отзывы /product/electronics/smartphones/iphone-15-pro#reviews]
    P1 --> P1b[📋 Характеристики /product/electronics/smartphones/iphone-15-pro#specs]
    P1 --> P1c[📸 Галерея /product/electronics/smartphones/iphone-15-pro#gallery]
    
    style A fill:#e1f5fe
    style B fill:#f3e5f5
    style C fill:#e8f5e8
    style D fill:#fff3e0
    style E fill:#fce4ec
    style F fill:#f1f8e9
    style P1 fill:#ffebee
    style P2 fill:#ffebee
```

## Статичные маршруты

### 🏠 Основные страницы
- `/` - Главная страница
- `/about` - О нас
- `/delivery-payment` - Доставка и оплата
- `/return-policy` - Условия возврата
- `/contacts` - Контакты
- `/help` - Помощь

### 🔐 Аутентификация
- `/auth/login` - Вход
- `/auth/register` - Регистрация
- `/auth/forgot-password` - Восстановление пароля

### 👤 Пользовательские страницы
- `/profile` - Личный кабинет
- `/profile/orders` - Мои заказы
- `/profile/returns` - Возвраты
- `/profile/favorites` - Избранное
- `/profile/settings` - Настройки

### 🏪 Административные страницы
- `/admin` - Админ панель
- `/admin/dashboard` - Дашборд
- `/admin/products` - Управление товарами
- `/admin/orders` - Управление заказами
- `/admin/users` - Управление пользователями
- `/admin/analytics` - Аналитика

### 🏪 Продавцы
- `/merchant` - Панель продавца
- `/merchant/dashboard` - Дашборд продавца
- `/merchant/products` - Мои товары
- `/merchant/orders` - Заказы
- `/merchant/analytics` - Аналитика продаж

## Динамичные маршруты

### 📦 Каталог товаров
- `/catalog` - Главная страница каталога
- `/catalog/[category]` - Страница категории
- `/catalog/[category]/[subcategory]` - Подкатегория
- `/catalog/[category]/[subcategory]/[subsubcategory]` - Глубокая категория

### 📱 Товары
- `/product/[id]` - Страница товара по ID
- `/product/[slug]` - Страница товара по slug
- `/product/[category]/[product-slug]` - SEO-оптимизированный URL

### 🏪 Магазины
- `/stores` - Список всех магазинов
- `/store/[id]` - Страница магазина по ID
- `/store/[slug]` - Страница магазина по slug
- `/store/[slug]/products` - Товары магазина
- `/store/[slug]/reviews` - Отзывы о магазине

### 🛒 Корзина и заказы
- `/cart` - Корзина покупок
- `/cart/checkout` - Оформление заказа
- `/cart/checkout/shipping` - Выбор доставки
- `/cart/checkout/payment` - Выбор оплаты
- `/cart/checkout/confirmation` - Подтверждение заказа
- `/orders` - Список заказов
- `/orders/[id]` - Детали заказа
- `/orders/[id]/tracking` - Отслеживание заказа
- `/orders/[id]/return` - Возврат заказа

### 🎯 Акции и промо
- `/promotions` - Все акции
- `/promotions/[id]` - Конкретная акция
- `/promotions/category/[category]` - Акции по категории
- `/promotions/brand/[brand]` - Акции бренда

### 🔍 Поиск и фильтрация
- `/search?q=...` - Поиск товаров
- `/catalog/[category]?filters=...` - Категория с фильтрами
- `/catalog/brands/[brand]` - Товары бренда
- `/catalog/sale` - Товары со скидками
- `/catalog/new` - Новинки
- `/catalog/popular` - Популярные товары

## Примеры URL

### Категории
```
/catalog/electronics - Электроника
/catalog/electronics/smartphones - Смартфоны
/catalog/electronics/smartphones/apple - iPhone
/catalog/clothing - Одежда
/catalog/clothing/mens - Мужская одежда
/catalog/clothing/mens/shirts - Рубашки
```

### Товары
```
/product/12345 - По ID
/product/iphone-11-pro-max-256gb - По slug
/product/electronics/smartphones/iphone-11-pro-max-256gb - SEO URL
```

### Магазины
```
/stores - Все магазины
/store/123 - Магазин по ID
/store/enter-md - Магазин Enter.md
/store/enter-md/products - Товары Enter.md
```

### Заказы
```
/orders - Мои заказы
/orders/ORD-12345 - Заказ ORD-12345
/orders/ORD-12345/tracking - Отслеживание
```

### Акции
```
/promotions - Все акции
/promotions/black-friday-2024 - Черная пятница
/promotions/category/electronics - Акции электроники
/promotions/brand/apple - Акции Apple
```

### Поиск с фильтрами
```
/search?q=iphone - Поиск по запросу
/search?q=iphone&category=electronics - Поиск в категории
/catalog/electronics?brand=apple&price_min=1000&price_max=5000 - Фильтры
```

## Навигационные компоненты

### 🧭 Хлебные крошки
```
Главная > Каталог > Электроника > Смартфоны > Apple > iPhone 15 Pro
```

### 📱 Мобильная навигация
- Нижняя панель: Главная, Каталог, Корзина, Избранное, Профиль
- Гамбургер меню: Каталог, Магазины, Акции, Помощь

### 🖥️ Десктопная навигация
- Главное меню: Каталог, Магазины, Акции, Помощь
- Выпадающие меню категорий
- Поисковая строка
- Иконки: Профиль, Избранное, Корзина

---

*Диаграмма навигационной структуры MyShop*
*Версия: 1.0*
*Создано: Декабрь 2024*
