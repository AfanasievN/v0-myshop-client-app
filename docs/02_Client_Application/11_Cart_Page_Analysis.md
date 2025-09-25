# Анализ страницы "Корзина" (Cart Page)

## Обзор

Страница "Корзина" представляет собой интерфейс для управления выбранными товарами перед оформлением заказа. Дизайн адаптивный, с отдельными макетами для десктопной и мобильной версий, обеспечивающими удобство использования на разных устройствах. Страница включает список товаров, сводку заказа, рекомендации и различные интерактивные элементы.

## Связанные документы

### 🏗️ **Архитектура**
- [Архитектура приложения](01_App_Architecture.md) - Общая архитектура и FSD
- [Структура веб-приложения](06_Web_Application_Structure.md) - Навигационная структура
- [API интеграция](03_API_Integration.md) - Backend интеграция

### 🔗 **Связанные страницы**
- [Главная страница](08_Homepage_Analysis.md) - Переход из хедера
- [Страница товара](10_Product_Page_Reviews_Analysis.md) - Добавление товаров в корзину
- [Каталог товаров](12_Catalog_Page_Analysis.md) - Добавление товаров из каталога
- [Акции](14_Promotions_Page_Analysis.md) - Добавление товаров по акциям
- [Оформление заказа](16_Order_Placement_Page_Analysis.md) - Переход к оформлению
- [Авторизация](15_Auth_Popup_Analysis.md) - Вход для сохранения корзины

### 🛍️ **Пользовательские сценарии**
- [Мои заказы](19_My_Orders_Page_Analysis.md) - История заказов после покупки
- [Возвраты](20_Returns_Page_Analysis.md) - Возврат товаров из корзины
- [Доставка и оплата](21_Delivery_Payment_Page_Analysis.md) - Условия доставки

## Структура страницы

### 1. Верхняя панель (Header)
**Элементы**:
- Логотип "shop" (лайм-зеленый)
- Поисковая строка с плейсхолдером "Я ищу..." (только на десктопе)
- Иконки: Профиль, Избранное (сердце), Корзина (с счетчиком товаров)
- На мобильной версии: Меню-гамбургер, Выбор города, Поиск, Корзина

**FSD структура**: `widgets/header/`

### 2. Заголовок страницы
**Текст**: "В корзине 3 товара"
**Назначение**: Информирует пользователя о количестве товаров в корзине.

**FSD структура**: `features/cart/ui/CartHeader.tsx`

### 3. Список товаров в корзине (Cart Items List)

#### Общие элементы для каждого товара:
- **Изображение товара**: Миниатюра продукта.
- **Название товара**: Полное наименование (например, "Смартфон Apple iPhone 11 Pro Max 256 GB, Midnight Green").
- **Продавец**: Указание продавца (например, "Продавец: Darwin", "Продавец: Enter", "Продавец: Bomba").
- **Количество**: Селектор количества товара.
- **Цена**: Текущая цена товара.
- **Рассрочка**: Информация о возможности покупки в рассрочку (например, "от 1250 лей/месяц").
- **Иконка "Избранное"**: Добавить товар в избранное.
- **Иконка "Удалить"**: Удалить товар из корзины.

#### Десктопная версия:
- Товары расположены вертикально, каждый в отдельном блоке.
- Селектор количества представлен кнопками "-", "1", "+".
- Для iPhone 11 Pro Max: 20 245 лей.
- Для Apple AirPods Pro 2020: 8 245 лей.
- Для Apple Watch Series 6, 42 mm: 15 245 лей.

#### Мобильная версия:
- Аналогичная структура, но более компактная.
- Селектор количества может быть выпадающим списком (показан на скриншотах).
- **Пример выпадающего списка количества**:
    - Открывается по нажатию на текущее количество.
    - Содержит числа от 1 до 10+, а также поле для ввода количества (макс. 100 шт).
    - Активное выбранное количество отмечено галочкой.

#### Специальные состояния товаров:
- **Подарочный товар**: "Подарок при покупке" (например, "Ремешок Solo Loop, deep navy, 42 mm, размер 5"). Отображается как отдельный элемент под основным товаром, к которому он прилагается.
- **Удаленный товар**: Сообщение "Вы удалили товар MacBook Pro 2020 19 1 TB SSD, 32 GB RAM..." с кнопками "Отменить" и "Добавить в избранное".

