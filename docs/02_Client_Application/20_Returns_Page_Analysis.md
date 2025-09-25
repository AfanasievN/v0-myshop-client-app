# Анализ страницы "Оформления возврата и Возвраты в личном кабинете"

## Обзор страницы

**Страница "Возвраты"** представляет собой раздел личного кабинета пользователя на маркетплейсе "my shop", где пользователь может оформить возврат товара, просмотреть историю возвратов и отслеживать статус возвратных заявок.

## Структура страницы

### 🖥️ **Десктопная версия**

#### **1. Заголовок страницы**
- **Заголовок**: "Возвраты"
- **Навигация**: Хлебные крошки "Главная > Личный кабинет > Возвраты"

#### **2. Кнопка создания возврата**
- **Кнопка**: "Оформить возврат" (желто-зеленая)
- **Описание**: "Выберите заказ и товары для возврата"

#### **3. Фильтры и поиск**
- **Поле поиска**: "Поиск по возвратам" с плейсхолдером
- **Фильтры**: 
  - Статус возврата (Все, Ожидает рассмотрения, Одобрен, Отклонен, Выполнен)
  - Период (Все время, За последний месяц, За последние 3 месяца, За последний год)

#### **4. Список возвратов**
- **Возврат #R12345** (от 20.01.2024)
  - Статус: "Ожидает рассмотрения" (желтый индикатор)
  - Заказ: #12345 от 15.01.2024
  - Товары: 2 товара на сумму 450 MDL
  - Причина: "Товар не подошел"
  - Кнопки: "Отменить возврат", "Связаться с продавцом"
  - Детали: Список товаров с изображениями, названиями, количеством и ценами

- **Возврат #R12344** (от 18.01.2024)
  - Статус: "Одобрен" (зеленый индикатор)
  - Заказ: #12344 от 10.01.2024
  - Товары: 1 товар на сумму 250 MDL
  - Причина: "Брак товара"
  - Кнопки: "Отследить возврат", "Связаться с продавцом"
  - Детали: Список товаров с изображениями, названиями, количеством и ценами

- **Возврат #R12343** (от 12.01.2024)
  - Статус: "Выполнен" (синий индикатор)
  - Заказ: #12343 от 05.01.2024
  - Товары: 1 товар на сумму 300 MDL
  - Причина: "Товар не соответствует описанию"
  - Кнопки: "Повторить заказ", "Оставить отзыв"
  - Детали: Список товаров с изображениями, названиями, количеством и ценами

#### **5. Пагинация**
- Показано 1-10 из 15 возвратов
- Кнопки навигации: "Предыдущая", "1", "2", "Следующая"

### 📱 **Мобильная версия**

#### **1. Заголовок**
- **Заголовок**: "Возвраты"
- **Кнопка назад**: Стрелка влево

#### **2. Кнопка создания возврата**
- **Кнопка**: "Оформить возврат" (желто-зеленая, на всю ширину)
- **Описание**: "Выберите заказ и товары для возврата"

#### **3. Фильтры**
- **Выпадающий список**: "Все возвраты" (по умолчанию)
- **Фильтры**: Статус, Период (аналогично десктопной версии)

#### **4. Список возвратов**
- **Возврат #R12345** (от 20.01.2024)
  - Статус: "Ожидает рассмотрения" (желтый индикатор)
  - Заказ: #12345 от 15.01.2024
  - Товары: 2 товара на сумму 450 MDL
  - Причина: "Товар не подошел"
  - Кнопки: "Отменить возврат", "Связаться с продавцом"
  - Детали: Список товаров с изображениями, названиями, количеством и ценами

- **Возврат #R12344** (от 18.01.2024)
  - Статус: "Одобрен" (зеленый индикатор)
  - Заказ: #12344 от 10.01.2024
  - Товары: 1 товар на сумму 250 MDL
  - Причина: "Брак товара"
  - Кнопки: "Отследить возврат", "Связаться с продавцом"
  - Детали: Список товаров с изображениями, названиями, количеством и ценами

