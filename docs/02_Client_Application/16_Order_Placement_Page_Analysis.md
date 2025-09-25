# Анализ страницы "Оформление заказа"

## Обзор страницы

**Страница "Оформление заказа"** - это ключевой этап пользовательского пути, где покупатель завершает процесс покупки, выбирая способ получения (доставка или самовывоз), указывая адрес и личные данные, а также выбирая удобный способ оплаты. Страница спроектирована для максимальной ясности и удобства, с адаптивным дизайном для десктопных и мобильных устройств.

## Связанные документы

### 🏗️ **Архитектура**
- [Архитектура приложения](01_App_Architecture.md) - Общая архитектура и FSD
- [Структура веб-приложения](06_Web_Application_Structure.md) - Навигационная структура
- [API интеграция](03_API_Integration.md) - Backend интеграция

### 🔗 **Связанные страницы**
- [Корзина](11_Cart_Page_Analysis.md) - Переход из корзины
- [Авторизация](15_Auth_Popup_Analysis.md) - Вход для оформления заказа
- [Доставка и оплата](21_Delivery_Payment_Page_Analysis.md) - Условия доставки и оплаты
- [Мои заказы](19_My_Orders_Page_Analysis.md) - Переход к заказам после оформления

### 🛍️ **Пользовательские сценарии**
- [Возвраты](20_Returns_Page_Analysis.md) - Возврат товаров после получения
- [Условия возврата](17_Return_Policy_Page_Analysis.md) - Политика возврата
- [О нас](18_About_Us_Page_Analysis.md) - Информация о компании

## Структура страницы

### 🖥️ **Десктопная версия**

#### **1. Шапка сайта**
- **Верхняя панель**: Зеленая полоса с выбором региона "Romané", "Кишинёв" и навигационными ссылками
- **Основная шапка**: 
  - Логотип "my shop" (розовый "my" + зеленый "shop")
  - Кнопка "Каталог" с иконкой гамбургера
  - Поисковая строка с иконкой лупы
  - Иконки: "Мой профиль", "Избранное" (2), "Корзина" (3)

#### **2. Навигационные элементы**
- **Хлебные крошки**: "Корзина / Оформление заказа"
- **Заголовок страницы**: "Оформление заказа"

#### **3. Основной контент (две колонки)**

##### **Левая колонка: Детали заказа и получателя**

- **Блок "Город получения"**:
  - Поле: "Кишинёв" (предзаполнено)
  - Кнопка "Изменить"

- **Блок "Способ получения"**:
  - **Радиокнопка "Курьерская доставка"**:
    - Описание: "в удобный для вас день с 10 октября 2020"
    - Стоимость: "100 лей"
  - **Радиокнопка "Самовывоз" (выбрана)**:
    - Описание: "с 10 октября 2020"
    - Стоимость: "Бесплатно"

- **Блок "Пункт самовывоза"**:
  - Интерактивная карта с маркером
  - Название: "Магазин MyShop"
  - Адрес: "г. Кишинев, ул. Буковина, 7"
  - График работы: "Вс Пн-Пт 9:00-22:00, Сб-Вс 10:00-18:00"
  - Доступность: "Можно забрать в понедельник, 12 октября"
  - Ожидаемое время: "Ожидаемо: 10:00-22:00"
  - Срок хранения: "Срок хранения: 5 дней"
  - Кнопка "Как добраться"

- **Блок "Личные данные получателя"**:
  - Поля ввода: "Фамилия, Имя", "E-mail", "Телефон" (+373)
  - Чекбокс: "При получении заказа, может потребоваться паспорт"
  - Подсказка: "Для оповещения о статусе заказа"

- **Блок "Способ оплаты"**:
  - **Радиокнопка "Картой онлайн" (выбрана)**
  - Радиокнопка "Картой при получении"
  - Радиокнопка "Наличными при получении"

- **Блок "Комментарий к заказу"**:
  - Текстовое поле с плейсхолдером "Введите текст"

- **Кнопка "Подтвердить заказ"**:
  - Зеленая кнопка внизу левой колонки
  - Юридический текст: "Нажимая на кнопку "Подтвердить заказ", вы соглашаетесь с условиями использования маркетплейса"

##### **Правая колонка: Сводка и состав заказа**

- **Блок "Ваш заказ"**:
  - Заголовок "Ваш заказ" с кнопкой "Изменить"
  - Детали:
    - "Вес заказа: 1,4 кг"
    - "Товары (3): 45 405 лей"
    - "Скидка на товары: -2 240 лей"
    - "Доставка курьером (3): 100 лей"
    - **"Итого: 43 465 лей"** (выделено жирным)