**Компонент с shadcn/ui**:
```typescript
// entities/cart/ui/CartItem.tsx
import { Card, CardContent } from "@/shared/ui/card"
import { Button } from "@/shared/ui/button"
import { Badge } from "@/shared/ui/badge"
import { Input } from "@/shared/ui/input"
import { Heart, Trash2, Minus, Plus } from "lucide-react"
import { useCartStore } from "@/entities/cart/store"
import { useState } from "react"

interface CartItemProps {
  item: CartItem
}

export function CartItem({ item }: CartItemProps) {
  const { updateQuantity, removeFromCart, addToFavorites } = useCartStore()
  const [quantity, setQuantity] = useState(item.quantity)

  const handleQuantityChange = async (newQuantity: number) => {
    if (newQuantity < 1) return
    setQuantity(newQuantity)
    await updateQuantity(item.product_id, newQuantity)
  }

  const handleRemove = async () => {
    await removeFromCart(item.product_id)
  }

  const handleAddToFavorites = async () => {
    await addToFavorites(item.product_id)
  }

  return (
    <Card className="p-4">
      <CardContent className="p-0">
        <div className="flex items-center space-x-4">
          {/* Изображение товара */}
          <div className="w-20 h-20 flex-shrink-0">
            <img
              src={item.product.image}
              alt={item.product.name}
              className="w-full h-full object-cover rounded-lg"
            />
          </div>

          {/* Информация о товаре */}
          <div className="flex-1 min-w-0">
            <h3 className="font-medium text-sm line-clamp-2 mb-1">
              {item.product.name}
            </h3>
            <p className="text-xs text-gray-500 mb-2">
              Продавец: {item.seller.name}
            </p>
            
            {/* Цена и рассрочка */}
            <div className="space-y-1">
              <div className="text-lg font-bold">{item.price} MDL</div>
              <div className="text-xs text-gray-600">
                от {item.installment} лей/месяц
              </div>
            </div>
          </div>

          {/* Управление количеством */}
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleQuantityChange(quantity - 1)}
              disabled={quantity <= 1}
              className="h-8 w-8 p-0"
            >
              <Minus className="h-4 w-4" />
            </Button>
            
            <Input
              type="number"
              value={quantity}
              onChange={(e) => handleQuantityChange(parseInt(e.target.value) || 1)}
              className="w-16 h-8 text-center"
              min="1"
              max="100"
            />
            
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleQuantityChange(quantity + 1)}
              className="h-8 w-8 p-0"
            >
              <Plus className="h-4 w-4" />
            </Button>
          </div>

          {/* Действия */}
          <div className="flex flex-col space-y-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={handleAddToFavorites}
              className="h-8 w-8 p-0"
            >
              <Heart className="h-4 w-4" />
            </Button>
            
            <Button
              variant="ghost"
              size="sm"
              onClick={handleRemove}
              className="h-8 w-8 p-0 text-red-500 hover:text-red-700"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Подарочный товар */}
        {item.gift && (
          <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-lg">
            <div className="flex items-center space-x-2">
              <Badge variant="secondary" className="bg-green-100 text-green-800">
                Подарок
              </Badge>
              <span className="text-sm text-green-800">{item.gift.name}</span>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
```

**FSD структура**:
```
entities/cart/model/cartStore.ts
entities/cart/ui/CartItem.tsx
features/cart/remove-item/ui/RemoveCartItemButton.tsx
features/cart/update-quantity/ui/UpdateQuantitySelector.tsx
```

### 4. Сводка заказа (Order Summary)
**Расположение**: Правая колонка на десктопе, нижняя часть страницы на мобильной версии.
**Элементы**:
- **Вес заказа**: "1,4 кг"
- **Товары (количество)**: "Товары (3): 45 465 лей"
- **Скидка на товары**: "-2 246 лей"
- **Итого**: "43 465 лей" (выделено жирным)
- **Кнопка "Перейти к оформлению"**: Основное действие для перехода к следующему шагу.
- **Поле для промокода**: "Промокод на скидку" с кнопкой "Применить".
- **Кнопка "Купить в кредит"**: Отдельная кнопка для оформления кредита.
- **Информация о кредите**: "Вы можете выбрать срок кредитования и ежемесячный платеж самостоятельно" (с иконкой информации).