- **Возврат #R12343** (от 12.01.2024)
  - Статус: "Выполнен" (синий индикатор)
  - Заказ: #12343 от 05.01.2024
  - Товары: 1 товар на сумму 300 MDL
  - Причина: "Товар не соответствует описанию"
  - Кнопки: "Повторить заказ", "Оставить отзыв"
  - Детали: Список товаров с изображениями, названиями, количеством и ценами

#### **5. Пагинация**
- Показано 1-10 из 15 возвратов
- Кнопки навигации: "Предыдущая", "1", "2", "Следующая"

## Дизайн и UI элементы

### **Общий стиль**
- **Цветовая палитра**: Чистый белый фон с серыми акцентами
- **Типографика**: Четкие, легко читаемые шрифты
- **Карточки возвратов**: Белые карточки с тенями для разделения
- **Статусы возвратов**: Цветовые индикаторы (желтый - ожидает рассмотрения, зеленый - одобрен, синий - выполнен, красный - отклонен)

### **Интерактивные элементы**
- **Кнопки действий**: Различные кнопки в зависимости от статуса возврата
- **Фильтры**: Выпадающие списки и чекбоксы для фильтрации
- **Поиск**: Поле ввода для поиска по возвратам
- **Пагинация**: Навигация по страницам возвратов

### **Адаптивность**
- **Десктоп**: Полная информация с боковыми фильтрами
- **Мобильная**: Компактное отображение с выпадающими фильтрами

## FSD Архитектура

### **App Layer**
- `App/Providers`: Глобальные провайдеры для аутентификации и управления состоянием возвратов
- `App/Routing`: Маршруты для страницы "Возвраты"

### **Pages Layer**
- `Pages/ReturnsPage`: Основная страница с историей возвратов пользователя
- `Pages/CreateReturnPage`: Страница для создания нового возврата

### **Widgets Layer**
- `Widgets/ReturnsList`: Виджет для отображения списка возвратов
- `Widgets/ReturnFilters`: Виджет для фильтрации возвратов
- `Widgets/ReturnSearch`: Виджет для поиска по возвратам
- `Widgets/ReturnsPagination`: Виджет для пагинации возвратов

### **Features Layer**
- `Features/ReturnDetails`: Фича для просмотра деталей возврата
- `Features/ReturnTracking`: Фича для отслеживания возврата
- `Features/CreateReturn`: Фича для создания нового возврата
- `Features/CancelReturn`: Фича для отмены возврата
- `Features/ReturnFilter`: Фича для фильтрации возвратов
- `Features/ReturnSearch`: Фича для поиска по возвратам

### **Entities Layer**
- `Entities/Return`: Модель возврата и связанные с ней данные
- `Entities/ReturnItem`: Сущность для товара в возврате
- `Entities/ReturnStatus`: Сущность для статуса возврата
- `Entities/ReturnReason`: Сущность для причины возврата
- `Entities/ReturnFilter`: Сущность для фильтров возвратов

### **Shared Layer**
- `Shared/UI/ReturnCard`: Переиспользуемый компонент карточки возврата
- `Shared/UI/StatusBadge`: Компонент для отображения статуса возврата
- `Shared/UI/FilterDropdown`: Компонент для выпадающих фильтров
- `Shared/UI/SearchInput`: Компонент для поиска
- `Shared/UI/Pagination`: Компонент для пагинации
- `Shared/UI/Button`: Переиспользуемые компоненты кнопок
- `Shared/Utils/DateFormatter`: Утилиты для форматирования дат
- `Shared/Utils/PriceFormatter`: Утилиты для форматирования цен
- `Shared/API/Returns`: API-сервисы для работы с возвратами

## Функциональность

### **Основные функции**
- **Просмотр истории возвратов**: Отображение всех возвратов пользователя с деталями
- **Фильтрация возвратов**: По статусу, периоду
- **Поиск по возвратам**: Поиск по номеру возврата или товарам
- **Просмотр деталей возврата**: Подробная информация о каждом возврате
- **Отслеживание возврата**: Для возвратов в статусе "Одобрен"
- **Отмена возврата**: Для возвратов в статусе "Ожидает рассмотрения"
- **Создание нового возврата**: Инициация процесса возврата товара