- **Блок "Состав заказа"**:
  - Список товаров с изображениями:
    - "Смартфон Apple iPhone 11 Pro Max 256 GB, Midnight Green" (1 шт)
    - "Apple AirPods 2000" (1 шт)
    - "Apple Watch Series 6, 42 mm, Royal Blue" (1 шт)

#### **4. Футер сайта**
- Зеленая секция с призывом скачать приложение
- Ссылки на Google Play и App Store
- QR-код для быстрой загрузки
- Навигационные ссылки и социальные сети

### 📱 **Мобильная версия**

#### **1. Шапка**
- Упрощенная шапка с иконкой "назад"
- Заголовок "Оформление заказа"
- Иконка поиска

#### **2. Основной контент (одноколоночный)**

- **Блок "Город получения"**:
  - "Кишинёв" с кнопкой "Изменить"

- **Блок "Способ получения"**:
  - **"Самовывоз" (выбрано)**: "бесплатно", "с 10 октября 2020"
  - "Курьерская доставка": "100 лей", "с 10 октября 2020"

- **Блок "Пункт самовывоза"**:
  - Карта с маркером
  - "Магазин MyShop", адрес "г. Кишинев, ул. Буковина, 7"
  - Кнопка "Как добраться"
  - "Можно забрать в понедельник, 12 октября"
  - "Срок хранения: 5 дней"

- **Блок "Личные данные получателя"**:
  - Поля ввода: "Фамилия, Имя", "E-mail", "Телефон"
  - Чекбокс для паспорта

- **Блок "Способ оплаты"**:
  - Радиокнопки: "Картой онлайн" (выбрано), "Картой при получении", "Наличными при получении"

- **Блок "Комментарий к заказу"**:
  - Текстовое поле

- **Блок "Состав заказа"**:
  - Список товаров с миниатюрами, названиями и количеством

- **Блок "Ваш заказ"**:
  - Детали заказа: "Вес заказа:", "Товары (3):", "Скидка на товары:", "Доставка курьером (3):", "Итого:"
  - **Кнопка "Перейти к оплате"**: Зеленая кнопка

- **Юридический текст**: Аналогично десктопной версии

#### **3. Нижняя навигационная панель**
- Фиксированная панель с иконками: "Главная", "Каталог", "Корзина" (3), "Профиль"

## React Hook Form + Zod для оформления заказа