**Компонент с shadcn/ui**:
```typescript
// widgets/cart-summary/ui/CartSummary.tsx
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/card"
import { Button } from "@/shared/ui/button"
import { Input } from "@/shared/ui/input"
import { Badge } from "@/shared/ui/badge"
import { Separator } from "@/shared/ui/separator"
import { Info, CreditCard, ShoppingCart } from "lucide-react"
import { useCartStore } from "@/entities/cart/store"
import { useState } from "react"

export function CartSummary() {
  const { items, getTotalPrice, getItemsCount, applyPromoCode } = useCartStore()
  const [promoCode, setPromoCode] = useState("")
  const [promoLoading, setPromoLoading] = useState(false)
  
  const totalPrice = getTotalPrice()
  const itemsCount = getItemsCount()
  const discount = 2246 // Пример скидки
  const finalPrice = totalPrice - discount

  const handleApplyPromoCode = async () => {
    if (!promoCode.trim()) return
    
    setPromoLoading(true)
    try {
      await applyPromoCode(promoCode)
    } catch (error) {
      console.error("Error applying promo code:", error)
    } finally {
      setPromoLoading(false)
    }
  }

  return (
    <Card className="sticky top-4">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <ShoppingCart className="w-5 h-5" />
          <span>Сводка заказа</span>
        </CardTitle>
      </CardHeader>
      
      <CardContent className="space-y-4">
        {/* Информация о заказе */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span>Вес заказа:</span>
            <span>1,4 кг</span>
          </div>
          
          <div className="flex justify-between text-sm">
            <span>Товары ({itemsCount}):</span>
            <span>{totalPrice.toLocaleString()} лей</span>
          </div>
          
          <div className="flex justify-between text-sm text-green-600">
            <span>Скидка на товары:</span>
            <span>-{discount.toLocaleString()} лей</span>
          </div>
          
          <Separator />
          
          <div className="flex justify-between text-lg font-bold">
            <span>Итого:</span>
            <span>{finalPrice.toLocaleString()} лей</span>
          </div>
        </div>

        {/* Промокод */}
        <div className="space-y-2">
          <div className="flex space-x-2">
            <Input
              placeholder="Промокод на скидку"
              value={promoCode}
              onChange={(e) => setPromoCode(e.target.value)}
              className="flex-1"
            />
            <Button
              onClick={handleApplyPromoCode}
              disabled={promoLoading || !promoCode.trim()}
              size="sm"
            >
              {promoLoading ? "..." : "Применить"}
            </Button>
          </div>
        </div>

        {/* Кнопки действий */}
        <div className="space-y-3">
          <Button className="w-full" size="lg">
            Перейти к оформлению
          </Button>
          
          <Button variant="outline" className="w-full" size="lg">
            <CreditCard className="w-4 h-4 mr-2" />
            Купить в кредит
          </Button>
        </div>

        {/* Информация о кредите */}
        <div className="flex items-start space-x-2 p-3 bg-[#A0C5CA]/10 rounded-lg">
          <Info className="w-4 h-4 text-[#A0C5CA] mt-0.5 flex-shrink-0" />
          <p className="text-xs text-[#A0C5CA]">
            Вы можете выбрать срок кредитования и ежемесячный платеж самостоятельно
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
```

**FSD структура**:
```
widgets/cart-summary/ui/CartSummary.tsx
features/checkout/initiate-checkout/ui/CheckoutButton.tsx
features/promo-code/apply-promo-code/ui/PromoCodeInput.tsx
features/credit-purchase/ui/CreditPurchaseButton.tsx
```

### 5. Вам может пригодиться (You might also like)
**Назначение**: Секция с рекомендованными товарами, которые могут заинтересовать пользователя.
**Элементы**:
- Заголовок: "Вам может пригодиться"
- Кнопка "Посмотреть все >"
- Горизонтальный список карточек товаров:
    - **Защитное стекло на iPhone 11 Pro max**: 200 лей (скидка -36%)
    - **Зарядное устройство для iPhone 5A**: 180 лей (скидка -10%)
    - **Силиконовый чехол для iPhone 11 Pro Max**: 400 лей (скидка -4%)
    - **Наушники AirPods Air 2019 (в беспроводном...)**: 3 245 лей
    - **Беспроводная зарядка Elogo для техники Apple**: 2 000 лей
- Каждая карточка имеет кнопку "В корзину".

**FSD структура**:
```
widgets/recommended-products/ui/RecommendedProducts.tsx
features/product-card/ui/ProductCard.tsx
```

### 6. Нижняя панель (Footer)
**Элементы**:
- Логотип "shop"
- Ссылки на разделы: "Как купить", "Оплата и доставка", "Возврат", "Помощь"
- Ссылки для партнеров: "Как начать продавать", "Справка для партнеров", "Партнерская программа"
- Ссылки на мобильные приложения: Google Play, App Store (с QR-кодом)
- Социальные сети: @myshop.md, Facebook, Instagram, LinkedIn
- Копирайт: "©2020 My Shop Srl. Все права защищены."

**FSD структура**: `widgets/footer/`

## Адаптивность

- **Десктопная версия**: Широкий макет с двумя колонками (список товаров слева, сводка заказа справа).
- **Мобильная версия**: Одноколоночный макет, где все секции расположены вертикально. Нижняя навигация (с иконками Главная, Каталог, Профиль, Избранное, Корзина) присутствует на мобильной версии для быстрого доступа.