### **Статусы возвратов**
- **Ожидает рассмотрения**: Возврат создан, ожидает рассмотрения продавцом
- **Одобрен**: Возврат одобрен продавцом, можно отслеживать
- **Отклонен**: Возврат отклонен продавцом
- **Выполнен**: Возврат выполнен, средства возвращены

### **Действия по статусам**
- **Ожидает рассмотрения**: "Отменить возврат", "Связаться с продавцом"
- **Одобрен**: "Отследить возврат", "Связаться с продавцом"
- **Отклонен**: "Связаться с продавцом", "Повторить заказ"
- **Выполнен**: "Повторить заказ", "Оставить отзыв"

### **Причины возврата**
- **Товар не подошел**: Размер, цвет, модель не подошли
- **Брак товара**: Товар имеет дефекты
- **Товар не соответствует описанию**: Товар отличается от описания
- **Поврежден при доставке**: Товар поврежден во время доставки
- **Другое**: Другая причина с возможностью указать детали

## Интеграция

### **Backend API**
- **GET /api/returns**: Получение списка возвратов пользователя
- **GET /api/returns/:id**: Получение деталей конкретного возврата
- **POST /api/returns**: Создание нового возврата
- **POST /api/returns/:id/cancel**: Отмена возврата
- **GET /api/returns/:id/track**: Отслеживание возврата
- **GET /api/orders/:id/returnable-items**: Получение товаров, доступных для возврата

### **State Management**
- **Zustand/Redux**: Для управления состоянием возвратов, фильтров, поиска
- **React Query/SWR**: Для кэширования и синхронизации данных возвратов

### **Form Management**
- **Formik/React Hook Form**: Для управления формами создания возврата, фильтрации и поиска
- **Yup/Zod**: Для валидации форм

## Пользовательские сценарии

### **1. Просмотр истории возвратов**
1. Пользователь заходит в "Личный кабинет"
2. Переходит в раздел "Возвраты"
3. Видит список всех своих возвратов
4. Может фильтровать по статусу, периоду

### **2. Создание нового возврата**
1. Пользователь нажимает "Оформить возврат"
2. Выбирает заказ из списка доступных заказов
3. Выбирает товары для возврата
4. Указывает причину возврата
5. Добавляет комментарий (опционально)
6. Отправляет заявку на возврат

### **3. Отслеживание возврата**
1. Пользователь находит возврат в статусе "Одобрен"
2. Нажимает "Отследить возврат"
3. Переходит на страницу отслеживания с информацией о процессе возврата

### **4. Отмена возврата**
1. Пользователь находит возврат в статусе "Ожидает рассмотрения"
2. Нажимает "Отменить возврат"
3. Подтверждает отмену
4. Возврат отменяется

### **5. Повторение заказа после возврата**
1. Пользователь находит выполненный возврат
2. Нажимает "Повторить заказ"
3. Товары добавляются в корзину
4. Пользователь переходит к оформлению заказа

## UX соображения

### **Удобство использования**
- **Четкая визуализация статусов**: Цветовые индикаторы для быстрого понимания статуса возврата
- **Интуитивные действия**: Кнопки действий соответствуют статусу возврата
- **Быстрый доступ к информации**: Все необходимые данные отображаются на карточке возврата
- **Эффективная фильтрация**: Множественные фильтры для быстрого поиска нужных возвратов

### **Производительность**
- **Ленивая загрузка**: Загрузка возвратов по мере необходимости
- **Кэширование**: Кэширование данных возвратов для быстрого доступа
- **Оптимизация изображений**: Оптимизированные изображения товаров

### **Адаптивность**
- **Мобильная версия**: Оптимизированное отображение для мобильных устройств
- **Десктопная версия**: Расширенная функциональность для больших экранов
- **Единообразный опыт**: Консистентный UX на всех устройствах

### **Безопасность**
- **Валидация данных**: Проверка корректности данных при создании возврата
- **Ограничения по времени**: Возможность возврата только в определенный период после доставки
- **Проверка статуса заказа**: Возможность возврата только для доставленных заказов

## React Hook Form + Zod для форм возвратов

