# Анализ страницы "Мои заказы в личном кабинете"

## Обзор страницы

**Страница "Мои заказы"** представляет собой раздел личного кабинета пользователя на маркетплейсе "my shop", где отображается история всех заказов пользователя с возможностью просмотра деталей, отслеживания статуса и управления заказами.

## Связанные документы

### 🏗️ **Архитектура**
- [Архитектура приложения](01_App_Architecture.md) - Общая архитектура и FSD
- [Структура веб-приложения](06_Web_Application_Structure.md) - Навигационная структура
- [API интеграция](03_API_Integration.md) - Backend интеграция

### 🔗 **Связанные страницы**
- [Авторизация](15_Auth_Popup_Analysis.md) - Вход в личный кабинет
- [Оформление заказа](16_Order_Placement_Page_Analysis.md) - Создание новых заказов
- [Возвраты](20_Returns_Page_Analysis.md) - Управление возвратами
- [Доставка и оплата](21_Delivery_Payment_Page_Analysis.md) - Условия доставки

### 🛍️ **Пользовательские сценарии**
- [Условия возврата](17_Return_Policy_Page_Analysis.md) - Политика возврата
- [О нас](18_About_Us_Page_Analysis.md) - Контакты службы поддержки

## Структура страницы

### 🖥️ **Десктопная версия**

#### **1. Заголовок страницы**
- **Заголовок**: "Мои заказы"
- **Навигация**: Хлебные крошки "Главная > Личный кабинет > Мои заказы"

#### **2. Фильтры и поиск**
- **Поле поиска**: "Поиск по заказам" с плейсхолдером
- **Фильтры**: 
  - Статус заказа (Все, Ожидает оплаты, В обработке, Отправлен, Доставлен, Отменен)
  - Период (Все время, За последний месяц, За последние 3 месяца, За последний год)
  - Способ получения (Все, Самовывоз, Доставка)

#### **3. Список заказов**
- **Заказ #12345** (от 15.01.2024)
  - Статус: "Доставлен"
  - Количество товаров: 3 товара
  - Сумма: 1 250 MDL
  - Кнопки: "Повторить заказ", "Оставить отзыв", "Вернуть товар"
  - Детали заказа: Список товаров с изображениями, названиями, количеством и ценами

- **Заказ #12344** (от 10.01.2024)
  - Статус: "Отправлен"
  - Количество товаров: 2 товара
  - Сумма: 890 MDL
  - Кнопки: "Отследить заказ", "Связаться с продавцом"
  - Детали заказа: Список товаров с изображениями, названиями, количеством и ценами

- **Заказ #12343** (от 05.01.2024)
  - Статус: "В обработке"
  - Количество товаров: 1 товар
  - Сумма: 450 MDL
  - Кнопки: "Отменить заказ", "Связаться с продавцом"
  - Детали заказа: Список товаров с изображениями, названиями, количеством и ценами

#### **4. Пагинация**
- Показано 1-10 из 25 заказов
- Кнопки навигации: "Предыдущая", "1", "2", "3", "Следующая"

### 📱 **Мобильная версия**

#### **1. Заголовок**
- **Заголовок**: "Мои заказы"
- **Кнопка назад**: Стрелка влево

#### **2. Фильтры**
- **Выпадающий список**: "Все заказы" (по умолчанию)
- **Фильтры**: Статус, Период, Способ получения (аналогично десктопной версии)

#### **3. Список заказов**
- **Заказ #12345** (от 15.01.2024)
  - Статус: "Доставлен" (зеленый индикатор)
  - Количество товаров: 3 товара
  - Сумма: 1 250 MDL
  - Кнопки: "Повторить заказ", "Оставить отзыв", "Вернуть товар"
  - Детали заказа: Список товаров с изображениями, названиями, количеством и ценами