## FSD Архитектура для страницы "Корзина"

```
src/
├── pages/cart/                 # Страница корзины
│   ├── ui/CartPage.tsx
│   └── index.ts
├── widgets/header/             # Шапка сайта
├── widgets/footer/             # Подвал сайта
├── widgets/cart-summary/       # Виджет сводки заказа
│   ├── ui/CartSummary.tsx
│   └── index.ts
├── widgets/recommended-products/ # Виджет рекомендованных товаров
│   ├── ui/RecommendedProducts.tsx
│   └── index.ts
├── features/cart/              # Функции, связанные с корзиной
│   ├── remove-item/            # Удаление товара из корзины
│   │   ├── ui/RemoveCartItemButton.tsx
│   │   └── model/useRemoveCartItem.ts
│   ├── update-quantity/        # Обновление количества товара
│   │   ├── ui/UpdateQuantitySelector.tsx
│   │   └── model/useUpdateCartQuantity.ts
│   ├── apply-promo-code/       # Применение промокода
│   │   ├── ui/PromoCodeInput.tsx
│   │   └── model/useApplyPromoCode.ts
│   └── initiate-checkout/      # Инициирование оформления заказа
│       ├── ui/CheckoutButton.tsx
│       └── model/useCheckout.ts
├── entities/cart/              # Сущность корзины
│   ├── model/cartStore.ts      # Zustand store для корзины
│   ├── api/cartApi.ts
│   ├── lib/cartUtils.ts
│   └── ui/CartItem.tsx         # Компонент отображения одного товара в корзине
├── entities/product/           # Сущность товара
│   ├── model/productStore.ts
│   ├── api/productApi.ts
│   └── ui/ProductCard.tsx
└── shared/                     # Переиспользуемые ресурсы
    ├── ui/                     # Общие UI компоненты (Button, Input, Card, Badge, etc.)
    ├── lib/
    ├── api/
    └── types/
```

## Компоненты и их реализация

### Основная страница корзины
```typescript
// pages/cart/ui/CartPage.tsx
import { useCart } from '@/entities/cart';
import { CartHeader } from '@/features/cart';
import { CartItemsList } from '@/widgets/cart-items';
import { CartSummary } from '@/widgets/cart-summary';
import { RecommendedProducts } from '@/widgets/recommended-products';

export function CartPage() {
  const { items, totalItems, isLoading } = useCart();

  if (isLoading) {
    return <CartPageSkeleton />;
  }

  if (items.length === 0) {
    return <EmptyCart />;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <CartHeader totalItems={totalItems} />
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <CartItemsList items={items} />
        </div>
        
        <div className="lg:col-span-1">
          <CartSummary items={items} />
        </div>
      </div>
      
      <RecommendedProducts />
    </div>
  );
}
```

### Заголовок корзины
```typescript
// features/cart/ui/CartHeader.tsx
interface CartHeaderProps {
  totalItems: number;
}

export function CartHeader({ totalItems }: CartHeaderProps) {
  return (
    <div className="mb-6">
      <h1 className="text-2xl font-bold">
        В корзине {totalItems} {totalItems === 1 ? 'товар' : 'товара'}
      </h1>
    </div>
  );
}
```

### Список товаров в корзине
```typescript
// widgets/cart-items/ui/CartItemsList.tsx
import { CartItem } from '@/entities/cart';

interface CartItemsListProps {
  items: CartItem[];
}

export function CartItemsList({ items }: CartItemsListProps) {
  return (
    <div className="space-y-4">
      {items.map((item) => (
        <CartItem key={item.id} item={item} />
      ))}
    </div>
  );
}

// entities/cart/ui/CartItem.tsx
import { UpdateQuantitySelector } from '@/features/cart/update-quantity';
import { RemoveCartItemButton } from '@/features/cart/remove-item';
import { AddToFavoritesButton } from '@/features/favorites';

interface CartItemProps {
  item: CartItem;
}

export function CartItem({ item }: CartItemProps) {
  return (
    <div className="border border-border rounded-lg p-4">
      <div className="flex items-start space-x-4">
        <Image
          src={item.product.image}
          alt={item.product.name}
          className="w-20 h-20 object-cover rounded"
        />
        
        <div className="flex-1">
          <h3 className="font-medium text-sm line-clamp-2">
            {item.product.name}
          </h3>
          
          <p className="text-sm text-muted-foreground mt-1">
            Продавец: {item.seller.name}
          </p>
          
          <div className="flex items-center justify-between mt-4">
            <UpdateQuantitySelector 
              itemId={item.id}
              currentQuantity={item.quantity}
              maxQuantity={item.product.stock}
            />
            
            <div className="text-right">
              <div className="font-bold text-lg">
                {item.totalPrice} MDL
              </div>
              {item.installmentPrice && (
                <div className="text-sm text-muted-foreground">
                  от {item.installmentPrice} лей/месяц
                </div>
              )}
            </div>
          </div>
        </div>
        
        <div className="flex flex-col space-y-2">
          <AddToFavoritesButton productId={item.product.id} />
          <RemoveCartItemButton itemId={item.id} />
        </div>
      </div>
      
      {/* Подарочный товар */}
      {item.giftItem && (
        <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-lg">
          <div className="flex items-center space-x-2">
            <Gift className="w-4 h-4 text-green-600" />
            <span className="text-sm font-medium text-green-800">
              Подарок при покупке
            </span>
          </div>
          <p className="text-sm text-green-700 mt-1">
            {item.giftItem.name}
          </p>
        </div>
      )}
    </div>
  );
}
```