### Форма оформления заказа с валидацией
```typescript
// features/order-placement/ui/OrderForm.tsx
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/card"
import { Button } from "@/shared/ui/button"
import { Input } from "@/shared/ui/input"
import { Label } from "@/shared/ui/label"
import { Textarea } from "@/shared/ui/textarea"
import { Checkbox } from "@/shared/ui/checkbox"
import { RadioGroup, RadioGroupItem } from "@/shared/ui/radio-group"
import { Separator } from "@/shared/ui/separator"
import { useOrderStore } from "@/entities/order/store"
import { useCartStore } from "@/entities/cart/store"
import { useState } from "react"

const orderSchema = z.object({
  // Способ получения
  deliveryMethod: z.enum(['courier', 'pickup'], {
    required_error: "Выберите способ получения"
  }),
  
  // Пункт самовывоза
  pickupPoint: z.string().optional(),
  
  // Личные данные
  firstName: z.string().min(2, "Имя должно содержать минимум 2 символа"),
  lastName: z.string().min(2, "Фамилия должна содержать минимум 2 символа"),
  email: z.string().email("Введите корректный email"),
  phone: z.string().min(10, "Введите корректный номер телефона"),
  
  // Адрес доставки
  address: z.string().optional(),
  city: z.string().min(2, "Введите город"),
  
  // Способ оплаты
  paymentMethod: z.enum(['card_online', 'card_on_delivery', 'cash'], {
    required_error: "Выберите способ оплаты"
  }),
  
  // Дополнительно
  comment: z.string().optional(),
  passportRequired: z.boolean().default(false),
  
  // Согласие
  agreeToTerms: z.boolean().refine(val => val === true, {
    message: "Необходимо согласиться с условиями"
  })
})

type OrderFormData = z.infer<typeof orderSchema>

interface OrderFormProps {
  onSuccess: (orderId: string) => void
}

export function OrderForm({ onSuccess }: OrderFormProps) {
  const { createOrder, loading } = useOrderStore()
  const { items, getTotalPrice, getFinalPrice } = useCartStore()
  const [deliveryMethod, setDeliveryMethod] = useState<'courier' | 'pickup'>('pickup')

  const { register, handleSubmit, formState: { errors }, watch, setValue } = useForm<OrderFormData>({
    resolver: zodResolver(orderSchema),
    defaultValues: {
      deliveryMethod: 'pickup',
      paymentMethod: 'card_online',
      passportRequired: false,
      agreeToTerms: false
    }
  })

  const watchedDeliveryMethod = watch('deliveryMethod')

  const onSubmit = async (data: OrderFormData) => {
    try {
      const orderData = {
        ...data,
        items: items,
        totalPrice: getTotalPrice(),
        finalPrice: getFinalPrice(),
        deliveryCost: data.deliveryMethod === 'courier' ? 100 : 0
      }
      
      const orderId = await createOrder(orderData)
      onSuccess(orderId)
    } catch (error) {
      console.error('Error creating order:', error)
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* Город получения */}
      <Card>
        <CardHeader>
          <CardTitle>Город получения</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <span className="text-lg font-medium">Кишинёв</span>
            <Button variant="outline" size="sm">
              Изменить
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Способ получения */}
      <Card>
        <CardHeader>
          <CardTitle>Способ получения</CardTitle>
        </CardHeader>
        <CardContent>
          <RadioGroup
            value={watchedDeliveryMethod}
            onValueChange={(value) => {
              setValue('deliveryMethod', value as 'courier' | 'pickup')
              setDeliveryMethod(value as 'courier' | 'pickup')
            }}
            className="space-y-4"
          >
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="courier" id="courier" />
              <Label htmlFor="courier" className="flex-1">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="font-medium">Курьерская доставка</p>
                    <p className="text-sm text-gray-600">в удобный для вас день с 10 октября 2020</p>
                  </div>
                  <span className="font-bold text-green-600">100 лей</span>
                </div>
              </Label>
            </div>
            
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="pickup" id="pickup" />
              <Label htmlFor="pickup" className="flex-1">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="font-medium">Самовывоз</p>
                    <p className="text-sm text-gray-600">с 10 октября 2020</p>
                  </div>
                  <span className="font-bold text-green-600">Бесплатно</span>
                </div>
              </Label>
            </div>
          </RadioGroup>
          {errors.deliveryMethod && (
            <p className="text-sm text-red-500 mt-2">{errors.deliveryMethod.message}</p>
          )}
        </CardContent>
      </Card>

      {/* Пункт самовывоза */}
      {deliveryMethod === 'pickup' && (
        <Card>
          <CardHeader>
            <CardTitle>Пункт самовывоза</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Карта */}
            <div className="h-48 bg-gray-100 rounded-lg flex items-center justify-center">
              <span className="text-gray-500">Интерактивная карта</span>
            </div>
            
            <div className="space-y-2">
              <h3 className="font-semibold">Магазин MyShop</h3>
              <p className="text-sm text-gray-600">г. Кишинев, ул. Буковина, 7</p>
              <p className="text-sm text-gray-600">Вс Пн-Пт 9:00-22:00, Сб-Вс 10:00-18:00</p>
              <p className="text-sm text-green-600">Можно забрать в понедельник, 12 октября</p>
              <p className="text-sm text-gray-600">Ожидаемо: 10:00-22:00</p>
              <p className="text-sm text-gray-600">Срок хранения: 5 дней</p>
            </div>
            
            <Button variant="outline" className="w-full">
              Как добраться
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Личные данные получателя */}
      <Card>
        <CardHeader>
          <CardTitle>Личные данные получателя</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="firstName">Имя *</Label>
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
              <Label htmlFor="lastName">Фамилия *</Label>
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
            <Label htmlFor="email">E-mail *</Label>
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
            <Label htmlFor="phone">Телефон *</Label>
            <Input
              id="phone"
              {...register('phone')}
              placeholder="+373"
              className={errors.phone ? 'border-red-500' : ''}
            />
            {errors.phone && (
              <p className="text-sm text-red-500">{errors.phone.message}</p>
            )}
          </div>

          <div className="flex items-center space-x-2">
            <Checkbox
              id="passportRequired"
              {...register('passportRequired')}
            />
            <Label htmlFor="passportRequired" className="text-sm">
              При получении заказа, может потребоваться паспорт
            </Label>
          </div>

          <p className="text-xs text-muted-foreground">
            Для оповещения о статусе заказа
          </p>
        </CardContent>
      </Card>

      {/* Способ оплаты */}
      <Card>
        <CardHeader>
          <CardTitle>Способ оплаты</CardTitle>
        </CardHeader>
        <CardContent>
          <RadioGroup
            {...register('paymentMethod')}
            className="space-y-4"
          >
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="card_online" id="card_online" />
              <Label htmlFor="card_online">Картой онлайн</Label>
            </div>
            
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="card_on_delivery" id="card_on_delivery" />
              <Label htmlFor="card_on_delivery">Картой при получении</Label>
            </div>
            
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="cash" id="cash" />
              <Label htmlFor="cash">Наличными при получении</Label>
            </div>
          </RadioGroup>
          {errors.paymentMethod && (
            <p className="text-sm text-destructive mt-2">{errors.paymentMethod.message}</p>
          )}
        </CardContent>
      </Card>

      {/* Комментарий к заказу */}
      <Card>
        <CardHeader>
          <CardTitle>Комментарий к заказу</CardTitle>
        </CardHeader>
        <CardContent>
          <Textarea
            {...register('comment')}
            placeholder="Введите текст"
            rows={3}
          />
        </CardContent>
      </Card>

      {/* Согласие с условиями */}
      <div className="flex items-start space-x-2">
        <Checkbox
          id="agreeToTerms"
          {...register('agreeToTerms')}
        />
        <Label htmlFor="agreeToTerms" className="text-sm">
          Нажимая на кнопку "Подтвердить заказ", вы соглашаетесь с условиями использования маркетплейса
        </Label>
      </div>
      {errors.agreeToTerms && (
        <p className="text-sm text-red-500">{errors.agreeToTerms.message}</p>
      )}

      {/* Кнопка подтверждения */}
      <Button 
        type="submit" 
        disabled={loading}
        className="w-full bg-green-600 hover:bg-green-700"
        size="lg"
      >
        {loading ? "Обработка..." : "Подтвердить заказ"}
      </Button>
    </form>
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
  user_id: string
  status: 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled'
  delivery_method: 'courier' | 'pickup'
  pickup_point?: string
  address?: string
  city: string
  first_name: string
  last_name: string
  email: string
  phone: string
  payment_method: 'card_online' | 'card_on_delivery' | 'cash'
  payment_status: 'pending' | 'paid' | 'failed' | 'refunded'
  comment?: string
  passport_required: boolean
  total_price: number
  delivery_cost: number
  final_price: number
  created_at: string
  updated_at: string
  items: OrderItem[]
}

interface OrderItem {
  id: string
  order_id: string
  product_id: string
  quantity: number
  price: number
  product: {
    id: string
    name: string
    image: string
    slug: string
  }
  seller: {
    id: string
    name: string
    logo?: string
  }
}

interface OrderStore {
  orders: Order[]
  currentOrder: Order | null
  loading: boolean
  error: string | null
  
  createOrder: (orderData: CreateOrderData) => Promise<string>
  fetchOrders: (userId: string) => Promise<void>
  fetchOrderById: (orderId: string) => Promise<void>
  updateOrderStatus: (orderId: string, status: Order['status']) => Promise<void>
  cancelOrder: (orderId: string) => Promise<void>
  clearError: () => void
}

interface CreateOrderData {
  deliveryMethod: 'courier' | 'pickup'
  pickupPoint?: string
  address?: string
  city: string
  firstName: string
  lastName: string
  email: string
  phone: string
  paymentMethod: 'card_online' | 'card_on_delivery' | 'cash'
  comment?: string
  passportRequired: boolean
  items: any[]
  totalPrice: number
  deliveryCost: number
  finalPrice: number
}

export const useOrderStore = create<OrderStore>()(
  persist(
    (set, get) => ({
      orders: [],
      currentOrder: null,
      loading: false,
      error: null,

      createOrder: async (orderData) => {
        set({ loading: true, error: null })
        
        try {
          // Создаем заказ
          const { data: order, error: orderError } = await supabase
            .from('orders')
            .insert({
              user_id: orderData.user_id || 'anonymous',
              status: 'pending',
              delivery_method: orderData.deliveryMethod,
              pickup_point: orderData.pickupPoint,
              address: orderData.address,
              city: orderData.city,
              first_name: orderData.firstName,
              last_name: orderData.lastName,
              email: orderData.email,
              phone: orderData.phone,
              payment_method: orderData.paymentMethod,
              payment_status: 'pending',
              comment: orderData.comment,
              passport_required: orderData.passportRequired,
              total_price: orderData.totalPrice,
              delivery_cost: orderData.deliveryCost,
              final_price: orderData.finalPrice
            })
            .select()
            .single()

          if (orderError) throw orderError

          // Создаем товары заказа
          const orderItems = orderData.items.map(item => ({
            order_id: order.id,
            product_id: item.product_id,
            quantity: item.quantity,
            price: item.price
          }))

          const { error: itemsError } = await supabase
            .from('order_items')
            .insert(orderItems)

          if (itemsError) throw itemsError

          // Очищаем корзину после создания заказа
          const { error: clearCartError } = await supabase
            .from('cart_items')
            .delete()
            .neq('id', '00000000-0000-0000-0000-000000000000')

          if (clearCartError) throw clearCartError

          set({ loading: false })
          return order.id
        } catch (error: any) {
          set({ error: error.message, loading: false })
          throw error
        }
      },

      fetchOrders: async (userId) => {
        set({ loading: true, error: null })
        
        try {
          const { data, error } = await supabase
            .from('orders')
            .select(`
              *,
              items:order_items (
                id,
                product_id,
                quantity,
                price,
                product:products (
                  id,
                  name,
                  image,
                  slug
                ),
                seller:sellers (
                  id,
                  name,
                  logo
                )
              )
            `)
            .eq('user_id', userId)
            .order('created_at', { ascending: false })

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
                product_id,
                quantity,
                price,
                product:products (
                  id,
                  name,
                  image,
                  slug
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

      clearError: () => set({ error: null })
    }),
    {
      name: 'order-store',
      partialize: (state) => ({ 
        orders: state.orders,
        currentOrder: state.currentOrder
      }),
    }
  )
)
```