- **Заказ #12344** (от 10.01.2024)
  - Статус: "Отправлен" (синий индикатор)
  - Количество товаров: 2 товара
  - Сумма: 890 MDL
  - Кнопки: "Отследить заказ", "Связаться с продавцом"
  - Детали заказа: Список товаров с изображениями, названиями, количеством и ценами

- **Заказ #12343** (от 05.01.2024)
  - Статус: "В обработке" (желтый индикатор)
  - Количество товаров: 1 товар
  - Сумма: 450 MDL
  - Кнопки: "Отменить заказ", "Связаться с продавцом"
  - Детали заказа: Список товаров с изображениями, названиями, количеством и ценами

#### **4. Пагинация**
- Показано 1-10 из 25 заказов
- Кнопки навигации: "Предыдущая", "1", "2", "3", "Следующая"

## Дизайн и UI элементы

### **Общий стиль**
- **Цветовая палитра**: Чистый белый фон с серыми акцентами
- **Типографика**: Четкие, легко читаемые шрифты
- **Карточки заказов**: Белые карточки с тенями для разделения
- **Статусы заказов**: Цветовые индикаторы (зеленый - доставлен, синий - отправлен, желтый - в обработке)

### **Интерактивные элементы**
- **Кнопки действий**: Различные кнопки в зависимости от статуса заказа
- **Фильтры**: Выпадающие списки и чекбоксы для фильтрации
- **Поиск**: Поле ввода для поиска по заказам
- **Пагинация**: Навигация по страницам заказов

### **Адаптивность**
- **Десктоп**: Полная информация с боковыми фильтрами
- **Мобильная**: Компактное отображение с выпадающими фильтрами

## FSD Архитектура

### **App Layer**
- `App/Providers`: Глобальные провайдеры для аутентификации и управления состоянием заказов
- `App/Routing`: Маршруты для страницы "Мои заказы"

### **Pages Layer**
- `Pages/MyOrdersPage`: Основная страница с историей заказов пользователя

### **Widgets Layer**
- `Widgets/OrdersList`: Виджет для отображения списка заказов
- `Widgets/OrderFilters`: Виджет для фильтрации заказов
- `Widgets/OrderSearch`: Виджет для поиска по заказам
- `Widgets/OrdersPagination`: Виджет для пагинации заказов

### **Features Layer**
- `Features/OrderDetails`: Фича для просмотра деталей заказа
- `Features/OrderTracking`: Фича для отслеживания заказа
- `Features/OrderRepeat`: Фича для повторения заказа
- `Features/OrderCancel`: Фича для отмены заказа
- `Features/OrderReturn`: Фича для возврата товара
- `Features/OrderReview`: Фича для оставления отзыва
- `Features/OrderFilter`: Фича для фильтрации заказов
- `Features/OrderSearch`: Фича для поиска по заказам

### **Entities Layer**
- `Entities/Order`: Модель заказа и связанные с ней данные
- `Entities/OrderItem`: Сущность для товара в заказе
- `Entities/OrderStatus`: Сущность для статуса заказа
- `Entities/OrderFilter`: Сущность для фильтров заказов

### **Shared Layer**
- `Shared/UI/OrderCard`: Переиспользуемый компонент карточки заказа
- `Shared/UI/StatusBadge`: Компонент для отображения статуса заказа
- `Shared/UI/FilterDropdown`: Компонент для выпадающих фильтров
- `Shared/UI/SearchInput`: Компонент для поиска
- `Shared/UI/Pagination`: Компонент для пагинации
- `Shared/UI/Button`: Переиспользуемые компоненты кнопок
- `Shared/Utils/DateFormatter`: Утилиты для форматирования дат
- `Shared/Utils/PriceFormatter`: Утилиты для форматирования цен
- `Shared/API/Orders`: API-сервисы для работы с заказами

## Функциональность