### Селектор количества (мобильная версия)
```typescript
// features/cart/update-quantity/ui/UpdateQuantitySelector.tsx
import { useState } from 'react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/shared/ui/select';

interface UpdateQuantitySelectorProps {
  itemId: string;
  currentQuantity: number;
  maxQuantity: number;
}

export function UpdateQuantitySelector({ 
  itemId, 
  currentQuantity, 
  maxQuantity 
}: UpdateQuantitySelectorProps) {
  const { updateQuantity } = useUpdateCartQuantity();
  
  const handleQuantityChange = (newQuantity: number) => {
    updateQuantity(itemId, newQuantity);
  };

  return (
    <div className="flex items-center space-x-2">
      <Button
        variant="outline"
        size="sm"
        onClick={() => handleQuantityChange(currentQuantity - 1)}
        disabled={currentQuantity <= 1}
      >
        -
      </Button>
      
      <Select value={currentQuantity.toString()} onValueChange={(value) => handleQuantityChange(parseInt(value))}>
        <SelectTrigger className="w-16">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {Array.from({ length: Math.min(maxQuantity, 10) }, (_, i) => i + 1).map((num) => (
            <SelectItem key={num} value={num.toString()}>
              {num}
            </SelectItem>
          ))}
          {maxQuantity > 10 && (
            <SelectItem value="custom">
              Другое количество
            </SelectItem>
          )}
        </SelectContent>
      </Select>
      
      <Button
        variant="outline"
        size="sm"
        onClick={() => handleQuantityChange(currentQuantity + 1)}
        disabled={currentQuantity >= maxQuantity}
      >
        +
      </Button>
    </div>
  );
}
```

### Сводка заказа
```typescript
// widgets/cart-summary/ui/CartSummary.tsx
import { PromoCodeInput } from '@/features/cart/apply-promo-code';
import { CheckoutButton } from '@/features/checkout/initiate-checkout';
import { CreditPurchaseButton } from '@/features/credit-purchase';

interface CartSummaryProps {
  items: CartItem[];
}

export function CartSummary({ items }: CartSummaryProps) {
  const totalWeight = items.reduce((sum, item) => sum + item.product.weight * item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + item.totalPrice, 0);
  const discount = items.reduce((sum, item) => sum + item.discount, 0);
  const total = subtotal - discount;

  return (
    <div className="bg-gray-50 p-6 rounded-lg sticky top-4">
      <h3 className="text-lg font-semibold mb-4">Сводка заказа</h3>
      
      <div className="space-y-3">
        <div className="flex justify-between text-sm">
          <span>Вес заказа:</span>
          <span>{totalWeight.toFixed(1)} кг</span>
        </div>
        
        <div className="flex justify-between text-sm">
          <span>Товары ({items.length}):</span>
          <span>{subtotal.toLocaleString()} лей</span>
        </div>
        
        {discount > 0 && (
          <div className="flex justify-between text-sm text-green-600">
            <span>Скидка на товары:</span>
            <span>-{discount.toLocaleString()} лей</span>
          </div>
        )}
        
        <div className="border-t border-gray-200 pt-3">
          <div className="flex justify-between font-bold text-lg">
            <span>Итого:</span>
            <span>{total.toLocaleString()} лей</span>
          </div>
        </div>
      </div>
      
      <div className="mt-6 space-y-4">
        <PromoCodeInput />
        
        <CheckoutButton 
          items={items}
          total={total}
          className="w-full"
        />
        
        <CreditPurchaseButton 
          items={items}
          total={total}
          className="w-full"
        />
        
        <div className="flex items-start space-x-2 text-xs text-gray-600">
          <Info className="w-4 h-4 mt-0.5" />
          <span>
            Вы можете выбрать срок кредитования и ежемесячный платеж самостоятельно
          </span>
        </div>
      </div>
    </div>
  );
}
```