### Форма создания возврата с валидацией
```typescript
// features/create-return/ui/CreateReturnForm.tsx
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/card"
import { Button } from "@/shared/ui/button"
import { Input } from "@/shared/ui/input"
import { Textarea } from "@/shared/ui/textarea"
import { Label } from "@/shared/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/shared/ui/select"
import { Checkbox } from "@/shared/ui/checkbox"
import { Badge } from "@/shared/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/shared/ui/avatar"
import { useReturnStore } from "@/entities/return/store"
import { useState } from "react"

const returnSchema = z.object({
  orderId: z.string().min(1, "Выберите заказ"),
  items: z.array(z.object({
    productId: z.string(),
    quantity: z.number().min(1, "Количество должно быть больше 0"),
    reason: z.string().min(1, "Выберите причину возврата")
  })).min(1, "Выберите хотя бы один товар"),
  reason: z.string().min(1, "Выберите общую причину возврата"),
  comment: z.string().optional(),
  photos: z.array(z.string()).optional()
})

type ReturnFormData = z.infer<typeof returnSchema>

interface CreateReturnFormProps {
  onSuccess?: () => void
}

export function CreateReturnForm({ onSuccess }: CreateReturnFormProps) {
  const { createReturn, loading, availableOrders } = useReturnStore()
  const [selectedOrder, setSelectedOrder] = useState<string | null>(null)
  
  const { register, handleSubmit, formState: { errors }, setValue, watch } = useForm<ReturnFormData>({
    resolver: zodResolver(returnSchema),
    defaultValues: {
      orderId: '',
      items: [],
      reason: '',
      comment: '',
      photos: []
    }
  })

  const watchedOrderId = watch("orderId")
  const watchedItems = watch("items")

  const handleOrderSelect = (orderId: string) => {
    setSelectedOrder(orderId)
    setValue("orderId", orderId)
  }

  const handleItemSelect = (productId: string, quantity: number, reason: string) => {
    const currentItems = watchedItems || []
    const existingItemIndex = currentItems.findIndex(item => item.productId === productId)
    
    if (existingItemIndex >= 0) {
      const updatedItems = [...currentItems]
      updatedItems[existingItemIndex] = { productId, quantity, reason }
      setValue("items", updatedItems)
    } else {
      setValue("items", [...currentItems, { productId, quantity, reason }])
    }
  }

  const onSubmit = async (data: ReturnFormData) => {
    try {
      await createReturn(data)
      onSuccess?.()
    } catch (error) {
      console.error("Error creating return:", error)
    }
  }

  const selectedOrderData = availableOrders.find(order => order.id === selectedOrder)

  return (
    <Card className="w-full max-w-4xl">
      <CardHeader>
        <CardTitle>Оформление возврата</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* Выбор заказа */}
          <div className="space-y-4">
            <Label className="text-lg font-semibold">Выберите заказ</Label>
            <div className="grid gap-4">
              {availableOrders.map((order) => (
                <Card 
                  key={order.id} 
                  className={`cursor-pointer transition-colors ${
                    selectedOrder === order.id ? 'ring-2 ring-blue-500' : ''
                  }`}
                  onClick={() => handleOrderSelect(order.id)}
                >
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-medium">Заказ #{order.orderNumber}</h3>
                        <p className="text-sm text-gray-600">{order.date}</p>
                        <p className="text-sm text-gray-600">{order.items.length} товар{order.items.length > 1 ? 'ов' : ''}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold">{order.totalAmount} MDL</p>
                        <Badge variant="outline">{order.status}</Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
            {errors.orderId && (
              <p className="text-sm text-red-500">{errors.orderId.message}</p>
            )}
          </div>

          {/* Выбор товаров для возврата */}
          {selectedOrderData && (
            <div className="space-y-4">
              <Label className="text-lg font-semibold">Выберите товары для возврата</Label>
              <div className="space-y-4">
                {selectedOrderData.items.map((item) => (
                  <Card key={item.id} className="p-4">
                    <div className="flex items-center space-x-4">
                      <Avatar className="w-16 h-16">
                        <AvatarImage src={item.image} alt={item.name} />
                        <AvatarFallback>{item.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      
                      <div className="flex-1">
                        <h4 className="font-medium">{item.name}</h4>
                        <p className="text-sm text-muted-foreground">Продавец: {item.seller.name}</p>
                        <p className="text-sm text-muted-foreground">Цена: {item.price} MDL</p>
                      </div>
                      
                      <div className="space-y-2">
                        <div>
                          <Label htmlFor={`quantity-${item.id}`}>Количество</Label>
                          <Input
                            id={`quantity-${item.id}`}
                            type="number"
                            min="1"
                            max={item.quantity}
                            defaultValue="1"
                            onChange={(e) => {
                              const quantity = parseInt(e.target.value) || 1
                              const reason = watchedItems.find(i => i.productId === item.id)?.reason || ''
                              handleItemSelect(item.id, quantity, reason)
                            }}
                          />
                        </div>
                        
                        <div>
                          <Label htmlFor={`reason-${item.id}`}>Причина возврата</Label>
                          <Select onValueChange={(value) => {
                            const quantity = watchedItems.find(i => i.productId === item.id)?.quantity || 1
                            handleItemSelect(item.id, quantity, value)
                          }}>
                            <SelectTrigger>
                              <SelectValue placeholder="Выберите причину" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="not-suitable">Товар не подошел</SelectItem>
                              <SelectItem value="defective">Брак товара</SelectItem>
                              <SelectItem value="not-as-described">Товар не соответствует описанию</SelectItem>
                              <SelectItem value="damaged-delivery">Поврежден при доставке</SelectItem>
                              <SelectItem value="other">Другое</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
              {errors.items && (
                <p className="text-sm text-destructive">{errors.items.message}</p>
              )}
            </div>
          )}

          {/* Общая причина возврата */}
          <div className="space-y-2">
            <Label htmlFor="reason">Общая причина возврата *</Label>
            <Select onValueChange={(value) => setValue("reason", value)}>
              <SelectTrigger>
                <SelectValue placeholder="Выберите общую причину возврата" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="not-suitable">Товар не подошел</SelectItem>
                <SelectItem value="defective">Брак товара</SelectItem>
                <SelectItem value="not-as-described">Товар не соответствует описанию</SelectItem>
                <SelectItem value="damaged-delivery">Поврежден при доставке</SelectItem>
                <SelectItem value="other">Другое</SelectItem>
              </SelectContent>
            </Select>
            {errors.reason && (
              <p className="text-sm text-red-500">{errors.reason.message}</p>
            )}
          </div>

          {/* Комментарий */}
          <div className="space-y-2">
            <Label htmlFor="comment">Комментарий (необязательно)</Label>
            <Textarea
              id="comment"
              {...register("comment")}
              placeholder="Дополнительная информация о возврате"
              rows={4}
            />
          </div>

          {/* Кнопка отправки */}
          <Button type="submit" disabled={loading} className="w-full">
            {loading ? "Создание возврата..." : "Создать возврат"}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
```