### **Основные функции**
- **Просмотр истории заказов**: Отображение всех заказов пользователя с деталями
- **Фильтрация заказов**: По статусу, периоду, способу получения
- **Поиск по заказам**: Поиск по номеру заказа или товарам
- **Просмотр деталей заказа**: Подробная информация о каждом заказе
- **Отслеживание заказа**: Для заказов в статусе "Отправлен"
- **Повторение заказа**: Возможность повторить предыдущий заказ
- **Отмена заказа**: Для заказов в статусе "В обработке"
- **Возврат товара**: Для доставленных заказов
- **Оставление отзыва**: Для доставленных заказов

### **Статусы заказов**
- **Ожидает оплаты**: Заказ создан, ожидает оплаты
- **В обработке**: Заказ оплачен, обрабатывается продавцом
- **Отправлен**: Заказ отправлен, можно отслеживать
- **Доставлен**: Заказ доставлен, можно оставить отзыв или вернуть товар
- **Отменен**: Заказ отменен

### **Действия по статусам**
- **Ожидает оплаты**: "Оплатить", "Отменить заказ"
- **В обработке**: "Отменить заказ", "Связаться с продавцом"
- **Отправлен**: "Отследить заказ", "Связаться с продавцом"
- **Доставлен**: "Повторить заказ", "Оставить отзыв", "Вернуть товар"
- **Отменен**: "Повторить заказ"

## Интеграция

### **Backend API**
- **GET /api/orders**: Получение списка заказов пользователя
- **GET /api/orders/:id**: Получение деталей конкретного заказа
- **POST /api/orders/:id/cancel**: Отмена заказа
- **POST /api/orders/:id/repeat**: Повторение заказа
- **POST /api/orders/:id/return**: Инициация возврата товара
- **POST /api/orders/:id/review**: Оставление отзыва

### **State Management**
- **Zustand/Redux**: Для управления состоянием заказов, фильтров, поиска
- **React Query/SWR**: Для кэширования и синхронизации данных заказов

### **Form Management**
- **Formik/React Hook Form**: Для управления формами фильтрации и поиска
- **Yup/Zod**: Для валидации форм

## Пользовательские сценарии

### **1. Просмотр истории заказов**
1. Пользователь заходит в "Личный кабинет"
2. Переходит в раздел "Мои заказы"
3. Видит список всех своих заказов
4. Может фильтровать по статусу, периоду, способу получения

### **2. Поиск конкретного заказа**
1. Пользователь вводит номер заказа в поле поиска
2. Система отображает найденный заказ
3. Пользователь может просмотреть детали заказа

### **3. Отслеживание заказа**
1. Пользователь находит заказ в статусе "Отправлен"
2. Нажимает "Отследить заказ"
3. Переходит на страницу отслеживания с информацией о доставке

### **4. Повторение заказа**
1. Пользователь находит доставленный заказ
2. Нажимает "Повторить заказ"
3. Товары добавляются в корзину
4. Пользователь переходит к оформлению заказа

### **5. Возврат товара**
1. Пользователь находит доставленный заказ
2. Нажимает "Вернуть товар"
3. Выбирает товары для возврата
4. Указывает причину возврата
5. Отправляет заявку на возврат

## UX соображения

### **Удобство использования**
- **Четкая визуализация статусов**: Цветовые индикаторы для быстрого понимания статуса заказа
- **Интуитивные действия**: Кнопки действий соответствуют статусу заказа
- **Быстрый доступ к информации**: Все необходимые данные отображаются на карточке заказа
- **Эффективная фильтрация**: Множественные фильтры для быстрого поиска нужных заказов

### **Производительность**
- **Ленивая загрузка**: Загрузка заказов по мере необходимости
- **Кэширование**: Кэширование данных заказов для быстрого доступа
- **Оптимизация изображений**: Оптимизированные изображения товаров

### **Адаптивность**
- **Мобильная версия**: Оптимизированное отображение для мобильных устройств
- **Десктопная версия**: Расширенная функциональность для больших экранов
- **Единообразный опыт**: Консистентный UX на всех устройствах