### Поле для промокода
```typescript
// features/cart/apply-promo-code/ui/PromoCodeInput.tsx
import { useState } from 'react';
import { useApplyPromoCode } from '../model/useApplyPromoCode';

export function PromoCodeInput() {
  const [code, setCode] = useState('');
  const { applyPromoCode, isLoading } = useApplyPromoCode();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (code.trim()) {
      await applyPromoCode(code.trim());
      setCode('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex space-x-2">
      <Input
        value={code}
        onChange={(e) => setCode(e.target.value)}
        placeholder="Промокод на скидку"
        className="flex-1"
      />
      <Button 
        type="submit" 
        variant="outline"
        disabled={isLoading || !code.trim()}
      >
        {isLoading ? 'Применяется...' : 'Применить'}
      </Button>
    </form>
  );
}
```

### Рекомендованные товары
```typescript
// widgets/recommended-products/ui/RecommendedProducts.tsx
import { useRecommendedProducts } from '@/entities/product';
import { ProductCard } from '@/features/product-card';

export function RecommendedProducts() {
  const { products, isLoading } = useRecommendedProducts();

  if (isLoading) {
    return <RecommendedProductsSkeleton />;
  }

  return (
    <div className="mt-12">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold">Вам может пригодиться</h2>
        <Button variant="link">
          Посмотреть все >
        </Button>
      </div>
      
      <div className="overflow-x-auto">
        <div className="flex space-x-4 pb-4">
          {products.map((product) => (
            <div key={product.id} className="flex-shrink-0 w-48">
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
```

## Zustand Store для корзины с Supabase интеграцией

### Store для корзины
```typescript
// entities/cart/store/useCartStore.ts
import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { supabase } from '@/shared/api/supabase'

interface CartItem {
  id: string
  product_id: string
  user_id: string
  quantity: number
  price: number
  installment: number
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
  gift?: {
    id: string
    name: string
    image: string
  }
  created_at: string
  updated_at: string
}

interface CartStore {
  items: CartItem[]
  loading: boolean
  error: string | null
  promoCode: string | null
  discount: number
  fetchCartItems: () => Promise<void>
  addToCart: (item: Omit<CartItem, 'id' | 'created_at' | 'updated_at'>) => Promise<void>
  removeFromCart: (productId: string) => Promise<void>
  updateQuantity: (productId: string, quantity: number) => Promise<void>
  clearCart: () => Promise<void>
  applyPromoCode: (code: string) => Promise<void>
  removePromoCode: () => void
  addToFavorites: (productId: string) => Promise<void>
  getTotalPrice: () => number
  getItemsCount: () => number
  getFinalPrice: () => number
  clearError: () => void
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      loading: false,
      error: null,
      promoCode: null,
      discount: 0,

      fetchCartItems: async () => {
        set({ loading: true, error: null })
        
        try {
          const { data, error } = await supabase
            .from('cart_items')
            .select(`
              *,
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
            `)
            .order('created_at', { ascending: false })
          
          if (error) throw error
          
          set({ items: data || [], loading: false })
        } catch (error: any) {
          set({ error: error.message, loading: false })
        }
      },

      addToCart: async (item) => {
        set({ loading: true, error: null })
        
        try {
          const { data, error } = await supabase
            .from('cart_items')
            .insert(item)
            .select(`
              *,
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
            `)
            .single()
          
          if (error) throw error
          
          set((state) => ({
            items: [data, ...state.items],
            loading: false
          }))
        } catch (error: any) {
          set({ error: error.message, loading: false })
          throw error
        }
      },

      removeFromCart: async (productId) => {
        set({ loading: true, error: null })
        
        try {
          const { error } = await supabase
            .from('cart_items')
            .delete()
            .eq('product_id', productId)
          
          if (error) throw error
          
          set((state) => ({
            items: state.items.filter(item => item.product_id !== productId),
            loading: false
          }))
        } catch (error: any) {
          set({ error: error.message, loading: false })
          throw error
        }
      },

      updateQuantity: async (productId, quantity) => {
        set({ loading: true, error: null })
        
        try {
          const { error } = await supabase
            .from('cart_items')
            .update({ quantity })
            .eq('product_id', productId)
          
          if (error) throw error
          
          set((state) => ({
            items: state.items.map(item =>
              item.product_id === productId ? { ...item, quantity } : item
            ),
            loading: false
          }))
        } catch (error: any) {
          set({ error: error.message, loading: false })
          throw error
        }
      },

      clearCart: async () => {
        set({ loading: true, error: null })
        
        try {
          const { error } = await supabase
            .from('cart_items')
            .delete()
            .neq('id', '00000000-0000-0000-0000-000000000000')
          
          if (error) throw error
          
          set({ items: [], loading: false })
        } catch (error: any) {
          set({ error: error.message, loading: false })
          throw error
        }
      },

      applyPromoCode: async (code) => {
        set({ loading: true, error: null })
        
        try {
          const { data, error } = await supabase
            .from('promo_codes')
            .select('*')
            .eq('code', code)
            .eq('is_active', true)
            .single()
          
          if (error) throw error
          
          if (data) {
            set({
              promoCode: code,
              discount: data.discount_amount || 0,
              loading: false
            })
          } else {
            set({ error: 'Промокод не найден', loading: false })
          }
        } catch (error: any) {
          set({ error: error.message, loading: false })
        }
      },

      removePromoCode: () => {
        set({ promoCode: null, discount: 0 })
      },

      addToFavorites: async (productId) => {
        try {
          const { error } = await supabase
            .from('user_favorites')
            .insert({ product_id: productId })
          
          if (error) throw error
        } catch (error) {
          console.error('Error adding to favorites:', error)
        }
      },

      getTotalPrice: () => {
        const { items } = get()
        return items.reduce((total, item) => total + (item.price * item.quantity), 0)
      },

      getItemsCount: () => {
        const { items } = get()
        return items.reduce((total, item) => total + item.quantity, 0)
      },

      getFinalPrice: () => {
        const { getTotalPrice, discount } = get()
        return getTotalPrice() - discount
      },

      clearError: () => set({ error: null })
    }),
    {
      name: 'cart-store',
      partialize: (state) => ({ 
        items: state.items,
        promoCode: state.promoCode,
        discount: state.discount
      }),
    }
  )
)
```