## Zustand Store для возвратов

### Store для управления возвратами
```typescript
// entities/return/store/useReturnStore.ts
import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { supabase } from '@/shared/api/supabase'

interface Return {
  id: string
  returnNumber: string
  orderId: string
  userId: string
  status: 'pending' | 'approved' | 'rejected' | 'completed'
  reason: string
  comment?: string
  photos?: string[]
  items: ReturnItem[]
  totalAmount: number
  createdAt: string
  updatedAt: string
  order: {
    id: string
    orderNumber: string
    date: string
    totalAmount: number
  }
}

interface ReturnItem {
  id: string
  productId: string
  quantity: number
  reason: string
  product: {
    id: string
    name: string
    image: string
    price: number
  }
  seller: {
    id: string
    name: string
    logo?: string
  }
}

interface ReturnStore {
  returns: Return[]
  currentReturn: Return | null
  availableOrders: Order[]
  loading: boolean
  error: string | null
  filters: ReturnFilters
  
  fetchReturns: (userId: string, filters?: ReturnFilters) => Promise<void>
  fetchReturnById: (returnId: string) => Promise<void>
  fetchAvailableOrders: (userId: string) => Promise<void>
  createReturn: (returnData: CreateReturnData) => Promise<void>
  cancelReturn: (returnId: string) => Promise<void>
  trackReturn: (returnId: string) => Promise<void>
  setFilters: (filters: ReturnFilters) => void
  clearError: () => void
}

interface ReturnFilters {
  search: string
  status: string
  period: string
  reason: string
}

interface CreateReturnData {
  orderId: string
  items: Array<{
    productId: string
    quantity: number
    reason: string
  }>
  reason: string
  comment?: string
  photos?: string[]
}

export const useReturnStore = create<ReturnStore>()(
  persist(
    (set, get) => ({
      returns: [],
      currentReturn: null,
      availableOrders: [],
      loading: false,
      error: null,
      filters: {
        search: '',
        status: 'all',
        period: 'all',
        reason: 'all'
      },

      fetchReturns: async (userId, filters) => {
        set({ loading: true, error: null })
        
        try {
          let query = supabase
            .from('returns')
            .select(`
              *,
              items:return_items (
                id,
                quantity,
                reason,
                product:products (
                  id,
                  name,
                  image,
                  price
                ),
                seller:sellers (
                  id,
                  name,
                  logo
                )
              ),
              order:orders (
                id,
                order_number,
                created_at,
                total_price
              )
            `)
            .eq('user_id', userId)

          // Применяем фильтры
          if (filters?.status && filters.status !== 'all') {
            query = query.eq('status', filters.status)
          }

          if (filters?.reason && filters.reason !== 'all') {
            query = query.eq('reason', filters.reason)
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
            query = query.or(`return_number.ilike.%${filters.search}%,items.product.name.ilike.%${filters.search}%`)
          }

          // Сортировка по дате создания (новые сначала)
          query = query.order('created_at', { ascending: false })

          const { data, error } = await query

          if (error) throw error

          set({ returns: data || [], loading: false })
        } catch (error: any) {
          set({ error: error.message, loading: false })
        }
      },

      fetchReturnById: async (returnId) => {
        set({ loading: true, error: null })
        
        try {
          const { data, error } = await supabase
            .from('returns')
            .select(`
              *,
              items:return_items (
                id,
                quantity,
                reason,
                product:products (
                  id,
                  name,
                  image,
                  price
                ),
                seller:sellers (
                  id,
                  name,
                  logo
                )
              ),
              order:orders (
                id,
                order_number,
                created_at,
                total_price
              )
            `)
            .eq('id', returnId)
            .single()

          if (error) throw error

          set({ currentReturn: data, loading: false })
        } catch (error: any) {
          set({ error: error.message, loading: false })
        }
      },

      fetchAvailableOrders: async (userId) => {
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
            .eq('user_id', userId)
            .eq('status', 'delivered')
            .gte('delivery_date', new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString()) // 14 дней
            .order('created_at', { ascending: false })

          if (error) throw error

          set({ availableOrders: data || [], loading: false })
        } catch (error: any) {
          set({ error: error.message, loading: false })
        }
      },

      createReturn: async (returnData) => {
        set({ loading: true, error: null })
        
        try {
          // Создаем возврат
          const { data: returnRecord, error: returnError } = await supabase
            .from('returns')
            .insert({
              user_id: returnData.orderId, // Временно используем orderId как userId
              order_id: returnData.orderId,
              reason: returnData.reason,
              comment: returnData.comment,
              photos: returnData.photos,
              status: 'pending',
              total_amount: 0 // Будет рассчитано из товаров
            })
            .select()
            .single()

          if (returnError) throw returnError

          // Создаем товары возврата
          const returnItems = returnData.items.map(item => ({
            return_id: returnRecord.id,
            product_id: item.productId,
            quantity: item.quantity,
            reason: item.reason
          }))

          const { error: itemsError } = await supabase
            .from('return_items')
            .insert(returnItems)

          if (itemsError) throw itemsError

          // Обновляем общую сумму возврата
          const { error: updateError } = await supabase
            .from('returns')
            .update({ 
              total_amount: returnData.items.reduce((sum, item) => sum + (item.quantity * 0), 0) // Нужно получить цену товара
            })
            .eq('id', returnRecord.id)

          if (updateError) throw updateError

          set({ loading: false })
        } catch (error: any) {
          set({ error: error.message, loading: false })
          throw error
        }
      },

      cancelReturn: async (returnId) => {
        set({ loading: true, error: null })
        
        try {
          const { error } = await supabase
            .from('returns')
            .update({ 
              status: 'cancelled',
              updated_at: new Date().toISOString()
            })
            .eq('id', returnId)

          if (error) throw error

          set((state) => ({
            returns: state.returns.map(returnItem =>
              returnItem.id === returnId 
                ? { ...returnItem, status: 'cancelled' }
                : returnItem
            ),
            loading: false
          }))
        } catch (error: any) {
          set({ error: error.message, loading: false })
        }
      },

      trackReturn: async (returnId) => {
        set({ loading: true, error: null })
        
        try {
          // Логика отслеживания возврата
          // Может включать получение статуса от службы доставки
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
      name: 'return-store',
      partialize: (state) => ({ 
        returns: state.returns,
        currentReturn: state.currentReturn,
        filters: state.filters
      }),
    }
  )
)
```