## shadcn/ui компоненты для "Мои заказы"

### Таблица заказов с shadcn/ui
```typescript
// features/orders-table/ui/OrdersTable.tsx
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/card"
import { Button } from "@/shared/ui/button"
import { Badge } from "@/shared/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/shared/ui/table"
import { Avatar, AvatarFallback, AvatarImage } from "@/shared/ui/avatar"
import { 
  Package, 
  Truck, 
  CheckCircle, 
  Clock, 
  XCircle, 
  RotateCcw,
  MessageCircle,
  Eye,
  Repeat
} from "lucide-react"
import { useOrderStore } from "@/entities/order/store"
import { useState } from "react"

interface Order {
  id: string
  orderNumber: string
  date: string
  status: 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled'
  items: OrderItem[]
  totalAmount: number
  deliveryMethod: 'courier' | 'pickup'
}

interface OrderItem {
  id: string
  name: string
  image: string
  quantity: number
  price: number
  seller: {
    name: string
    logo?: string
  }
}

const statusConfig = {
  pending: { label: 'Ожидает оплаты', color: 'bg-yellow-100 text-yellow-800', icon: Clock },
  confirmed: { label: 'Подтвержден', color: 'bg-blue-100 text-blue-800', icon: CheckCircle },
  processing: { label: 'В обработке', color: 'bg-orange-100 text-orange-800', icon: Package },
  shipped: { label: 'Отправлен', color: 'bg-purple-100 text-purple-800', icon: Truck },
  delivered: { label: 'Доставлен', color: 'bg-green-100 text-green-800', icon: CheckCircle },
  cancelled: { label: 'Отменен', color: 'bg-red-100 text-red-800', icon: XCircle }
}

export function OrdersTable() {
  const { orders, loading, fetchOrders } = useOrderStore()
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null)

  const getStatusIcon = (status: Order['status']) => {
    const IconComponent = statusConfig[status].icon
    return <IconComponent className="w-4 h-4" />
  }

  const getStatusBadge = (status: Order['status']) => {
    const config = statusConfig[status]
    return (
      <Badge className={`${config.color} flex items-center space-x-1`}>
        {getStatusIcon(status)}
        <span>{config.label}</span>
      </Badge>
    )
  }

  const getActionButtons = (order: Order) => {
    const buttons = []
    
    switch (order.status) {
      case 'pending':
        buttons.push(
          <Button key="cancel" variant="outline" size="sm">
            Отменить заказ
          </Button>
        )
        break
      case 'processing':
        buttons.push(
          <Button key="cancel" variant="outline" size="sm">
            Отменить заказ
          </Button>
        )
        break
      case 'shipped':
        buttons.push(
          <Button key="track" variant="outline" size="sm">
            <Truck className="w-4 h-4 mr-1" />
            Отследить заказ
          </Button>
        )
        break
      case 'delivered':
        buttons.push(
          <Button key="repeat" variant="outline" size="sm">
            <Repeat className="w-4 h-4 mr-1" />
            Повторить заказ
          </Button>
        )
        buttons.push(
          <Button key="review" variant="outline" size="sm">
            Оставить отзыв
          </Button>
        )
        buttons.push(
          <Button key="return" variant="outline" size="sm">
            <RotateCcw className="w-4 h-4 mr-1" />
            Вернуть товар
          </Button>
        )
        break
    }
    
    buttons.push(
      <Button key="contact" variant="outline" size="sm">
        <MessageCircle className="w-4 h-4 mr-1" />
        Связаться с продавцом
      </Button>
    )
    
    return buttons
  }

  if (loading) {
    return <OrdersTableSkeleton />
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Мои заказы</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Заказ</TableHead>
              <TableHead>Статус</TableHead>
              <TableHead>Товары</TableHead>
              <TableHead>Сумма</TableHead>
              <TableHead>Действия</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {orders.map((order) => (
              <TableRow key={order.id}>
                <TableCell>
                  <div className="space-y-1">
                    <p className="font-medium">#{order.orderNumber}</p>
                    <p className="text-sm text-muted-foreground">{order.date}</p>
                  </div>
                </TableCell>
                
                <TableCell>
                  {getStatusBadge(order.status)}
                </TableCell>
                
                <TableCell>
                  <div className="flex items-center space-x-2">
                    <div className="flex -space-x-1">
                      {order.items.slice(0, 3).map((item, index) => (
                        <Avatar key={item.id} className="w-8 h-8 border-2 border-white">
                          <AvatarImage src={item.image} alt={item.name} />
                          <AvatarFallback className="text-xs">
                            {item.name.charAt(0)}
                          </AvatarFallback>
                        </Avatar>
                      ))}
                      {order.items.length > 3 && (
                        <div className="w-8 h-8 bg-muted rounded-full flex items-center justify-center text-xs font-medium">
                          +{order.items.length - 3}
                        </div>
                      )}
                    </div>
                    <span className="text-sm text-muted-foreground">
                      {order.items.length} товар{order.items.length > 1 ? 'ов' : ''}
                    </span>
                  </div>
                </TableCell>
                
                <TableCell>
                  <span className="font-medium">{order.totalAmount} MDL</span>
                </TableCell>
                
                <TableCell>
                  <div className="flex space-x-2">
                    {getActionButtons(order)}
                    <Button 
                      variant="ghost" 
                      size="sm"
                      onClick={() => setSelectedOrder(order)}
                    >
                      <Eye className="w-4 h-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
```