## Компоненты и архитектура

### 🏗️ **FSD Архитектура**

#### **Pages Layer**
```typescript
// pages/OrderPlacementPage
interface OrderPlacementPageProps {
  order: Order;
  onOrderUpdate: (order: Order) => void;
  onOrderSubmit: (order: Order) => void;
  loading: boolean;
  error: string | null;
}

// pages/OrderConfirmationPage
interface OrderConfirmationPageProps {
  orderId: string;
  order: Order;
  onContinueShopping: () => void;
}
```

#### **Widgets Layer**
```typescript
// widgets/OrderForm
interface OrderFormProps {
  order: Order;
  onOrderUpdate: (order: Order) => void;
  onOrderSubmit: (order: Order) => void;
  loading: boolean;
  error: string | null;
}

// widgets/OrderSummary
interface OrderSummaryProps {
  order: Order;
  onOrderChange: () => void;
  onProceedToPayment: () => void;
}

// widgets/DeliveryMethodSelection
interface DeliveryMethodSelectionProps {
  selectedMethod: DeliveryMethod;
  onMethodChange: (method: DeliveryMethod) => void;
  deliveryOptions: DeliveryOption[];
}

// widgets/PickupPointSelection
interface PickupPointSelectionProps {
  selectedPoint: PickupPoint | null;
  onPointChange: (point: PickupPoint) => void;
  pickupPoints: PickupPoint[];
}

// widgets/PaymentMethodSelection
interface PaymentMethodSelectionProps {
  selectedMethod: PaymentMethod;
  onMethodChange: (method: PaymentMethod) => void;
  paymentOptions: PaymentOption[];
}
```

