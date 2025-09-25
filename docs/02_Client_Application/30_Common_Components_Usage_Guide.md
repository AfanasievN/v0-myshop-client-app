# Руководство по использованию общих компонентов MyShop

## 🎯 Цель документа

Этот документ содержит рекомендации по использованию общих компонентов в веб-приложении MyShop. Цель - обеспечить консистентность, избежать дублирования кода и ускорить разработку.

---

## 📚 Справочные документы

### **Основной справочник**
- [29_Common_Components_Reference.md](29_Common_Components_Reference.md) - Полный справочник общих компонентов

### **Связанные документы**
- [01_App_Architecture.md](01_App_Architecture.md) - Архитектура приложения
- [05_Design_System.md](05_Design_System.md) - Дизайн-система
- [28_Design_Tokens_Reference.md](28_Design_Tokens_Reference.md) - Дизайн-токены

---

## 🧩 Общие компоненты по категориям

### **1. Навигационные компоненты**

#### **TopBar (Верхняя панель)**
```typescript
import { TopBar } from "@/shared/ui/header/TopBar"

// Использование
<TopBar />
```

**Используется на страницах:**
- ✅ [08_Homepage_Analysis.md](08_Homepage_Analysis.md) - Главная страница
- ✅ [12_Catalog_Page_Analysis.md](12_Catalog_Page_Analysis.md) - Каталог товаров
- ✅ [13_Store_Page_Analysis.md](13_Store_Page_Analysis.md) - Магазины
- ✅ [14_Promotions_Page_Analysis.md](14_Promotions_Page_Analysis.md) - Акции
- ✅ [16_Order_Placement_Page_Analysis.md](16_Order_Placement_Page_Analysis.md) - Оформление заказа
- ✅ [18_About_Us_Page_Analysis.md](18_About_Us_Page_Analysis.md) - О нас
- ✅ [19_My_Orders_Page_Analysis.md](19_My_Orders_Page_Analysis.md) - Мои заказы
- ✅ [20_Returns_Page_Analysis.md](20_Returns_Page_Analysis.md) - Возвраты
- ✅ [21_Delivery_Payment_Page_Analysis.md](21_Delivery_Payment_Page_Analysis.md) - Доставка и оплата

#### **Header (Основной заголовок)**
```typescript
import { Header } from "@/shared/ui/header/Header"

// Использование
<Header />
```

**Используется на страницах:**
- ✅ Все страницы веб-приложения

#### **Breadcrumbs (Хлебные крошки)**
```typescript
import { Breadcrumbs } from "@/shared/ui/navigation/Breadcrumbs"

// Использование
<Breadcrumbs items={[
  { label: "Главная", href: "/" },
  { label: "Каталог", href: "/catalog" },
  { label: "Смартфоны" }
]} />
```

**Используется на страницах:**
- ✅ [12_Catalog_Page_Analysis.md](12_Catalog_Page_Analysis.md) - Каталог товаров
- ✅ [13_Store_Page_Analysis.md](13_Store_Page_Analysis.md) - Магазины
- ✅ [14_Promotions_Page_Analysis.md](14_Promotions_Page_Analysis.md) - Акции
- ✅ [16_Order_Placement_Page_Analysis.md](16_Order_Placement_Page_Analysis.md) - Оформление заказа
- ✅ [18_About_Us_Page_Analysis.md](18_About_Us_Page_Analysis.md) - О нас
- ✅ [19_My_Orders_Page_Analysis.md](19_My_Orders_Page_Analysis.md) - Мои заказы
- ✅ [20_Returns_Page_Analysis.md](20_Returns_Page_Analysis.md) - Возвраты
- ✅ [21_Delivery_Payment_Page_Analysis.md](21_Delivery_Payment_Page_Analysis.md) - Доставка и оплата

### **2. Компоненты подвала**

#### **Footer (Основной подвал)**
```typescript
import { Footer } from "@/shared/ui/footer/Footer"

// Использование
<Footer />
```