### Фильтры заказов с shadcn/ui
```typescript
// features/orders-filters/ui/OrdersFilters.tsx
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/card"
import { Button } from "@/shared/ui/button"
import { Input } from "@/shared/ui/input"
import { Label } from "@/shared/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/shared/ui/select"
import { Search, Filter } from "lucide-react"
import { useState } from "react"

interface OrdersFiltersProps {
  onFiltersChange: (filters: OrderFilters) => void
}

interface OrderFilters {
  search: string
  status: string
  period: string
  deliveryMethod: string
}

export function OrdersFilters({ onFiltersChange }: OrdersFiltersProps) {
  const [filters, setFilters] = useState<OrderFilters>({
    search: '',
    status: 'all',
    period: 'all',
    deliveryMethod: 'all'
  })

  const handleFilterChange = (key: keyof OrderFilters, value: string) => {
    const newFilters = { ...filters, [key]: value }
    setFilters(newFilters)
    onFiltersChange(newFilters)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Filter className="w-5 h-5" />
          <span>Фильтры заказов</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Поиск */}
        <div className="space-y-2">
          <Label htmlFor="search">Поиск по заказам</Label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              id="search"
              placeholder="Введите номер заказа или название товара"
              value={filters.search}
              onChange={(e) => handleFilterChange('search', e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {/* Статус заказа */}
        <div className="space-y-2">
          <Label>Статус заказа</Label>
          <Select value={filters.status} onValueChange={(value) => handleFilterChange('status', value)}>
            <SelectTrigger>
              <SelectValue placeholder="Выберите статус" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Все</SelectItem>
              <SelectItem value="pending">Ожидает оплаты</SelectItem>
              <SelectItem value="confirmed">Подтвержден</SelectItem>
              <SelectItem value="processing">В обработке</SelectItem>
              <SelectItem value="shipped">Отправлен</SelectItem>
              <SelectItem value="delivered">Доставлен</SelectItem>
              <SelectItem value="cancelled">Отменен</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Период */}
        <div className="space-y-2">
          <Label>Период</Label>
          <Select value={filters.period} onValueChange={(value) => handleFilterChange('period', value)}>
            <SelectTrigger>
              <SelectValue placeholder="Выберите период" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Все время</SelectItem>
              <SelectItem value="month">За последний месяц</SelectItem>
              <SelectItem value="quarter">За последние 3 месяца</SelectItem>
              <SelectItem value="year">За последний год</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Способ получения */}
        <div className="space-y-2">
          <Label>Способ получения</Label>
          <Select value={filters.deliveryMethod} onValueChange={(value) => handleFilterChange('deliveryMethod', value)}>
            <SelectTrigger>
              <SelectValue placeholder="Выберите способ получения" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Все</SelectItem>
              <SelectItem value="pickup">Самовывоз</SelectItem>
              <SelectItem value="courier">Доставка</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Кнопка сброса */}
        <Button 
          variant="outline" 
          className="w-full"
          onClick={() => {
            const resetFilters = { search: '', status: 'all', period: 'all', deliveryMethod: 'all' }
            setFilters(resetFilters)
            onFiltersChange(resetFilters)
          }}
        >
          Сбросить фильтры
        </Button>
      </CardContent>
    </Card>
  )
}
```