#### **Features Layer**
```typescript
// features/OrderFormValidation
interface OrderFormValidationState {
  isValid: boolean;
  errors: Record<string, string>;
  validateField: (field: string, value: any) => string | null;
  validateForm: (order: Order) => boolean;
}

// features/DeliveryMethodSelection
interface DeliveryMethodSelectionState {
  selectedMethod: DeliveryMethod;
  deliveryOptions: DeliveryOption[];
  onMethodChange: (method: DeliveryMethod) => void;
  onOptionChange: (option: DeliveryOption) => void;
}

// features/PickupPointSelection
interface PickupPointSelectionState {
  selectedPoint: PickupPoint | null;
  pickupPoints: PickupPoint[];
  onPointChange: (point: PickupPoint) => void;
  onMapClick: (coordinates: Coordinates) => void;
}

// features/PaymentMethodSelection
interface PaymentMethodSelectionState {
  selectedMethod: PaymentMethod;
  paymentOptions: PaymentOption[];
  onMethodChange: (method: PaymentMethod) => void;
  onPaymentInitiate: (method: PaymentMethod) => void;
}

// features/OrderCalculation
interface OrderCalculationState {
  order: Order;
  totalWeight: number;
  itemsTotal: number;
  discount: number;
  deliveryCost: number;
  totalAmount: number;
  onOrderUpdate: (order: Order) => void;
}
```

#### **Entities Layer**
```typescript
// entities/Order
interface Order {
  id: string;
  userId: string;
  items: OrderItem[];
  deliveryMethod: DeliveryMethod;
  deliveryAddress?: Address;
  pickupPoint?: PickupPoint;
  personalData: PersonalData;
  paymentMethod: PaymentMethod;
  comment?: string;
  status: OrderStatus;
  createdAt: Date;
  updatedAt: Date;
}

// entities/OrderItem
interface OrderItem {
  id: string;
  productId: string;
  product: Product;
  quantity: number;
  price: number;
  totalPrice: number;
}

// entities/DeliveryMethod
type DeliveryMethod = 'courier' | 'pickup';

// entities/DeliveryOption
interface DeliveryOption {
  id: string;
  method: DeliveryMethod;
  name: string;
  description: string;
  cost: number;
  estimatedDays: number;
  isAvailable: boolean;
}

// entities/PickupPoint
interface PickupPoint {
  id: string;
  name: string;
  address: string;
  coordinates: Coordinates;
  workingHours: WorkingHours;
  isAvailable: boolean;
  storageDays: number;
}

// entities/PaymentMethod
type PaymentMethod = 'online_card' | 'card_on_delivery' | 'cash_on_delivery';

// entities/PaymentOption
interface PaymentOption {
  id: string;
  method: PaymentMethod;
  name: string;
  description: string;
  isAvailable: boolean;
  processingFee?: number;
}

// entities/Address
interface Address {
  street: string;
  house: string;
  apartment?: string;
  entrance?: string;
  floor?: string;
  doorphone?: string;
  isPrivateHouse: boolean;
}

// entities/PersonalData
interface PersonalData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  passportRequired: boolean;
}

// entities/Coordinates
interface Coordinates {
  latitude: number;
  longitude: number;
}

// entities/WorkingHours
interface WorkingHours {
  monday: string;
  tuesday: string;
  wednesday: string;
  thursday: string;
  friday: string;
  saturday: string;
  sunday: string;
}
```

