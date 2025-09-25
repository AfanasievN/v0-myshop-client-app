# Анализ страницы товара с вкладкой "Отзывы" и попапа "Добавление в корзину"

## Обзор

Страница товара с открытой вкладкой "Отзывы" представляет собой детальное представление продукта iPhone 11 Pro Max с акцентом на пользовательские отзывы и оценки. Дизайн включает в себя основную информацию о товаре, галерею изображений, характеристики, подробную секцию отзывов и всплывающее окно подтверждения добавления в корзину.

## Структура страницы товара

### 1. Верхняя панель (Header)
**Элементы**:
- Логотип "shop" (лайм-зеленый)
- Поисковая строка с плейсхолдером "Я ищу..."
- Иконки: Профиль, Избранное (сердце), Корзина (с счетчиком "1")

**FSD структура**: `widgets/header/`

### 2. Хлебные крошки (Breadcrumbs)
**Навигация**: Главная > Apple > iPhone 11 Pro Max
**Назначение**: Помогает пользователю ориентироваться в структуре каталога

**FSD структура**: `shared/ui/breadcrumbs/`

### 3. Основная информация о товаре

#### 3.1. Заголовок и рейтинг
- **Название**: "Apple iPhone 11 Pro Max, Apple phone, Smartphone 256 GB, Midnight Green"
- **Рейтинг**: 4.5 звезды из 5
- **Количество отзывов**: 100 отзывов
- **Код товара**: 0797600323

**FSD структура**:
```typescript
// entities/product/ui/ProductHeader.tsx
export function ProductHeader({ product }: { product: Product }) {
  return (
    <div className="space-y-2">
      <h1 className="text-2xl font-bold">{product.name}</h1>
      <div className="flex items-center space-x-4">
        <ProductRating rating={product.rating} reviewsCount={product.reviewsCount} />
        <span className="text-sm text-gray-500">Код: {product.code}</span>
      </div>
    </div>
  );
}
```

#### 3.2. Галерея изображений
- **Основное изображение**: Крупное изображение iPhone 11 Pro Max в цвете Midnight Green
- **Миниатюры**: Вертикальный список из 8-9 миниатюрных изображений
- **Функциональность**: Переключение между изображениями по клику

**FSD структура**:
```typescript
// features/product-gallery/ui/ProductGallery.tsx
import { useState } from 'react';
import { Image } from '@/shared/ui/image';

interface ProductGalleryProps {
  images: string[];
  productName: string;
}

export function ProductGallery({ images, productName }: ProductGalleryProps) {
  const [selectedImage, setSelectedImage] = useState(0);

  return (
    <div className="flex space-x-4">
      {/* Миниатюры */}
      <div className="flex flex-col space-y-2">
        {images.map((image, index) => (
          <button
            key={index}
            onClick={() => setSelectedImage(index)}
            className={`w-16 h-16 border-2 rounded-lg overflow-hidden ${
              selectedImage === index ? 'border-orange-500' : 'border-gray-200'
            }`}
          >
            <Image
              src={image}
              alt={`${productName} ${index + 1}`}
              className="w-full h-full object-cover"
            />
          </button>
        ))}
      </div>

      {/* Основное изображение */}
      <div className="flex-1">
        <Image
          src={images[selectedImage]}
          alt={productName}
          className="w-full h-96 object-contain"
        />
      </div>
    </div>
  );
}
```

#### 3.3. Детали товара и действия
- **Выбор цвета**: Midnight Green (активный), с опциями Black, White, Gold
- **Выбор памяти**: 256 GB (активный), с опциями 64 GB, 512 GB
- **Цена**: 15 860 MDL
- **Рассрочка**: "от 1 600 MDL/месяц в кредит"
- **Кнопки**: "В корзину" (оранжевая), "Купить сейчас" (оранжевая)
- **Краткие характеристики**: Диагональ экрана, ОЗУ, память, процессор, камера, батарея
- **Информация о доставке**: Доставка 1 октября, самовывоз завтра
- **Продавец**: Enter.md
- **Производитель**: Apple Inc.