### Детали заказа с shadcn/ui
```typescript
// features/order-details/ui/OrderDetails.tsx
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/card"
import { Button } from "@/shared/ui/button"
import { Badge } from "@/shared/ui/badge"
import { Separator } from "@/shared/ui/separator"
import { Avatar, AvatarFallback, AvatarImage } from "@/shared/ui/avatar"
import { 
  Package, 
  Truck, 
  MapPin, 
  CreditCard, 
  Calendar,
  Phone,
  Mail
} from "lucide-react"

interface OrderDetailsProps {
  order: Order
  onClose: () => void
}

export function OrderDetails({ order, onClose }: OrderDetailsProps) {
  const getStatusColor = (status: string) => {
    const colors = {
      pending: 'bg-[#FFF500]/20 text-[#FFF500]',
      confirmed: 'bg-[#A0C5CA]/20 text-[#A0C5CA]',
      processing: 'bg-[#FF9232]/20 text-[#FF9232]',
      shipped: 'bg-[#8800FF]/20 text-[#8800FF]',
      delivered: 'bg-[#27AE60]/20 text-[#27AE60]',
      cancelled: 'bg-[#FF5151]/20 text-[#FF5151]'
    }
    return colors[status as keyof typeof colors] || 'bg-muted text-muted-foreground'
  }

  return (
    <Card className="w-full max-w-4xl">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Детали заказа #{order.orderNumber}</CardTitle>
          <Button variant="ghost" onClick={onClose}>
            ×
          </Button>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-6">
        {/* Статус и дата */}
        <div className="flex items-center justify-between">
          <Badge className={`${getStatusColor(order.status)} flex items-center space-x-1`}>
            <Package className="w-4 h-4" />
            <span>{order.status}</span>
          </Badge>
          <div className="flex items-center space-x-2 text-gray-600">
            <Calendar className="w-4 h-4" />
            <span>{order.date}</span>
          </div>
        </div>

        <Separator />

        {/* Товары */}
        <div className="space-y-4">
          <h3 className="font-semibold">Товары в заказе</h3>
          {order.items.map((item) => (
            <div key={item.id} className="flex items-center space-x-4 p-4 border rounded-lg">
              <Avatar className="w-16 h-16">
                <AvatarImage src={item.image} alt={item.name} />
                <AvatarFallback>{item.name.charAt(0)}</AvatarFallback>
              </Avatar>
              
              <div className="flex-1">
                <h4 className="font-medium">{item.name}</h4>
                <p className="text-sm text-gray-600">Продавец: {item.seller.name}</p>
                <p className="text-sm text-gray-600">Количество: {item.quantity}</p>
              </div>
              
              <div className="text-right">
                <p className="font-semibold">{item.price} MDL</p>
                <p className="text-sm text-gray-600">за штуку</p>
              </div>
            </div>
          ))}
        </div>

        <Separator />

        {/* Информация о доставке */}
        <div className="space-y-4">
          <h3 className="font-semibold">Информация о доставке</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-center space-x-2">
              <Truck className="w-5 h-5 text-gray-600" />
              <span>Способ: {order.deliveryMethod === 'courier' ? 'Доставка' : 'Самовывоз'}</span>
            </div>
            <div className="flex items-center space-x-2">
              <MapPin className="w-5 h-5 text-gray-600" />
              <span>Адрес доставки</span>
            </div>
          </div>
        </div>

        <Separator />

        {/* Сумма заказа */}
        <div className="space-y-2">
          <div className="flex justify-between">
            <span>Товары ({order.items.length}):</span>
            <span>{order.totalAmount} MDL</span>
          </div>
          <div className="flex justify-between">
            <span>Доставка:</span>
            <span>{order.deliveryMethod === 'courier' ? '100 MDL' : 'Бесплатно'}</span>
          </div>
          <Separator />
          <div className="flex justify-between font-semibold text-lg">
            <span>Итого:</span>
            <span>{order.totalAmount + (order.deliveryMethod === 'courier' ? 100 : 0)} MDL</span>
          </div>
        </div>

        {/* Контакты */}
        <div className="space-y-4">
          <h3 className="font-semibold">Контакты</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-center space-x-2">
              <Phone className="w-5 h-5 text-gray-600" />
              <span>+373 99 999 999</span>
            </div>
            <div className="flex items-center space-x-2">
              <Mail className="w-5 h-5 text-gray-600" />
              <span>info@myshop.md</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
```