#### **Shared Layer**
```typescript
// shared/ui/OrderFormField
interface OrderFormFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: 'text' | 'email' | 'tel';
  error?: string;
  required?: boolean;
  disabled?: boolean;
}

// shared/ui/OrderFormTextarea
interface OrderFormTextareaProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  error?: string;
  required?: boolean;
  disabled?: boolean;
}

// shared/ui/OrderFormRadio
interface OrderFormRadioProps {
  name: string;
  value: string;
  checked: boolean;
  onChange: (value: string) => void;
  label: string;
  description?: string;
  cost?: number;
  disabled?: boolean;
}

// shared/ui/OrderFormCheckbox
interface OrderFormCheckboxProps {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  description?: string;
  disabled?: boolean;
}

// shared/ui/OrderFormButton
interface OrderFormButtonProps {
  children: React.ReactNode;
  onClick: () => void;
  loading?: boolean;
  disabled?: boolean;
  variant?: 'primary' | 'secondary';
  size?: 'small' | 'medium' | 'large';
}

// shared/ui/OrderFormMap
interface OrderFormMapProps {
  center: Coordinates;
  markers: MapMarker[];
  onMarkerClick: (marker: MapMarker) => void;
  onMapClick: (coordinates: Coordinates) => void;
  height: number;
  zoom: number;
}

// shared/ui/OrderFormSelect
interface OrderFormSelectProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: SelectOption[];
  placeholder?: string;
  error?: string;
  required?: boolean;
  disabled?: boolean;
}
```

### 🎨 **Дизайн-система**