## shadcn/ui компоненты для возвратов

### Список возвратов с shadcn/ui
```typescript
// features/returns-list/ui/ReturnsList.tsx
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/card"
import { Button } from "@/shared/ui/button"
import { Badge } from "@/shared/ui/badge"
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
import { useReturnStore } from "@/entities/return/store"
import { useState } from "react"

interface ReturnsListProps {
  onViewReturn: (returnId: string) => void
  onCreateReturn: () => void
}

export function ReturnsList({ onViewReturn, onCreateReturn }: ReturnsListProps) {
  const { returns, loading, fetchReturns } = useReturnStore()

  const getStatusConfig = (status: string) => {
    const configs = {
      pending: { label: 'Ожидает рассмотрения', color: 'bg-yellow-100 text-yellow-800', icon: Clock },
      approved: { label: 'Одобрен', color: 'bg-green-100 text-green-800', icon: CheckCircle },
      rejected: { label: 'Отклонен', color: 'bg-red-100 text-red-800', icon: XCircle },
      completed: { label: 'Выполнен', color: 'bg-blue-100 text-blue-800', icon: Package }
    }
    return configs[status as keyof typeof configs] || configs.pending
  }

  const getActionButtons = (returnItem: Return) => {
    const buttons = []
    
    switch (returnItem.status) {
      case 'pending':
        buttons.push(
          <Button key="cancel" variant="outline" size="sm">
            Отменить возврат
          </Button>
        )
        break
      case 'approved':
        buttons.push(
          <Button key="track" variant="outline" size="sm">
            <Truck className="w-4 h-4 mr-1" />
            Отследить возврат
          </Button>
        )
        break
      case 'completed':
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
    return <ReturnsListSkeleton />
  }

  return (
    <div className="space-y-6">
      {/* Заголовок и кнопка создания */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Возвраты</h1>
        <Button onClick={onCreateReturn} className="bg-green-600 hover:bg-green-700">
          Оформить возврат
        </Button>
      </div>

      {/* Список возвратов */}
      <div className="space-y-4">
        {returns.map((returnItem) => {
          const statusConfig = getStatusConfig(returnItem.status)
          const IconComponent = statusConfig.icon
          
          return (
            <Card key={returnItem.id} className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div>
                      <h3 className="font-semibold text-lg">Возврат #{returnItem.returnNumber}</h3>
                      <p className="text-sm text-gray-600">{returnItem.createdAt}</p>
                    </div>
                  </div>
                  
                  <Badge className={`${statusConfig.color} flex items-center space-x-1`}>
                    <IconComponent className="w-4 h-4" />
                    <span>{statusConfig.label}</span>
                  </Badge>
                </div>

                {/* Информация о заказе */}
                <div className="mb-4 p-3 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-600">
                    Заказ: #{returnItem.order.orderNumber} от {returnItem.order.date}
                  </p>
                  <p className="text-sm text-gray-600">
                    Товары: {returnItem.items.length} товар{returnItem.items.length > 1 ? 'ов' : ''} на сумму {returnItem.totalAmount} MDL
                  </p>
                  <p className="text-sm text-gray-600">
                    Причина: {returnItem.reason}
                  </p>
                </div>

                {/* Товары в возврате */}
                <div className="mb-4">
                  <h4 className="font-medium mb-2">Товары в возврате:</h4>
                  <div className="space-y-2">
                    {returnItem.items.map((item) => (
                      <div key={item.id} className="flex items-center space-x-3 p-2 border rounded">
                        <Avatar className="w-10 h-10">
                          <AvatarImage src={item.product.image} alt={item.product.name} />
                          <AvatarFallback>{item.product.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <p className="text-sm font-medium">{item.product.name}</p>
                          <p className="text-xs text-muted-foreground">Количество: {item.quantity}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-medium">{item.product.price} MDL</p>
                          <p className="text-xs text-muted-foreground">{item.reason}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Действия */}
                <div className="flex space-x-2">
                  {getActionButtons(returnItem)}
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={() => onViewReturn(returnItem.id)}
                  >
                    <Eye className="w-4 h-4 mr-1" />
                    Подробнее
                  </Button>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Пустое состояние */}
      {returns.length === 0 && (
        <Card>
          <CardContent className="p-8 text-center">
            <Package className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold mb-2">У вас пока нет возвратов</h3>
            <p className="text-muted-foreground mb-4">
              Если вам нужно вернуть товар, нажмите кнопку "Оформить возврат"
            </p>
            <Button onClick={onCreateReturn} className="bg-[#27AE60] hover:bg-[#27AE60]/90">
              Оформить возврат
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
```