**Используется на страницах:**
- ✅ Все страницы веб-приложения

### **3. Мобильные компоненты**

#### **MobileHeader (Мобильная шапка)**
```typescript
import { MobileHeader } from "@/shared/ui/header/MobileHeader"

// Использование
<MobileHeader 
  title="Смартфоны"
  showBack={true}
  onBack={() => router.back()}
/>
```

#### **MobileNavigation (Мобильная навигация)**
```typescript
import { MobileNavigation } from "@/shared/ui/navigation/MobileNavigation"

// Использование
<MobileNavigation />
```

**Используется на страницах:**
- ✅ Все мобильные версии страниц

### **4. Компоненты раскладки**

#### **PageLayout (Основная раскладка страницы)**
```typescript
import { PageLayout } from "@/shared/ui/layout/PageLayout"

// Использование
<PageLayout
  title="Смартфоны"
  showBack={true}
  onBack={() => router.back()}
  breadcrumbs={[
    { label: "Главная", href: "/" },
    { label: "Каталог", href: "/catalog" },
    { label: "Смартфоны" }
  ]}
>
  {/* Контент страницы */}
</PageLayout>
```

---

## 🔧 Общие хуки

### **useAuth (Аутентификация)**
```typescript
import { useAuth } from "@/shared/hooks/useAuth"

// Использование
const { isAuthenticated, user, signOut } = useAuth()
```

### **useCart (Корзина)**
```typescript
import { useCart } from "@/shared/hooks/useCart"

// Использование
const { items, totalItems, totalPrice, addToCart, removeFromCart } = useCart()
```

---

## 📋 Шаблоны использования

### **Шаблон 1: Стандартная страница**
```typescript
// pages/example/ExamplePage.tsx
import { PageLayout } from "@/shared/ui/layout/PageLayout"

export function ExamplePage() {
  return (
    <PageLayout
      breadcrumbs={[
        { label: "Главная", href: "/" },
        { label: "Пример" }
      ]}
    >
      {/* Контент страницы */}
    </PageLayout>
  )
}
```

### **Шаблон 2: Страница с мобильной навигацией**
```typescript
// pages/mobile-example/MobileExamplePage.tsx
import { PageLayout } from "@/shared/ui/layout/PageLayout"

export function MobileExamplePage() {
  return (
    <PageLayout
      title="Мобильный пример"
      showBack={true}
      onBack={() => router.back()}
    >
      {/* Контент страницы */}
    </PageLayout>
  )
}
```

### **Шаблон 3: Страница с кастомным заголовком**
```typescript
// pages/custom/CustomPage.tsx
import { PageLayout } from "@/shared/ui/layout/PageLayout"
import { Header } from "@/shared/ui/header/Header"

export function CustomPage() {
  return (
    <div>
      <Header />
      {/* Кастомный контент */}
    </div>
  )
}
```

---

## 🎨 Дизайн-система

### **Цветовая схема**
Все общие компоненты используют дизайн-токены из [28_Design_Tokens_Reference.md](28_Design_Tokens_Reference.md):

```css
/* Основные цвета */
--primary: #D7DF23;           /* Lime - основной бренд */
--secondary: #FF6700;         /* Orange - вторичный */
--accent: #FF0074;            /* Fuchsia - акцентный */

/* Семантические цвета */
--success: #27AE60;           /* Green - успех */
--warning: #FFF500;          /* Yellow - предупреждение */
--error: #FF5151;            /* Red - ошибка */
--info: #A0C5CA;             /* Light Blue - информация */

/* Нейтральные цвета */
--background: #FFFFFF;        /* White - фон */
--foreground: #262626;        /* Night - текст */
--muted: #F8F8F8;            /* Gray - приглушенный */
--border: #EFEFEF;           /* Gray Stroke - границы */
```

### **Компоненты shadcn/ui**
Все общие компоненты используют компоненты из shadcn/ui:
- `Button`, `Input`, `Card`, `Badge`, `Avatar`
- `Dialog`, `DropdownMenu`, `Sheet`, `Tabs`
- `Table`, `Form`, `Select`, `Checkbox`, `RadioGroup`
- `Accordion`, `Alert`, `Separator`, `Skeleton`