### Состояние пустой корзины
```typescript
// pages/cart/ui/EmptyCart.tsx
import { ShoppingCart, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export function EmptyCart() {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="text-center">
        <ShoppingCart className="w-24 h-24 text-gray-300 mx-auto mb-6" />
        <h2 className="text-2xl font-bold text-gray-900 mb-4">
          Ваша корзина пуста
        </h2>
        <p className="text-gray-600 mb-8">
          Добавьте товары в корзину, чтобы продолжить покупки
        </p>
        <Button asChild>
          <Link to="/catalog">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Перейти к покупкам
          </Link>
        </Button>
      </div>
    </div>
  );
}
```

### Уведомление об удаленном товаре
```typescript
// features/cart/remove-item/ui/RemovedItemNotification.tsx
import { useState } from 'react';
import { useUndoRemoveItem, useAddToFavorites } from '../model';

interface RemovedItemNotificationProps {
  removedItem: CartItem;
  onDismiss: () => void;
}

export function RemovedItemNotification({ 
  removedItem, 
  onDismiss 
}: RemovedItemNotificationProps) {
  const { undoRemoveItem } = useUndoRemoveItem();
  const { addToFavorites } = useAddToFavorites();

  const handleUndo = () => {
    undoRemoveItem(removedItem);
    onDismiss();
  };

  const handleAddToFavorites = () => {
    addToFavorites(removedItem.product.id);
    onDismiss();
  };

  return (
    <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-4">
      <div className="flex items-start space-x-3">
        <Trash2 className="w-5 h-5 text-yellow-600 mt-0.5" />
        <div className="flex-1">
          <p className="text-sm text-yellow-800">
            Вы удалили товар {removedItem.product.name}
          </p>
          <div className="flex space-x-2 mt-2">
            <Button 
              variant="outline" 
              size="sm"
              onClick={handleUndo}
            >
              Отменить
            </Button>
            <Button 
              variant="outline" 
              size="sm"
              onClick={handleAddToFavorites}
            >
              Добавить в избранное
            </Button>
          </div>
        </div>
        <Button 
          variant="ghost" 
          size="sm"
          onClick={onDismiss}
        >
          <X className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}
```

## Состояния и интерактивность

### Состояния загрузки
```typescript
// pages/cart/ui/CartPageSkeleton.tsx
export function CartPageSkeleton() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="animate-pulse">
        <div className="h-8 bg-gray-200 rounded w-48 mb-6"></div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            {Array.from({ length: 3 }).map((_, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-start space-x-4">
                  <div className="w-20 h-20 bg-gray-200 rounded"></div>
                  <div className="flex-1 space-y-2">
                    <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                    <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                    <div className="h-4 bg-gray-200 rounded w-1/4"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="lg:col-span-1">
            <div className="bg-gray-50 p-6 rounded-lg">
              <div className="h-6 bg-gray-200 rounded w-32 mb-4"></div>
              <div className="space-y-3">
                <div className="h-4 bg-gray-200 rounded w-full"></div>
                <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                <div className="h-4 bg-gray-200 rounded w-1/2"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
```