**FSD структура**:
```typescript
// widgets/product-details/ui/ProductDetails.tsx
export function ProductDetails({ product }: { product: Product }) {
  return (
    <div className="space-y-6">
      <ProductOptions 
        colors={product.colors}
        storageOptions={product.storageOptions}
        selectedColor={product.selectedColor}
        selectedStorage={product.selectedStorage}
      />
      
      <ProductPricing 
        price={product.price}
        installmentPrice={product.installmentPrice}
      />
      
      <ProductActions 
        productId={product.id}
        isInStock={product.isInStock}
      />
      
      <ProductSpecs specs={product.briefSpecs} />
      
      <DeliveryInfo 
        deliveryDate="1 октября"
        pickupDate="завтра"
        city="Кишинев"
      />
      
      <SellerInfo 
        seller={product.seller}
        manufacturer={product.manufacturer}
      />
    </div>
  );
}
```

### 4. Навигационные вкладки
**Вкладки**: Обзор, Характеристики, Отзывы (активная)
**Функциональность**: Переключение между разделами информации о товаре

**FSD структура**:
```typescript
// widgets/product-tabs/ui/ProductTabs.tsx
import { useState } from 'react';

const tabs = [
  { id: 'overview', label: 'Обзор' },
  { id: 'specs', label: 'Характеристики' },
  { id: 'reviews', label: 'Отзывы' },
];

export function ProductTabs({ activeTab, onTabChange }: ProductTabsProps) {
  return (
    <div className="border-b border-gray-200">
      <nav className="flex space-x-8">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`py-4 px-1 border-b-2 font-medium text-sm ${
              activeTab === tab.id
                ? 'border-orange-500 text-orange-600'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </nav>
    </div>
  );
}
```

### 5. Секция "Отзывы" (Reviews Section)

#### 5.1. Общая статистика отзывов
- **Общий рейтинг**: 4.5 звезды
- **Распределение оценок**: График с количеством отзывов по каждой звезде
- **Фотографии покупателей**: Миниатюры фотографий, загруженных пользователями

**FSD структура**:
```typescript
// features/product-reviews/ui/ReviewsSummary.tsx
export function ReviewsSummary({ reviews }: { reviews: Review[] }) {
  const totalReviews = reviews.length;
  const averageRating = reviews.reduce((sum, review) => sum + review.rating, 0) / totalReviews;
  
  const ratingDistribution = [5, 4, 3, 2, 1].map(star => ({
    star,
    count: reviews.filter(review => review.rating === star).length,
    percentage: (reviews.filter(review => review.rating === star).length / totalReviews) * 100
  }));

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-4">
        <div className="text-3xl font-bold">{averageRating.toFixed(1)}</div>
        <div>
          <ProductRating rating={averageRating} size="lg" />
          <p className="text-sm text-muted-foreground">{totalReviews} отзывов</p>
        </div>
      </div>

      <div className="space-y-2">
        {ratingDistribution.map(({ star, count, percentage }) => (
          <div key={star} className="flex items-center space-x-2">
            <span className="text-sm w-8">{star}★</span>
            <div className="flex-1 bg-muted rounded-full h-2">
              <div 
                className="bg-[#D7DF23] h-2 rounded-full" 
                style={{ width: `${percentage}%` }}
              />
            </div>
            <span className="text-sm text-muted-foreground w-8">{count}</span>
          </div>
        ))}
      </div>

      <CustomerPhotos photos={reviews.flatMap(review => review.photos)} />
    </div>
  );
}
```

#### 5.2. Индивидуальные отзывы
**Структура отзыва**:
- Аватар и имя пользователя
- Дата отзыва
- Звездочный рейтинг
- Разделы "Достоинства" и "Недостатки"
- Подробный комментарий
- Кнопки "Полезно" и "Не полезно" с счетчиками
- Фотографии от пользователя (опционально)
- Ответ от представителя магазина (опционально)

**FSD структура**:
```typescript
// features/product-reviews/ui/ReviewCard.tsx
export function ReviewCard({ review }: { review: Review }) {
  return (
    <div className="border-b border-gray-200 py-6">
      <div className="flex items-start space-x-4">
        <Avatar src={review.user.avatar} name={review.user.name} />
        
        <div className="flex-1">
          <div className="flex items-center space-x-2 mb-2">
            <span className="font-medium">{review.user.name}</span>
            <span className="text-sm text-gray-500">{review.date}</span>
            <ProductRating rating={review.rating} size="sm" />
          </div>

          {review.pros && (
            <div className="mb-2">
              <span className="text-sm font-medium text-green-600">Достоинства: </span>
              <span className="text-sm">{review.pros}</span>
            </div>
          )}

          {review.cons && (
            <div className="mb-2">
              <span className="text-sm font-medium text-red-600">Недостатки: </span>
              <span className="text-sm">{review.cons}</span>
            </div>
          )}

          <p className="text-sm text-gray-700 mb-3">{review.comment}</p>

          {review.photos && review.photos.length > 0 && (
            <div className="flex space-x-2 mb-3">
              {review.photos.map((photo, index) => (
                <Image
                  key={index}
                  src={photo}
                  alt={`Фото от ${review.user.name}`}
                  className="w-16 h-16 object-cover rounded"
                />
              ))}
            </div>
          )}

          <div className="flex items-center space-x-4">
            <button className="flex items-center space-x-1 text-sm text-gray-600 hover:text-gray-800">
              <ThumbsUp className="w-4 h-4" />
              <span>Полезно ({review.likes})</span>
            </button>
            <button className="flex items-center space-x-1 text-sm text-gray-600 hover:text-gray-800">
              <ThumbsDown className="w-4 h-4" />
              <span>Не полезно ({review.dislikes})</span>
            </button>
          </div>

          {review.sellerResponse && (
            <div className="mt-4 p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-2 mb-2">
                <span className="text-sm font-medium text-blue-600">Ответ продавца</span>
                <span className="text-sm text-gray-500">{review.sellerResponse.date}</span>
              </div>
              <p className="text-sm text-gray-700">{review.sellerResponse.text}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
```

#### 5.3. Кнопка "Оставить отзыв"
**Функциональность**: Открывает форму для написания нового отзыва

**FSD структура**:
```typescript
// features/product-reviews/ui/ReviewForm.tsx
export function ReviewForm({ productId, onSubmit }: ReviewFormProps) {
  const [rating, setRating] = useState(0);
  const [pros, setPros] = useState('');
  const [cons, setCons] = useState('');
  const [comment, setComment] = useState('');
  const [photos, setPhotos] = useState<File[]>([]);

  return (
    <div className="bg-gray-50 p-6 rounded-lg">
      <h3 className="text-lg font-semibold mb-4">Оставить отзыв</h3>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-2">Оценка</label>
          <StarRating rating={rating} onRatingChange={setRating} />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Достоинства</label>
          <textarea
            value={pros}
            onChange={(e) => setPros(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-lg"
            placeholder="Что вам понравилось?"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Недостатки</label>
          <textarea
            value={cons}
            onChange={(e) => setCons(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-lg"
            placeholder="Что можно улучшить?"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Комментарий</label>
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-lg"
            placeholder="Дополнительные комментарии"
            rows={4}
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Фотографии</label>
          <input
            type="file"
            multiple
            accept="image/*"
            onChange={handlePhotoChange}
            className="w-full p-3 border border-gray-300 rounded-lg"
          />
        </div>

        <Button type="submit" className="w-full">
          Отправить отзыв
        </Button>
      </form>
    </div>
  );
}
```

### 6. Предложения магазинов
**Структура предложения**:
- Логотип магазина
- Рейтинг магазина
- Цена товара
- Информация о доставке
- Выбранные опции (цвет, память)
- Кнопки "В корзину" и "Посмотреть товар"

**FSD структура**:
```typescript
// widgets/store-offers/ui/StoreOffers.tsx
export function StoreOffers({ offers }: { offers: StoreOffer[] }) {
  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold">Предложения магазинов</h3>
      
      {offers.map((offer) => (
        <StoreOfferCard key={offer.id} offer={offer} />
      ))}
    </div>
  );
}

// widgets/store-offers/ui/StoreOfferCard.tsx
export function StoreOfferCard({ offer }: { offer: StoreOffer }) {
  return (
    <div className="border border-border rounded-lg p-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <Image src={offer.store.logo} alt={offer.store.name} className="w-12 h-12" />
          <div>
            <h4 className="font-medium">{offer.store.name}</h4>
            <div className="flex items-center space-x-2">
              <ProductRating rating={offer.store.rating} size="sm" />
              <span className="text-sm text-muted-foreground">{offer.store.reviewsCount} отзывов</span>
            </div>
          </div>
        </div>

        <div className="text-right">
          <div className="text-lg font-bold">{offer.price} MDL</div>
          <div className="text-sm text-muted-foreground">{offer.deliveryInfo}</div>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between">
        <div className="text-sm text-muted-foreground">
          {offer.selectedColor} • {offer.selectedStorage}
        </div>
        
        <div className="flex space-x-2">
          <Button variant="outline" size="sm">
            Посмотреть товар
          </Button>
          <Button size="sm">
            В корзину
          </Button>
        </div>
      </div>
    </div>
  );
}
```

### 7. Рекомендации и просмотренные товары

#### 7.1. "Это может вам понравиться"
**Функциональность**: Горизонтально прокручиваемая карусель похожих товаров

#### 7.2. "Другие товары продавца"
**Функциональность**: Горизонтально прокручиваемая карусель товаров от того же продавца

#### 7.3. "Просмотренные"
**Функциональность**: Горизонтально прокручиваемая карусель недавно просмотренных товаров

**FSD структура**:
```typescript
// widgets/related-products/ui/RelatedProducts.tsx
export function RelatedProducts({ products, title }: RelatedProductsProps) {
  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold">{title}</h3>
      
      <div className="overflow-x-auto">
        <div className="flex space-x-4 pb-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
}
```

## Всплывающее окно "Товар добавлен в корзину"

### 1. Веб-версия (Desktop Popup)
**Структура**:
- Заголовок: "Товар добавлен в корзину"
- Изображение товара
- Название товара
- Количество: "1 шт."
- Цена: "15 860 MDL"
- Кнопки: "Продолжить покупки" и "Перейти в корзину"

**FSD структура**:
```typescript
// features/add-to-cart/ui/AddToCartPopup.tsx
export function AddToCartPopup({ 
  isOpen, 
  onClose, 
  product 
}: AddToCartPopupProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Товар добавлен в корзину</DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4">
          <div className="flex items-center space-x-4">
            <Image 
              src={product.image} 
              alt={product.name}
              className="w-16 h-16 object-cover rounded"
            />
            <div className="flex-1">
              <h4 className="font-medium text-sm">{product.name}</h4>
              <p className="text-sm text-gray-600">{product.selectedOptions}</p>
            </div>
          </div>
          
          <div className="flex justify-between items-center">
            <span className="text-sm">Количество: {product.quantity} шт.</span>
            <span className="font-bold">{product.price} MDL</span>
          </div>
        </div>
        
        <DialogFooter className="flex-col sm:flex-row gap-2">
          <Button variant="outline" onClick={onClose} className="w-full">
            Продолжить покупки
          </Button>
          <Button asChild className="w-full">
            <Link to="/cart" onClick={onClose}>
              Перейти в корзину
            </Link>
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
```

### 2. Мобильная версия (Mobile Popup)
**Структура**: Аналогична веб-версии, но адаптирована для мобильных устройств
**Особенности**: Полноширинное окно, вертикальное расположение кнопок

**FSD структура**:
```typescript
// features/add-to-cart/ui/AddToCartMobilePopup.tsx
export function AddToCartMobilePopup({ 
  isOpen, 
  onClose, 
  product 
}: AddToCartMobilePopupProps) {
  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent side="bottom" className="h-auto">
        <div className="space-y-4">
          <div className="text-center">
            <h3 className="text-lg font-semibold">Товар добавлен в корзину</h3>
          </div>
          
          <div className="flex items-center space-x-4">
            <Image 
              src={product.image} 
              alt={product.name}
              className="w-20 h-20 object-cover rounded"
            />
            <div className="flex-1">
              <h4 className="font-medium">{product.name}</h4>
              <p className="text-sm text-gray-600">{product.selectedOptions}</p>
              <p className="font-bold text-lg">{product.price} MDL</p>
            </div>
          </div>
          
          <div className="space-y-2">
            <Button asChild className="w-full">
              <Link to="/cart" onClick={onClose}>
                Перейти в корзину
              </Link>
            </Button>
            <Button variant="outline" onClick={onClose} className="w-full">
              Продолжить покупки
            </Button>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
```

## FSD Архитектура для страницы товара с отзывами

```
src/
├── pages/
│   └── product-detail/
│       ├── ui/
│       │   └── ProductDetailPage.tsx
│       └── model/
│           └── productDetailStore.ts
├── widgets/
│   ├── header/
│   ├── product-gallery/
│   ├── product-details/
│   ├── product-tabs/
│   ├── store-offers/
│   ├── related-products/
│   ├── seller-products/
│   ├── recently-viewed/
│   └── footer/
├── features/
│   ├── product-gallery/
│   ├── product-options/
│   ├── product-actions/
│   ├── product-reviews/
│   │   ├── ui/
│   │   │   ├── ReviewsSection.tsx
│   │   │   ├── ReviewsSummary.tsx
│   │   │   ├── ReviewCard.tsx
│   │   │   ├── ReviewForm.tsx
│   │   │   └── CustomerPhotos.tsx
│   │   ├── model/
│   │   │   └── reviewsStore.ts
│   │   └── lib/
│   │       └── reviewUtils.ts
│   ├── add-to-cart/
│   │   ├── ui/
│   │   │   ├── AddToCartButton.tsx
│   │   │   ├── AddToCartPopup.tsx
│   │   │   └── AddToCartMobilePopup.tsx
│   │   ├── model/
│   │   │   └── addToCartStore.ts
│   │   └── lib/
│   │       └── cartUtils.ts
│   └── product-rating/
│       ├── ui/
│       │   ├── ProductRating.tsx
│       │   └── StarRating.tsx
│       └── model/
│           └── ratingStore.ts
├── entities/
│   ├── product/
│   ├── review/
│   │   ├── ui/
│   │   │   ├── ReviewAuthor.tsx
│   │   │   └── ReviewPhotos.tsx
│   │   ├── model/
│   │   │   ├── reviewModel.ts
│   │   │   └── reviewApi.ts
│   │   └── types/
│   │       └── review.ts
│   ├── seller/
│   ├── store/
│   └── cart/
└── shared/
    ├── ui/
    ├── lib/
    ├── api/
    └── types/
```

## React Hook Form + Zod для форм

### Форма отзыва с валидацией
```typescript
// features/product-reviews/ui/ReviewForm.tsx
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Button } from "@/shared/ui/button"
import { Input } from "@/shared/ui/input"
import { Textarea } from "@/shared/ui/textarea"
import { Label } from "@/shared/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/card"
import { useReviewStore } from "@/entities/review/store"

const reviewSchema = z.object({
  rating: z.number().min(1, "Выберите рейтинг").max(5, "Максимум 5 звезд"),
  title: z.string().min(5, "Заголовок должен содержать минимум 5 символов").max(100, "Максимум 100 символов"),
  comment: z.string().min(10, "Комментарий должен содержать минимум 10 символов").max(1000, "Максимум 1000 символов"),
  pros: z.string().optional(),
  cons: z.string().optional(),
  photos: z.array(z.string()).optional()
})

type ReviewFormData = z.infer<typeof reviewSchema>

interface ReviewFormProps {
  productId: string
  onSuccess?: () => void
}

export function ReviewForm({ productId, onSuccess }: ReviewFormProps) {
  const { submitReview, loading } = useReviewStore()
  
  const { register, handleSubmit, formState: { errors }, setValue, watch } = useForm<ReviewFormData>({
    resolver: zodResolver(reviewSchema),
    defaultValues: {
      rating: 0,
      title: "",
      comment: "",
      pros: "",
      cons: "",
      photos: []
    }
  })

  const watchedRating = watch("rating")

  const onSubmit = async (data: ReviewFormData) => {
    try {
      await submitReview({
        productId,
        ...data
      })
      onSuccess?.()
    } catch (error) {
      console.error("Error submitting review:", error)
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Оставить отзыв</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* Рейтинг */}
          <div className="space-y-2">
            <Label>Рейтинг *</Label>
            <div className="flex space-x-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setValue("rating", star)}
                  className={`text-2xl ${
                    star <= watchedRating ? "text-yellow-400" : "text-gray-300"
                  }`}
                >
                  ★
                </button>
              ))}
            </div>
            {errors.rating && (
              <p className="text-sm text-red-500">{errors.rating.message}</p>
            )}
          </div>

          {/* Заголовок */}
          <div className="space-y-2">
            <Label htmlFor="title">Заголовок отзыва *</Label>
            <Input
              id="title"
              {...register("title")}
              placeholder="Краткое описание вашего опыта"
              className={errors.title ? "border-red-500" : ""}
            />
            {errors.title && (
              <p className="text-sm text-red-500">{errors.title.message}</p>
            )}
          </div>

          {/* Комментарий */}
          <div className="space-y-2">
            <Label htmlFor="comment">Комментарий *</Label>
            <Textarea
              id="comment"
              {...register("comment")}
              placeholder="Подробно опишите ваш опыт использования товара"
              rows={4}
              className={errors.comment ? "border-red-500" : ""}
            />
            {errors.comment && (
              <p className="text-sm text-red-500">{errors.comment.message}</p>
            )}
          </div>

          {/* Достоинства */}
          <div className="space-y-2">
            <Label htmlFor="pros">Достоинства</Label>
            <Textarea
              id="pros"
              {...register("pros")}
              placeholder="Что вам понравилось в товаре"
              rows={2}
            />
          </div>

          {/* Недостатки */}
          <div className="space-y-2">
            <Label htmlFor="cons">Недостатки</Label>
            <Textarea
              id="cons"
              {...register("cons")}
              placeholder="Что не понравилось в товаре"
              rows={2}
            />
          </div>

          {/* Кнопка отправки */}
          <Button type="submit" disabled={loading} className="w-full">
            {loading ? "Отправка..." : "Отправить отзыв"}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
```

## Zustand Stores для страницы товара

### Store для отзывов
```typescript
// entities/review/store/useReviewStore.ts
import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { supabase } from '@/shared/api/supabase'

interface Review {
  id: string
  product_id: string
  user_id: string
  rating: number
  title: string
  comment: string
  pros?: string
  cons?: string
  photos?: string[]
  likes: number
  dislikes: number
  created_at: string
  updated_at: string
  user: {
    id: string
    name: string
    avatar?: string
  }
}

interface ReviewStore {
  reviews: Review[]
  loading: boolean
  error: string | null
  fetchReviews: (productId: string) => Promise<void>
  submitReview: (reviewData: Omit<Review, 'id' | 'created_at' | 'updated_at' | 'user'>) => Promise<void>
  likeReview: (reviewId: string) => Promise<void>
  dislikeReview: (reviewId: string) => Promise<void>
  clearError: () => void
}

export const useReviewStore = create<ReviewStore>()(
  persist(
    (set, get) => ({
      reviews: [],
      loading: false,
      error: null,

      fetchReviews: async (productId) => {
        set({ loading: true, error: null })
        
        try {
          const { data, error } = await supabase
            .from('reviews')
            .select(`
              *,
              user:users (
                id,
                name,
                avatar
              )
            `)
            .eq('product_id', productId)
            .order('created_at', { ascending: false })
          
          if (error) throw error
          
          set({ reviews: data || [], loading: false })
        } catch (error: any) {
          set({ error: error.message, loading: false })
        }
      },

      submitReview: async (reviewData) => {
        set({ loading: true, error: null })
        
        try {
          const { data, error } = await supabase
            .from('reviews')
            .insert(reviewData)
            .select()
            .single()
          
          if (error) throw error
          
          set((state) => ({
            reviews: [data, ...state.reviews],
            loading: false
          }))
        } catch (error: any) {
          set({ error: error.message, loading: false })
          throw error
        }
      },

      likeReview: async (reviewId) => {
        try {
          const { error } = await supabase
            .from('review_likes')
            .insert({ review_id: reviewId, type: 'like' })
          
          if (error) throw error
          
          set((state) => ({
            reviews: state.reviews.map(review =>
              review.id === reviewId
                ? { ...review, likes: review.likes + 1 }
                : review
            )
          }))
        } catch (error) {
          console.error('Error liking review:', error)
        }
      },

      dislikeReview: async (reviewId) => {
        try {
          const { error } = await supabase
            .from('review_likes')
            .insert({ review_id: reviewId, type: 'dislike' })
          
          if (error) throw error
          
          set((state) => ({
            reviews: state.reviews.map(review =>
              review.id === reviewId
                ? { ...review, dislikes: review.dislikes + 1 }
                : review
            )
          }))
        } catch (error) {
          console.error('Error disliking review:', error)
        }
      },

      clearError: () => set({ error: null })
    }),
    {
      name: 'review-store',
      partialize: (state) => ({ reviews: state.reviews }),
    }
  )
)
```

## Состояния и интерактивность

### Состояния загрузки
```typescript
// features/product-reviews/ui/ReviewsSection.tsx
export function ReviewsSection({ productId }: { productId: string }) {
  const { reviews, loading, error } = useReviewStore()
  
  useEffect(() => {
    useReviewStore.getState().fetchReviews(productId)
  }, [productId])

  if (loading) {
    return <ReviewsSkeleton />;
  }

  if (error) {
    return <ReviewsError error={error} />;
  }

  return (
    <div className="space-y-6">
      <ReviewsSummary reviews={reviews} />
      <div className="space-y-4">
        {reviews.map((review) => (
          <ReviewCard key={review.id} review={review} />
        ))}
      </div>
      <ReviewForm productId={productId} />
    </div>
  );
}
```

### Анимации
```typescript
// features/add-to-cart/ui/AddToCartPopup.tsx
import { motion, AnimatePresence } from 'framer-motion';

export function AddToCartPopup({ isOpen, onClose, product }: AddToCartPopupProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.2 }}
        >
          <Dialog open={isOpen} onOpenChange={onClose}>
            {/* Содержимое попапа */}
          </Dialog>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
```

## Интеграция с бэкендом

### API endpoints
```typescript
// entities/review/model/reviewApi.ts
export const reviewApi = {
  getReviews: (productId: string) => 
    api.get<Review[]>(`/products/${productId}/reviews`),
  createReview: (productId: string, reviewData: CreateReviewData) => 
    api.post<Review>(`/products/${productId}/reviews`, reviewData),
  likeReview: (reviewId: string) => 
    api.post(`/reviews/${reviewId}/like`),
  dislikeReview: (reviewId: string) => 
    api.post(`/reviews/${reviewId}/dislike`),
};
```

### Zustand stores
```typescript
// features/product-reviews/model/reviewsStore.ts
import { create } from 'zustand';

interface ReviewsStore {
  reviews: Review[];
  loading: boolean;
  error: string | null;
  fetchReviews: (productId: string) => Promise<void>;
  createReview: (productId: string, reviewData: CreateReviewData) => Promise<void>;
  likeReview: (reviewId: string) => Promise<void>;
  dislikeReview: (reviewId: string) => Promise<void>;
}

export const useReviewsStore = create<ReviewsStore>((set, get) => ({
  reviews: [],
  loading: false,
  error: null,
  
  fetchReviews: async (productId) => {
    set({ loading: true, error: null });
    try {
      const reviews = await reviewApi.getReviews(productId);
      set({ reviews, loading: false });
    } catch (error) {
      set({ error: error.message, loading: false });
    }
  },
  
  createReview: async (productId, reviewData) => {
    try {
      const newReview = await reviewApi.createReview(productId, reviewData);
      set(state => ({ reviews: [...state.reviews, newReview] }));
    } catch (error) {
      set({ error: error.message });
    }
  },
  
  likeReview: async (reviewId) => {
    try {
      await reviewApi.likeReview(reviewId);
      set(state => ({
        reviews: state.reviews.map(review =>
          review.id === reviewId
            ? { ...review, likes: review.likes + 1 }
            : review
        )
      }));
    } catch (error) {
      set({ error: error.message });
    }
  },
  
  dislikeReview: async (reviewId) => {
    try {
      await reviewApi.dislikeReview(reviewId);
      set(state => ({
        reviews: state.reviews.map(review =>
          review.id === reviewId
            ? { ...review, dislikes: review.dislikes + 1 }
            : review
        )
      }));
    } catch (error) {
      set({ error: error.message });
    }
  },
}));
```

Этот анализ страницы товара с вкладкой "Отзывы" и попапа "Добавление в корзину" обеспечивает полное понимание структуры, компонентов и функциональности, необходимых для реализации современного маркетплейса с системой отзывов и корзиной покупок.