---

## 🚀 Рекомендации по разработке

### **Для Frontend разработчиков**

#### **1. Используйте PageLayout как основу**
```typescript
// ✅ Правильно
import { PageLayout } from "@/shared/ui/layout/PageLayout"

export function MyPage() {
  return (
    <PageLayout breadcrumbs={breadcrumbs}>
      {/* Контент */}
    </PageLayout>
  )
}

// ❌ Неправильно
export function MyPage() {
  return (
    <div>
      <TopBar />
      <Header />
      <Breadcrumbs />
      {/* Контент */}
      <Footer />
    </div>
  )
}
```

#### **2. Импортируйте общие компоненты**
```typescript
// ✅ Правильно
import { Header } from "@/shared/ui/header/Header"
import { Footer } from "@/shared/ui/footer/Footer"

// ❌ Неправильно
import { Header } from "@/widgets/header/ui/Header"
import { Footer } from "@/widgets/footer/ui/Footer"
```

#### **3. Используйте общие хуки**
```typescript
// ✅ Правильно
import { useAuth } from "@/shared/hooks/useAuth"
import { useCart } from "@/shared/hooks/useCart"

// ❌ Неправильно
import { useAuth } from "@/entities/user/hooks/useAuth"
import { useCart } from "@/entities/cart/hooks/useCart"
```

### **Для дизайнеров**

#### **1. Следуйте дизайн-системе**
- Используйте цвета из [28_Design_Tokens_Reference.md](28_Design_Tokens_Reference.md)
- Следуйте принципам из [05_Design_System.md](05_Design_System.md)
- Обеспечивайте консистентность с общими компонентами

#### **2. Адаптивный дизайн**
- Все общие компоненты адаптивны
- Используйте мобильные компоненты для маленьких экранов
- Тестируйте на разных устройствах

### **Для менеджеров**

#### **1. Преимущества общих компонентов**
- **Консистентность**: Единообразный UX на всех страницах
- **Скорость разработки**: Переиспользование готовых компонентов
- **Поддержка**: Централизованные обновления
- **Качество**: Протестированные компоненты

#### **2. Планирование**
- При создании новых страниц используйте общие компоненты
- Избегайте дублирования функциональности
- Планируйте обновления общих компонентов

---

## 📊 Статистика использования

### **Общие компоненты**: 9
- **Навигационные**: 3 (TopBar, Header, Breadcrumbs)
- **Подвал**: 1 (Footer)
- **Мобильные**: 2 (MobileHeader, MobileNavigation)
- **Раскладка**: 1 (PageLayout)
- **Хуки**: 2 (useAuth, useCart)

### **Покрытие страниц**: 100%
- **Все страницы** используют общие компоненты
- **Консистентность** обеспечена на всех уровнях
- **Дублирование** кода минимизировано

---

## 🔄 Обновления и версионирование

### **Версия 1.0** (Декабрь 2024)
- ✅ Создана система общих компонентов
- ✅ Унифицированы повторяющиеся элементы
- ✅ Создан справочник компонентов
- ✅ Обновлены существующие файлы

### **Планы на будущее**
- 🔄 Автоматическое обновление ссылок
- 🔄 Интерактивная документация
- 🔄 Тестирование компонентов
- 🔄 Оптимизация производительности

---

## 📞 Поддержка

### **Если у вас есть вопросы:**
1. Обратитесь к [29_Common_Components_Reference.md](29_Common_Components_Reference.md)
2. Проверьте примеры использования в этом документе
3. Изучите связанные документы

### **Если вы обнаружили проблемы:**
1. Проверьте актуальность импортов
2. Убедитесь, что компоненты существуют
3. Обратите внимание на версию документации

---

*Последнее обновление: Декабрь 2024*
*Версия руководства: 1.0*
*Создано для унификации общих компонентов MyShop*