## Zustand Store для заказов

### Store для управления заказами
```typescript
// entities/order/store/useOrderStore.ts
import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { supabase } from '@/shared/api/supabase'

interface Order {
  id: string
  orderNumber: string
  date: string
  status: 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled'
  deliveryMethod: 'courier' | 'pickup'
  totalAmount: number
  items: OrderItem[]
  created_at: string
  updated_at: string
}

interface OrderItem {
  id: string
  name: string
  image: string
  quantity: number
  price: number
  seller: {
    name: string
    logo?: string
  }
}

interface OrderStore {
  orders: Order[]
  currentOrder: Order | null
  loading: boolean
  error: string | null
  filters: OrderFilters
  
  fetchOrders: (userId: string, filters?: OrderFilters) => Promise<void>
  fetchOrderById: (orderId: string) => Promise<void>
  updateOrderStatus: (orderId: string, status: Order['status']) => Promise<void>
  cancelOrder: (orderId: string) => Promise<void>
  repeatOrder: (orderId: string) => Promise<void>
  setFilters: (filters: OrderFilters) => void
  clearError: () => void
}

interface OrderFilters {
  search: string
  status: string
  period: string
  deliveryMethod: string
}

export const useOrderStore = create<OrderStore>()(
  persist(
    (set, get) => ({
      orders: [],
      currentOrder: null,
      loading: false,
      error: null,
      filters: {
        search: '',
        status: 'all',
        period: 'all',
        deliveryMethod: 'all'
      },

      fetchOrders: async (userId, filters) => {
        set({ loading: true, error: null })
        
        try {
          let query = supabase
            .from('orders')
            .select(`
              *,
              items:order_items (
                id,
                quantity,
                price,
                product:products (
                  id,
                  name,
                  image
                ),
                seller:sellers (
                  id,
                  name,
                  logo
                )
              )
            `)
            .eq('user_id', userId)

          // Применяем фильтры
          if (filters?.status && filters.status !== 'all') {
            query = query.eq('status', filters.status)
          }

          if (filters?.deliveryMethod && filters.deliveryMethod !== 'all') {
            query = query.eq('delivery_method', filters.deliveryMethod)
          }

          if (filters?.period && filters.period !== 'all') {
            const now = new Date()
            let startDate: Date
            
            switch (filters.period) {
              case 'month':
                startDate = new Date(now.getFullYear(), now.getMonth() - 1, now.getDate())
                break
              case 'quarter':
                startDate = new Date(now.getFullYear(), now.getMonth() - 3, now.getDate())
                break
              case 'year':
                startDate = new Date(now.getFullYear() - 1, now.getMonth(), now.getDate())
                break
              default:
                startDate = new Date(0)
            }
            
            query = query.gte('created_at', startDate.toISOString())
          }

          if (filters?.search) {
            query = query.or(`order_number.ilike.%${filters.search}%,items.product.name.ilike.%${filters.search}%`)
          }

          // Сортировка по дате создания (новые сначала)
          query = query.order('created_at', { ascending: false })

          const { data, error } = await query

          if (error) throw error

          set({ orders: data || [], loading: false })
        } catch (error: any) {
          set({ error: error.message, loading: false })
        }
      },

      fetchOrderById: async (orderId) => {
        set({ loading: true, error: null })
        
        try {
          const { data, error } = await supabase
            .from('orders')
            .select(`
              *,
              items:order_items (
                id,
                quantity,
                price,
                product:products (
                  id,
                  name,
                  image
                ),
                seller:sellers (
                  id,
                  name,
                  logo
                )
              )
            `)
            .eq('id', orderId)
            .single()

          if (error) throw error

          set({ currentOrder: data, loading: false })
        } catch (error: any) {
          set({ error: error.message, loading: false })
        }
      },

      updateOrderStatus: async (orderId, status) => {
        set({ loading: true, error: null })
        
        try {
          const { error } = await supabase
            .from('orders')
            .update({ 
              status,
              updated_at: new Date().toISOString()
            })
            .eq('id', orderId)

          if (error) throw error

          set((state) => ({
            orders: state.orders.map(order =>
              order.id === orderId ? { ...order, status } : order
            ),
            currentOrder: state.currentOrder?.id === orderId 
              ? { ...state.currentOrder, status }
              : state.currentOrder,
            loading: false
          }))
        } catch (error: any) {
          set({ error: error.message, loading: false })
        }
      },

      cancelOrder: async (orderId) => {
        await get().updateOrderStatus(orderId, 'cancelled')
      },

      repeatOrder: async (orderId) => {
        set({ loading: true, error: null })
        
        try {
          const { data: order, error } = await supabase
            .from('orders')
            .select(`
              *,
              items:order_items (
                id,
                quantity,
                price,
                product:products (
                  id,
                  name,
                  image
                ),
                seller:sellers (
                  id,
                  name,
                  logo
                )
              )
            `)
            .eq('id', orderId)
            .single()

          if (error) throw error

          // Создаем новый заказ с теми же товарами
          const newOrder = {
            user_id: order.user_id,
            status: 'pending' as const,
            delivery_method: order.delivery_method,
            total_price: order.total_price,
            delivery_cost: order.delivery_cost,
            final_price: order.final_price
          }

          const { data: createdOrder, error: createError } = await supabase
            .from('orders')
            .insert(newOrder)
            .select()
            .single()

          if (createError) throw createError

          // Создаем товары заказа
          const orderItems = order.items.map(item => ({
            order_id: createdOrder.id,
            product_id: item.product.id,
            quantity: item.quantity,
            price: item.price
          }))

          const { error: itemsError } = await supabase
            .from('order_items')
            .insert(orderItems)

          if (itemsError) throw itemsError

          set({ loading: false })
        } catch (error: any) {
          set({ error: error.message, loading: false })
        }
      },

      setFilters: (filters) => {
        set({ filters })
      },

      clearError: () => set({ error: null })
    }),
    {
      name: 'order-store',
      partialize: (state) => ({ 
        orders: state.orders,
        currentOrder: state.currentOrder,
        filters: state.filters
      }),
    }
  )
)
```