### Фильтры возвратов с shadcn/ui
```typescript
// features/returns-filters/ui/ReturnsFilters.tsx
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/card"
import { Button } from "@/shared/ui/button"
import { Input } from "@/shared/ui/input"
import { Label } from "@/shared/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/shared/ui/select"
import { Search, Filter } from "lucide-react"
import { useState } from "react"

interface ReturnsFiltersProps {
  onFiltersChange: (filters: ReturnFilters) => void
}

interface ReturnFilters {
  search: string
  status: string
  period: string
  reason: string
}

export function ReturnsFilters({ onFiltersChange }: ReturnsFiltersProps) {
  const [filters, setFilters] = useState<ReturnFilters>({
    search: '',
    status: 'all',
    period: 'all',
    reason: 'all'
  })

  const handleFilterChange = (key: keyof ReturnFilters, value: string) => {
    const newFilters = { ...filters, [key]: value }
    setFilters(newFilters)
    onFiltersChange(newFilters)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Filter className="w-5 h-5" />
          <span>Фильтры возвратов</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Поиск */}
        <div className="space-y-2">
          <Label htmlFor="search">Поиск по возвратам</Label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              id="search"
              placeholder="Введите номер возврата или название товара"
              value={filters.search}
              onChange={(e) => handleFilterChange('search', e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {/* Статус возврата */}
        <div className="space-y-2">
          <Label>Статус возврата</Label>
          <Select value={filters.status} onValueChange={(value) => handleFilterChange('status', value)}>
            <SelectTrigger>
              <SelectValue placeholder="Выберите статус" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Все</SelectItem>
              <SelectItem value="pending">Ожидает рассмотрения</SelectItem>
              <SelectItem value="approved">Одобрен</SelectItem>
              <SelectItem value="rejected">Отклонен</SelectItem>
              <SelectItem value="completed">Выполнен</SelectItem>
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

        {/* Причина возврата */}
        <div className="space-y-2">
          <Label>Причина возврата</Label>
          <Select value={filters.reason} onValueChange={(value) => handleFilterChange('reason', value)}>
            <SelectTrigger>
              <SelectValue placeholder="Выберите причину" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Все</SelectItem>
              <SelectItem value="not-suitable">Товар не подошел</SelectItem>
              <SelectItem value="defective">Брак товара</SelectItem>
              <SelectItem value="not-as-described">Товар не соответствует описанию</SelectItem>
              <SelectItem value="damaged-delivery">Поврежден при доставке</SelectItem>
              <SelectItem value="other">Другое</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Кнопка сброса */}
        <Button 
          variant="outline" 
          className="w-full"
          onClick={() => {
            const resetFilters = { search: '', status: 'all', period: 'all', reason: 'all' }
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