### Анимации
```typescript
// entities/cart/ui/CartItem.tsx
import { motion, AnimatePresence } from 'framer-motion';

export function CartItem({ item }: CartItemProps) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.2 }}
      className="border border-gray-200 rounded-lg p-4"
    >
      {/* Содержимое товара */}
    </motion.div>
  );
}
```

## Интеграция с бэкендом

### API endpoints
```typescript
// entities/cart/api/cartApi.ts
export const cartApi = {
  getCart: () => api.get<CartItem[]>('/cart'),
  addToCart: (productId: string, quantity: number, options?: ProductOptions) => 
    api.post<CartItem>('/cart/items', { productId, quantity, options }),
  updateQuantity: (itemId: string, quantity: number) => 
    api.put<CartItem>(`/cart/items/${itemId}`, { quantity }),
  removeItem: (itemId: string) => 
    api.delete(`/cart/items/${itemId}`),
  applyPromoCode: (code: string) => 
    api.post<{ discount: number }>('/cart/promo-code', { code }),
  clearCart: () => 
    api.delete('/cart'),
};
```

### Zustand store
```typescript
// entities/cart/model/cartStore.ts
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface CartStore {
  items: CartItem[];
  loading: boolean;
  error: string | null;
  appliedPromoCode: string | null;
  discount: number;
  
  // Actions
  fetchCart: () => Promise<void>;
  addToCart: (productId: string, quantity: number, options?: ProductOptions) => Promise<void>;
  updateQuantity: (itemId: string, quantity: number) => Promise<void>;
  removeItem: (itemId: string) => Promise<void>;
  applyPromoCode: (code: string) => Promise<void>;
  clearCart: () => Promise<void>;
  
  // Computed
  getTotalItems: () => number;
  getSubtotal: () => number;
  getTotal: () => number;
  getTotalWeight: () => number;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      loading: false,
      error: null,
      appliedPromoCode: null,
      discount: 0,
      
      fetchCart: async () => {
        set({ loading: true, error: null });
        try {
          const items = await cartApi.getCart();
          set({ items, loading: false });
        } catch (error) {
          set({ error: error.message, loading: false });
        }
      },
      
      addToCart: async (productId, quantity, options) => {
        try {
          const newItem = await cartApi.addToCart(productId, quantity, options);
          set(state => ({ 
            items: [...state.items, newItem] 
          }));
        } catch (error) {
          set({ error: error.message });
        }
      },
      
      updateQuantity: async (itemId, quantity) => {
        try {
          const updatedItem = await cartApi.updateQuantity(itemId, quantity);
          set(state => ({
            items: state.items.map(item =>
              item.id === itemId ? updatedItem : item
            )
          }));
        } catch (error) {
          set({ error: error.message });
        }
      },
      
      removeItem: async (itemId) => {
        try {
          await cartApi.removeItem(itemId);
          set(state => ({
            items: state.items.filter(item => item.id !== itemId)
          }));
        } catch (error) {
          set({ error: error.message });
        }
      },
      
      applyPromoCode: async (code) => {
        try {
          const { discount } = await cartApi.applyPromoCode(code);
          set({ appliedPromoCode: code, discount });
        } catch (error) {
          set({ error: error.message });
        }
      },
      
      clearCart: async () => {
        try {
          await cartApi.clearCart();
          set({ items: [], appliedPromoCode: null, discount: 0 });
        } catch (error) {
          set({ error: error.message });
        }
      },
      
      getTotalItems: () => {
        return get().items.reduce((sum, item) => sum + item.quantity, 0);
      },
      
      getSubtotal: () => {
        return get().items.reduce((sum, item) => sum + item.totalPrice, 0);
      },
      
      getTotal: () => {
        const { getSubtotal, discount } = get();
        return getSubtotal() - discount;
      },
      
      getTotalWeight: () => {
        return get().items.reduce((sum, item) => sum + (item.product.weight * item.quantity), 0);
      },
    }),
    {
      name: 'cart-storage',
      partialize: (state) => ({ items: state.items }),
    }
  )
);
```

Этот анализ страницы корзины обеспечивает полное понимание структуры, компонентов и функциональности, необходимых для реализации современного интерфейса управления корзиной покупок в маркетплейсе.