#### **Цветовая палитра**
- **Основной**: Белый (#FFFFFF)
- **Акцентный**: Зеленый (#00C851)
- **Вторичный**: Розовый (#E91E63)
- **Текст**: Темно-серый (#333333)
- **Фон**: Светло-серый (#F5F5F5)
- **Брендинг**: Розовый (#E91E63) + Зеленый (#00C851)

#### **Типографика**
- **Заголовки**: Bold, 20px-24px
- **Поля ввода**: Regular, 16px
- **Кнопки**: Medium, 16px-18px
- **Ссылки**: Regular, 14px-16px

#### **Компоненты**
- **Формы**: Закругленные углы (8px), границы
- **Кнопки**: Закругленные углы (8px), градиенты
- **Карты**: Интерактивные маркеры, зум
- **Радиокнопки**: Кастомные стили, анимации

### ⚡ **Функциональность**

#### **Управление заказом**
```typescript
// features/OrderManagement
const useOrderManagement = () => {
  const [order, setOrder] = useState<Order>(initialOrder);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const updateOrder = (updates: Partial<Order>) => {
    setOrder(prev => ({ ...prev, ...updates }));
  };

  const submitOrder = async (orderData: Order) => {
    try {
      setLoading(true);
      setError(null);
      const result = await orderAPI.createOrder(orderData);
      return result;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { order, loading, error, updateOrder, submitOrder };
};
```

#### **Выбор способа доставки**
```typescript
// features/DeliveryMethodSelection
const useDeliveryMethodSelection = () => {
  const [selectedMethod, setSelectedMethod] = useState<DeliveryMethod>('pickup');
  const [deliveryOptions, setDeliveryOptions] = useState<DeliveryOption[]>([]);

  const handleMethodChange = (method: DeliveryMethod) => {
    setSelectedMethod(method);
    // Update order with new delivery method
  };

  const handleOptionChange = (option: DeliveryOption) => {
    // Update order with selected delivery option
  };

  return { selectedMethod, deliveryOptions, handleMethodChange, handleOptionChange };
};
```

#### **Выбор пункта самовывоза**
```typescript
// features/PickupPointSelection
const usePickupPointSelection = () => {
  const [selectedPoint, setSelectedPoint] = useState<PickupPoint | null>(null);
  const [pickupPoints, setPickupPoints] = useState<PickupPoint[]>([]);

  const handlePointChange = (point: PickupPoint) => {
    setSelectedPoint(point);
    // Update order with selected pickup point
  };

  const handleMapClick = (coordinates: Coordinates) => {
    // Find nearest pickup point
    const nearestPoint = findNearestPickupPoint(coordinates, pickupPoints);
    if (nearestPoint) {
      setSelectedPoint(nearestPoint);
    }
  };

  return { selectedPoint, pickupPoints, handlePointChange, handleMapClick };
};
```

#### **Выбор способа оплаты**
```typescript
// features/PaymentMethodSelection
const usePaymentMethodSelection = () => {
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethod>('online_card');
  const [paymentOptions, setPaymentOptions] = useState<PaymentOption[]>([]);

  const handleMethodChange = (method: PaymentMethod) => {
    setSelectedMethod(method);
    // Update order with new payment method
  };

  const handlePaymentInitiate = async (method: PaymentMethod) => {
    try {
      // Initiate payment process
      const paymentUrl = await paymentAPI.initiatePayment(method);
      window.location.href = paymentUrl;
    } catch (error) {
      throw error;
    }
  };

  return { selectedMethod, paymentOptions, handleMethodChange, handlePaymentInitiate };
};
```

#### **Расчет стоимости заказа**
```typescript
// features/OrderCalculation
const useOrderCalculation = (order: Order) => {
  const totalWeight = order.items.reduce((sum, item) => sum + item.product.weight * item.quantity, 0);
  const itemsTotal = order.items.reduce((sum, item) => sum + item.totalPrice, 0);
  const discount = calculateDiscount(order.items);
  const deliveryCost = calculateDeliveryCost(order.deliveryMethod, order.deliveryAddress, order.pickupPoint);
  const totalAmount = itemsTotal - discount + deliveryCost;

  return {
    totalWeight,
    itemsTotal,
    discount,
    deliveryCost,
    totalAmount
  };
};
```

#### **Управление состоянием**
```typescript
// app/store/orderStore
interface OrderState {
  order: Order;
  deliveryOptions: DeliveryOption[];
  pickupPoints: PickupPoint[];
  paymentOptions: PaymentOption[];
  loading: boolean;
  error: string | null;
}

const useOrderStore = create<OrderState>((set, get) => ({
  order: initialOrder,
  deliveryOptions: [],
  pickupPoints: [],
  paymentOptions: [],
  loading: false,
  error: null,

  setOrder: (order) => set({ order }),
  setDeliveryOptions: (options) => set({ deliveryOptions: options }),
  setPickupPoints: (points) => set({ pickupPoints: points }),
  setPaymentOptions: (options) => set({ paymentOptions: options }),
  setLoading: (loading) => set({ loading }),
  setError: (error) => set({ error }),
}));
```

### 🔄 **API интеграция**

#### **Эндпоинты**
```typescript
// API endpoints
const orderAPI = {
  createOrder: (order: Order) => 
    POST('/api/orders', order),
  
  getDeliveryOptions: (city: string) => 
    GET(`/api/delivery/options/${city}`),
  
  getPickupPoints: (city: string) => 
    GET(`/api/pickup/points/${city}`),
  
  getPaymentOptions: () => 
    GET('/api/payment/options'),
  
  calculateOrder: (order: Order) => 
    POST('/api/orders/calculate', order),
  
  validateOrder: (order: Order) => 
    POST('/api/orders/validate', order)
};

// Types
interface CreateOrderRequest {
  items: OrderItem[];
  deliveryMethod: DeliveryMethod;
  deliveryAddress?: Address;
  pickupPoint?: PickupPoint;
  personalData: PersonalData;
  paymentMethod: PaymentMethod;
  comment?: string;
}

interface OrderCalculationResponse {
  totalWeight: number;
  itemsTotal: number;
  discount: number;
  deliveryCost: number;
  totalAmount: number;
}
```

#### **Обработка состояний**
```typescript
// features/OrderLoading
const useOrderLoading = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const executeOrderAction = async (action: () => Promise<any>) => {
    try {
      setLoading(true);
      setError(null);
      const result = await action();
      return result;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { loading, error, executeOrderAction };
};
```

### 📱 **Адаптивность**

#### **Брейкпоинты**
```scss
// Responsive breakpoints
$mobile: 320px;
$tablet: 768px;
$desktop: 1024px;

// Order form responsive
.order-form {
  @media (max-width: $tablet) {
    display: flex;
    flex-direction: column;
    gap: 16px;
  }
  
  @media (min-width: $tablet) {
    display: grid;
    grid-template-columns: 2fr 1fr;
    gap: 24px;
  }
}

// Order summary responsive
.order-summary {
  @media (max-width: $tablet) {
    position: sticky;
    bottom: 0;
    background: white;
    border-top: 1px solid #e0e0e0;
    padding: 16px;
  }
  
  @media (min-width: $tablet) {
    position: static;
    background: transparent;
    border: none;
    padding: 0;
  }
}
```

#### **Мобильные особенности**
```typescript
// features/MobileOrderForm
const useMobileOrderForm = () => {
  const [isKeyboardOpen, setIsKeyboardOpen] = useState(false);
  const [viewportHeight, setViewportHeight] = useState(window.innerHeight);

  useEffect(() => {
    const handleResize = () => {
      setViewportHeight(window.innerHeight);
      setIsKeyboardOpen(window.innerHeight < 500);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return { isKeyboardOpen, viewportHeight };
};
```

### 🎯 **Пользовательские сценарии**

#### **1. Оформление заказа с доставкой**
1. Пользователь выбирает "Курьерская доставка"
2. Вводит адрес доставки
3. Указывает личные данные
4. Выбирает дату и время доставки
5. Выбирает способ оплаты
6. Добавляет комментарий к заказу
7. Подтверждает заказ

#### **2. Оформление заказа с самовывозом**
1. Пользователь выбирает "Самовывоз"
2. Выбирает пункт самовывоза на карте
3. Указывает личные данные
4. Выбирает способ оплаты
5. Добавляет комментарий к заказу
6. Подтверждает заказ

#### **3. Изменение способа получения**
1. Пользователь нажимает "Изменить" в блоке "Способ получения"
2. Выбирает другой способ (доставка/самовывоз)
3. Заполняет соответствующие поля
4. Видит обновленную стоимость заказа

#### **4. Выбор пункта самовывоза**
1. Пользователь нажимает на карту
2. Видит ближайшие пункты самовывоза
3. Выбирает удобный пункт
4. Видит информацию о графике работы и сроке хранения

### 🚀 **Оптимизация производительности**

#### **Ленивая загрузка компонентов**
```typescript
// features/OrderLazyLoading
const OrderForm = lazy(() => import('./OrderForm'));
const OrderSummary = lazy(() => import('./OrderSummary'));
const OrderMap = lazy(() => import('./OrderMap'));

const OrderPlacementPage: React.FC<OrderPlacementPageProps> = () => {
  return (
    <Suspense fallback={<OrderLoadingSpinner />}>
      <OrderForm />
      <OrderSummary />
      <OrderMap />
    </Suspense>
  );
};
```

#### **Кэширование данных**
```typescript
// features/OrderDataCache
const useOrderDataCache = () => {
  const [cache, setCache] = useState<OrderDataCache>({});

  const getCachedData = (key: string) => {
    return cache[key];
  };

  const setCachedData = (key: string, data: any) => {
    setCache(prev => ({ ...prev, [key]: data }));
  };

  const clearCache = () => {
    setCache({});
  };

  return { getCachedData, setCachedData, clearCache };
};
```

### 🔍 **SEO и доступность**

#### **Семантическая разметка**
```html
<!-- Semantic HTML structure -->
<main role="main">
  <header>
    <h1>Оформление заказа</h1>
    <nav aria-label="Breadcrumb">
      <ol>
        <li><a href="/cart">Корзина</a></li>
        <li aria-current="page">Оформление заказа</li>
      </ol>
    </nav>
  </header>
  
  <section aria-label="Детали заказа">
    <h2>Способ получения</h2>
    <!-- Delivery method selection -->
  </section>
  
  <section aria-label="Сводка заказа">
    <h2>Ваш заказ</h2>
    <!-- Order summary -->
  </section>
</main>
```

#### **ARIA атрибуты**
```typescript
// Accessibility attributes
const OrderFormField: React.FC<OrderFormFieldProps> = ({ 
  label, 
  value, 
  onChange, 
  error,
  ...props 
}) => (
  <div>
    <label htmlFor={props.id}>{label}</label>
    <input
      {...props}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      aria-invalid={!!error}
      aria-describedby={error ? `${props.id}-error` : undefined}
    />
    {error && (
      <div 
        id={`${props.id}-error`} 
        role="alert" 
        aria-live="polite"
      >
        {error}
      </div>
    )}
  </div>
);
```

## Заключение

Страница "Оформление заказа" представляет собой ключевой компонент marketplace платформы с:

- **Интуитивным процессом оформления** с выбором способа получения и оплаты
- **Адаптивным дизайном** для всех устройств
- **Интерактивными картами** для выбора пунктов самовывоза
- **Автоматическим расчетом стоимости** заказа
- **Валидацией данных** и обработкой ошибок
- **SEO-оптимизированной структурой**
- **Доступностью для всех пользователей**

Страница обеспечивает отличный пользовательский опыт при завершении покупки, с возможностью выбора удобного способа получения и оплаты, а также простого процесса оформления заказа.
