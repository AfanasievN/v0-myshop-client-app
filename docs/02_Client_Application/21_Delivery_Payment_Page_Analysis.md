# Анализ страницы "Доставка и оплата"

## Обзор страницы

**Страница "Доставка и оплата"** представляет собой информационную страницу маркетплейса "my shop", которая предоставляет пользователям подробную информацию о способах доставки, стоимости, сроках и методах оплаты. Страница служит для информирования пользователей о условиях получения и оплаты заказов.

## Связанные документы

### 🏗️ **Архитектура**
- [Архитектура приложения](01_App_Architecture.md) - Общая архитектура и FSD
- [Структура веб-приложения](06_Web_Application_Structure.md) - Навигационная структура
- [API интеграция](03_API_Integration.md) - Backend интеграция
- [Общие компоненты](29_Common_Components_Reference.md) - Переиспользуемые компоненты

### 🔗 **Связанные страницы**
- [Главная страница](08_Homepage_Analysis.md) - Переход с главной
- [Оформление заказа](16_Order_Placement_Page_Analysis.md) - Процесс заказа
- [Условия возврата](17_Return_Policy_Page_Analysis.md) - Политика возврата
- [О нас](18_About_Us_Page_Analysis.md) - Информация о компании

## Структура страницы

### 🖥️ **Десктопная версия**

#### **1. Заголовок страницы**
**Общие компоненты**: [TopBar](29_Common_Components_Reference.md#1-topbar-верхняя-панель) + [Header](29_Common_Components_Reference.md#2-header-основной-заголовок) + [Breadcrumbs](29_Common_Components_Reference.md#3-breadcrumbs-хлебные-крошки)

- **Верхняя панель**: Выбор языка ("Română"), города ("Кишинёв" с выпадающим списком), быстрые ссылки ("Акции", "О нас", "Доставка и оплата", "Лёгкий возврат")
- **Основной хедер**: Логотип "my shop" слева, кнопка "Каталог" с иконкой, центральная строка поиска ("Я ищу..."), иконки пользователя справа ("Мой профиль", "Избранное" (2), "Корзина" (3))
- **Хлебные крошки**: "Главная / Доставка и оплата"

#### **2. Главный заголовок**
- **Заголовок**: "Быстрая доставка по всей Молдове"

#### **3. Раздел "Способы доставки" (левая колонка)**
- **Выбор города**: Поле ввода "Кишинёв" с кнопкой "Выбрать город"

- **Самовывоз**:
  - Описание: "1-5 дней"
  - Цена: "Бесплатно"
  - Иконка: Коробка с иконкой посылки (используется primary цвет)

- **Доставка курьером**:
  - Описание: "1-3 дня"
  - Цена: "100 лей"
  - Иконка: Коробка с иконкой грузовика (используется primary цвет)

- **Бесплатная доставка**:
  - Описание: "1-3 дня при заказе от 1000 лей по Кишиневу"
  - Иконка: Коробка с иконкой грузовика (используется primary цвет)

- **Крупногабаритный заказ**:
  - Описание: "вес заказа от 20 кг"
  - Цена: "200 лей"
  - Дополнительно: "без учета подъема на этаж"
  - Иконка: Коробка с иконкой посылки (используется primary цвет)

- **Примечание**: "Точные сроки и стоимость доставки будут известны при оформлении заказа."

#### **4. Раздел "Оплата" (под способами доставки)**
- **Заголовок**: "Оплата"

- **Расчёт картой или наличными**:
  - Описание: "Вы можете оплатить покупки при помощи карт Visa и MasterCard ОНЛАЙН, либо картой или наличными при получении заказа."
  - Логотипы: Visa и MasterCard

- **Оформление кредита или рассрочки**:
  - Описание: "В случае необходимости, вы можете оформить кредит на выгодных условиях у любого из наших партнёров."
  - Логотипы партнеров: iutecredit, MICROINVEST, eCredit, Credit Rapid

#### **5. Раздел "Актуальные вопросы" (правая колонка)**
- **Заголовок**: "Актуальные вопросы"
- **Список FAQ**:
  - "Сколько стоит доставка крупногабаритного заказа?"
  - "А поднимут ли мне заказ до двери?"
  - "Что нужно для получения заказа?"
  - "Когда привезут мой заказ?"
  - "Где найти чек и информацию по заказу?"
  - "Как оплатить заказ?"
  - "Как получить бесплатную доставку?"

#### **6. Футер**
- **Секция приложений**: "Будьте в курсе новинок, с нашим приложением" с кнопками "Доступно в Google Play" и "Загрузите в App Store", QR-код
- **Нижний футер**: Логотип "my shop", копирайт "©2020 My Shop SRL. Все права защищены", навигационные ссылки, иконки социальных сетей

### 📱 **Мобильная версия**

#### **1. Заголовок**
- **Верхняя панель**: "Figma", время (9:41 AM), иконки батареи/сигнала
- **Основной хедер**: Упрощенный с кнопкой назад, селектором города ("Кишинёв"), иконкой поиска
- **Хлебные крошки**: "Главная / Доставка и оплата"

#### **2. Главный заголовок**
- **Заголовок**: "Быстрая доставка по всей Молдове"

#### **3. Раздел "Способы доставки"**
- **Вертикальное расположение**: Каждый способ доставки представлен как отдельная карточка
- **Самовывоз, Доставка курьером, Бесплатная доставка, Крупногабаритный заказ**: Аналогично десктопной версии, но в вертикальном расположении

#### **4. Раздел "Оплата"**
- **Вертикальное расположение**: "Расчёт картой или наличными" и "Оформление кредита или рассрочки" представлены как отдельные блоки

#### **5. Раздел "Актуальные вопросы"**
- **Заголовок**: "Актуальные вопросы"
- **Аккордеон**: Вопросы представлены в формате аккордеона, где каждый вопрос свернут с иконкой стрелки для раскрытия

#### **6. Футер**
- **Секция приложений**: Аналогично десктопной версии
- **Нижний футер**: Упрощенный с логотипом, копирайтом и иконками социальных сетей
- **Постоянная нижняя навигация**: Иконки "Главная", "Каталог", "Профиль", "Избранное", "Корзина"

## Дизайн и UI элементы

### **Общий стиль**
- **Цветовая палитра**: Преимущественно белый и светло-серый фон с яркими primary акцентами
- **Типографика**: Четкие, легко читаемые шрифты без засечек
- **Иконки**: Последовательное использование простых, иллюстративных иконок (посылка, грузовик, кредитные карты, социальные сети, логотипы приложений)
- **Раскладка**: Десктопная версия использует многоколоночную раскладку, мобильная - одноколоночную, прокручиваемую

### **Интерактивные элементы**
- **Кнопки**: "Выбрать город", "Получить код", "Подтвердить", "Изменить", "Готово", "Отменить", кнопки магазинов приложений
- **Поля ввода**: Поле выбора города
- **Ссылки**: Навигационные ссылки в футере
- **Аккордеон**: На мобильной версии для FAQ секции

### **Адаптивность**
- **Десктоп**: Многоколоночная раскладка для доставки/оплаты и FAQ
- **Мобильная**: Одноколоночная, прокручиваемая раскладка с оптимизацией для маленьких экранов

## FSD Архитектура

### **App Layer**
- `App/Providers`: Глобальные провайдеры для управления состоянием и контекстом
- `App/Routing`: Маршруты для страницы "Доставка и оплата"

### **Pages Layer**
- `Pages/DeliveryPaymentPage`: Основная страница "Доставка и оплата"

### **Widgets Layer**
- `Widgets/DeliveryOptionsSection`: Виджет способов доставки
- `Widgets/PaymentMethodsSection`: Виджет методов оплаты
- `Widgets/FAQSection`: Виджет часто задаваемых вопросов
- `Widgets/CitySelector`: Виджет выбора города
- `Widgets/AppDownloadSection`: Виджет скачивания приложения
- `Widgets/FooterSection`: Виджет футера

### **Features Layer**
- `Features/CitySelection`: Фича для выбора города доставки
- `Features/DeliveryCalculation`: Фича для расчета стоимости доставки
- `Features/PaymentOptions`: Фича для выбора способа оплаты
- `Features/FAQAccordion`: Фича для аккордеона FAQ
- `Features/AppDownload`: Фича для скачивания мобильного приложения

### **Entities Layer**
- `Entities/DeliveryMethod`: Модель способа доставки
- `Entities/PaymentMethod`: Модель способа оплаты
- `Entities/City`: Сущность для города
- `Entities/FAQ`: Сущность для часто задаваемых вопросов
- `Entities/Partner`: Сущность для партнеров по кредитованию

### **Shared Layer**
- `Shared/UI/DeliveryCard`: Переиспользуемый компонент карточки доставки
- `Shared/UI/PaymentCard`: Компонент для карточки способа оплаты
- `Shared/UI/FAQItem`: Компонент для элемента FAQ
- `Shared/UI/CitySelector`: Компонент для выбора города
- `Shared/UI/Accordion`: Компонент для аккордеона
- `Shared/UI/Button`: Переиспользуемые компоненты кнопок
- `Shared/UI/Link`: Компоненты для ссылок
- `Shared/Utils/PriceFormatter`: Утилиты для форматирования цен
- `Shared/Utils/DeliveryCalculator`: Утилиты для расчета доставки
- `Shared/API/Delivery`: API-сервисы для работы с доставкой

## Функциональность

### **Основные функции**
- **Информация о доставке**: Подробное описание всех способов доставки
- **Расчет стоимости**: Отображение цен и условий для каждого способа
- **Выбор города**: Возможность выбора города для расчета доставки
- **Методы оплаты**: Информация о всех доступных способах оплаты
- **Партнеры по кредитованию**: Интеграция с кредитными организациями
- **FAQ**: Ответы на часто задаваемые вопросы
- **Мобильное приложение**: Продвижение скачивания приложения

### **Способы доставки**
- **Самовывоз**: 1-5 дней, бесплатно
- **Доставка курьером**: 1-3 дня, 100 лей
- **Бесплатная доставка**: 1-3 дня при заказе от 1000 лей по Кишиневу
- **Крупногабаритный заказ**: от 20 кг, 200 лей (без учета подъема на этаж)

### **Способы оплаты**
- **Картой или наличными**: Visa и MasterCard онлайн или при получении
- **Кредит или рассрочка**: Партнеры iutecredit, MICROINVEST, eCredit, Credit Rapid

### **FAQ вопросы**
- Стоимость доставки крупногабаритного заказа
- Доставка до двери
- Требования для получения заказа
- Сроки доставки
- Поиск чека и информации по заказу
- Способы оплаты
- Условия бесплатной доставки

## Интеграция

### **Backend API**
- **GET /api/delivery/methods**: Получение способов доставки
- **GET /api/delivery/calculate**: Расчет стоимости доставки
- **GET /api/cities**: Получение списка городов
- **GET /api/payment/methods**: Получение способов оплаты
- **GET /api/faq**: Получение часто задаваемых вопросов
- **GET /api/partners/credit**: Получение партнеров по кредитованию

### **State Management**
- **Zustand/Redux**: Для управления состоянием выбора города, способов доставки и оплаты
- **React Query/SWR**: Для кэширования информации о доставке и оплате

### **Form Management**
- **Formik/React Hook Form**: Для управления формой выбора города
- **Yup/Zod**: Для валидации форм

### **External Integrations**
- **Payment Gateways**: Интеграция с Visa и MasterCard
- **Credit Partners**: Интеграция с iutecredit, MICROINVEST, eCredit, Credit Rapid
- **Analytics**: Отслеживание взаимодействий с различными секциями
- **App Stores**: Ссылки на Google Play и App Store

## Пользовательские сценарии

### **1. Выбор способа доставки**
1. Пользователь заходит на страницу "Доставка и оплата"
2. Выбирает город доставки
3. Изучает доступные способы доставки
4. Сравнивает сроки и стоимость
5. Выбирает подходящий способ

### **2. Расчет стоимости доставки**
1. Пользователь выбирает город
2. Система показывает доступные способы доставки
3. Пользователь видит точную стоимость и сроки
4. Принимает решение о способе доставки

### **3. Выбор способа оплаты**
1. Пользователь изучает доступные способы оплаты
2. Выбирает между картой, наличными или кредитом
3. При выборе кредита изучает партнеров
4. Переходит к оформлению заказа

### **4. Поиск ответов на вопросы**
1. Пользователь ищет ответ на конкретный вопрос
2. Просматривает FAQ секцию
3. Находит нужный вопрос и ответ
4. Получает необходимую информацию

### **5. Скачивание приложения**
1. Пользователь заинтересован в мобильном приложении
2. Видит призыв к действию в футере
3. Сканирует QR-код или переходит по ссылке
4. Скачивает приложение из App Store или Google Play

## UX соображения

### **Удобство использования**
- **Четкая структура**: Логичное разделение на секции доставки, оплаты и FAQ
- **Визуальная иерархия**: Важная информация выделена цветом и размером
- **Множественные способы получения информации**: Текст, иконки, FAQ
- **Адаптивность**: Оптимальное отображение на всех устройствах

### **Информативность**
- **Подробная информация**: Полные условия доставки и оплаты
- **Прозрачность**: Четкие цены и сроки
- **FAQ**: Ответы на частые вопросы пользователей
- **Партнеры**: Информация о кредитных организациях

### **Интерактивность**
- **Выбор города**: Динамический расчет доставки
- **FAQ аккордеон**: Удобное раскрытие вопросов на мобильной версии
- **Ссылки на приложения**: Прямые ссылки на скачивание
- **Навигация**: Удобные ссылки в футере

### **Производительность**
- **Оптимизация изображений**: Сжатые изображения для быстрой загрузки
- **Ленивая загрузка**: Загрузка контента по мере необходимости
- **Кэширование**: Кэширование информации о доставке и оплате

### **SEO и доступность**
- **Семантическая разметка**: Правильная структура заголовков
- **Alt-тексты**: Описания для всех изображений
- **Ключевые слова**: Релевантные ключевые слова в контенте
- **Мета-теги**: Оптимизированные мета-теги для поисковых систем

### **Мобильная оптимизация**
- **Аккордеон FAQ**: Экономия места на маленьких экранах
- **Вертикальная раскладка**: Удобное прокручивание
- **Постоянная навигация**: Быстрый доступ к основным разделам
- **Оптимизированные кнопки**: Удобные для касания элементы

## shadcn/ui компоненты для "Доставка и оплата"

### Способы доставки с shadcn/ui
```typescript
// features/delivery-options/ui/DeliveryOptions.tsx
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/card"
import { Button } from "@/shared/ui/button"
import { Input } from "@/shared/ui/input"
import { Label } from "@/shared/ui/label"
import { Badge } from "@/shared/ui/badge"
import { Separator } from "@/shared/ui/separator"
import { 
  Package, 
  Truck, 
  MapPin, 
  Clock, 
  Weight,
  CheckCircle
} from "lucide-react"
import { useState } from "react"

interface DeliveryOption {
  id: string
  name: string
  description: string
  price: number
  duration: string
  icon: React.ComponentType<{ className?: string }>
  features: string[]
  isFree: boolean
  isRecommended: boolean
}

const deliveryOptions: DeliveryOption[] = [
  {
    id: 'pickup',
    name: 'Самовывоз',
    description: 'Заберите заказ в пункте выдачи',
    price: 0,
    duration: '1-5 дней',
    icon: Package,
    features: ['Бесплатно', 'Удобное время', 'Безопасно'],
    isFree: true,
    isRecommended: false
  },
  {
    id: 'courier',
    name: 'Доставка курьером',
    description: 'Доставка по указанному адресу',
    price: 100,
    duration: '1-3 дня',
    icon: Truck,
    features: ['Быстро', 'До двери', 'Удобно'],
    isFree: false,
    isRecommended: true
  },
  {
    id: 'free-delivery',
    name: 'Бесплатная доставка',
    description: 'При заказе от 1000 лей по Кишиневу',
    price: 0,
    duration: '1-3 дня',
    icon: Truck,
    features: ['Бесплатно', 'От 1000 лей', 'По Кишиневу'],
    isFree: true,
    isRecommended: false
  },
  {
    id: 'bulk-delivery',
    name: 'Крупногабаритный заказ',
    description: 'Заказ весом от 20 кг',
    price: 200,
    duration: '2-5 дней',
    icon: Weight,
    features: ['От 20 кг', 'Без подъема на этаж', 'Специальные условия'],
    isFree: false,
    isRecommended: false
  }
]

export function DeliveryOptions() {
  const [selectedCity, setSelectedCity] = useState('Кишинёв')
  const [selectedOption, setSelectedOption] = useState<string | null>(null)

  const handleCityChange = (city: string) => {
    setSelectedCity(city)
  }

  const handleOptionSelect = (optionId: string) => {
    setSelectedOption(optionId)
  }

  return (
    <div className="space-y-6">
      {/* Выбор города */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <MapPin className="w-5 h-5" />
            <span>Выбор города</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center space-x-4">
            <div className="flex-1">
              <Label htmlFor="city">Город доставки</Label>
              <Input
                id="city"
                value={selectedCity}
                onChange={(e) => setSelectedCity(e.target.value)}
                placeholder="Введите название города"
                className="mt-1"
              />
            </div>
            <Button onClick={() => handleCityChange(selectedCity)}>
              Выбрать город
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Способы доставки */}
      <div className="space-y-4">
        <h2 className="text-2xl font-bold">Способы доставки</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {deliveryOptions.map((option) => {
            const IconComponent = option.icon
            const isSelected = selectedOption === option.id
            
            return (
              <Card 
                key={option.id}
                className={`cursor-pointer transition-all hover:shadow-lg ${
                  isSelected ? 'ring-2 ring-primary' : ''
                } ${option.isRecommended ? 'border-[#27AE60]/20 bg-[#27AE60]/5' : ''}`}
                onClick={() => handleOptionSelect(option.id)}
              >
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div className={`p-2 rounded-lg ${
                        option.isFree ? 'bg-[#27AE60]/10' : 'bg-[#A0C5CA]/10'
                      }`}>
                        <IconComponent className={`w-6 h-6 ${
                          option.isFree ? 'text-[#27AE60]' : 'text-[#A0C5CA]'
                        }`} />
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg">{option.name}</h3>
                        <p className="text-sm text-muted-foreground">{option.description}</p>
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <div className="flex items-center space-x-2">
                        {option.isFree ? (
                          <Badge className="bg-[#27AE60]/10 text-[#27AE60]">
                            Бесплатно
                          </Badge>
                        ) : (
                          <span className="text-lg font-bold">{option.price} лей</span>
                        )}
                        {option.isRecommended && (
                          <Badge className="bg-[#27AE60]/10 text-[#27AE60]">
                            Рекомендуем
                          </Badge>
                        )}
                      </div>
                      <div className="flex items-center space-x-1 text-sm text-muted-foreground mt-1">
                        <Clock className="w-4 h-4" />
                        <span>{option.duration}</span>
                      </div>
                    </div>
                  </div>

                  {/* Особенности */}
                  <div className="space-y-2">
                    <h4 className="font-medium text-sm">Особенности:</h4>
                    <div className="flex flex-wrap gap-2">
                      {option.features.map((feature, index) => (
                        <div key={index} className="flex items-center space-x-1">
                          <CheckCircle className="w-4 h-4 text-[#27AE60]" />
                          <span className="text-sm text-muted-foreground">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Выбранный вариант */}
                  {isSelected && (
                    <div className="mt-4 p-3 bg-[#A0C5CA]/10 border border-[#A0C5CA]/20 rounded-lg">
                      <div className="flex items-center space-x-2">
                        <CheckCircle className="w-5 h-5 text-[#A0C5CA]" />
                        <span className="text-sm font-medium text-[#A0C5CA]">
                          Выбранный способ доставки
                        </span>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>

      {/* Примечание */}
      <Card className="bg-[#FFF500]/10 border-[#FFF500]/20">
        <CardContent className="p-4">
          <p className="text-sm text-[#FFF500]">
            <strong>Примечание:</strong> Точные сроки и стоимость доставки будут известны при оформлении заказа.
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
```

### Методы оплаты с shadcn/ui
```typescript
// features/payment-methods/ui/PaymentMethods.tsx
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/card"
import { Button } from "@/shared/ui/button"
import { Badge } from "@/shared/ui/badge"
import { Separator } from "@/shared/ui/separator"
import { 
  CreditCard, 
  Banknote, 
  Smartphone, 
  Shield,
  CheckCircle,
  ExternalLink
} from "lucide-react"

interface PaymentMethod {
  id: string
  name: string
  description: string
  icon: React.ComponentType<{ className?: string }>
  features: string[]
  isOnline: boolean
  isRecommended: boolean
}

interface CreditPartner {
  id: string
  name: string
  logo: string
  description: string
  link: string
}

const paymentMethods: PaymentMethod[] = [
  {
    id: 'card-cash',
    name: 'Расчёт картой или наличными',
    description: 'Оплата картой Visa и MasterCard онлайн или при получении',
    icon: CreditCard,
    features: ['Visa', 'MasterCard', 'Онлайн', 'При получении'],
    isOnline: true,
    isRecommended: true
  }
]

const creditPartners: CreditPartner[] = [
  {
    id: 'iutecredit',
    name: 'iutecredit',
    logo: '/logos/iutecredit.png',
    description: 'Быстрые кредиты на выгодных условиях',
    link: 'https://iutecredit.md'
  },
  {
    id: 'microinvest',
    name: 'MICROINVEST',
    logo: '/logos/microinvest.png',
    description: 'Микрокредиты для бизнеса и частных лиц',
    link: 'https://microinvest.md'
  },
  {
    id: 'ecredit',
    name: 'eCredit',
    logo: '/logos/ecredit.png',
    description: 'Онлайн кредиты без справок',
    link: 'https://ecredit.md'
  },
  {
    id: 'credit-rapid',
    name: 'Credit Rapid',
    logo: '/logos/credit-rapid.png',
    description: 'Быстрые кредиты до 30 дней',
    link: 'https://creditrapid.md'
  }
]

export function PaymentMethods() {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Способы оплаты</h2>
      
      {/* Основные способы оплаты */}
      <div className="space-y-4">
        {paymentMethods.map((method) => {
          const IconComponent = method.icon
          
          return (
            <Card key={method.id} className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 rounded-lg bg-[#A0C5CA]/10">
                      <IconComponent className="w-6 h-6 text-[#A0C5CA]" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg">{method.name}</h3>
                      <p className="text-sm text-muted-foreground">{method.description}</p>
                    </div>
                  </div>
                  
                  {method.isRecommended && (
                    <Badge className="bg-[#27AE60]/10 text-[#27AE60]">
                      Рекомендуем
                    </Badge>
                  )}
                </div>

                {/* Особенности */}
                <div className="space-y-2">
                  <h4 className="font-medium text-sm">Доступные опции:</h4>
                  <div className="flex flex-wrap gap-2">
                    {method.features.map((feature, index) => (
                      <div key={index} className="flex items-center space-x-1">
                        <CheckCircle className="w-4 h-4 text-[#27AE60]" />
                        <span className="text-sm text-muted-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Логотипы карт */}
                <div className="mt-4 flex items-center space-x-4">
                  <div className="flex items-center space-x-2">
                    <img src="/logos/visa.png" alt="Visa" className="h-8" />
                    <img src="/logos/mastercard.png" alt="MasterCard" className="h-8" />
                  </div>
                  <div className="flex items-center space-x-1 text-sm text-muted-foreground">
                    <Shield className="w-4 h-4" />
                    <span>Безопасные платежи</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      <Separator />

      {/* Кредитные партнеры */}
      <div className="space-y-4">
        <div className="flex items-center space-x-2">
          <h3 className="text-xl font-semibold">Оформление кредита или рассрочки</h3>
          <Badge variant="outline">Партнеры</Badge>
        </div>
        
        <p className="text-muted-foreground">
          В случае необходимости, вы можете оформить кредит на выгодных условиях у любого из наших партнёров.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {creditPartners.map((partner) => (
            <Card key={partner.id} className="hover:shadow-lg transition-shadow">
              <CardContent className="p-4">
                <div className="text-center space-y-3">
                  <div className="w-16 h-16 mx-auto bg-muted rounded-lg flex items-center justify-center">
                    <img 
                      src={partner.logo} 
                      alt={partner.name}
                      className="w-12 h-12 object-contain"
                    />
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-sm">{partner.name}</h4>
                    <p className="text-xs text-muted-foreground mt-1">{partner.description}</p>
                  </div>
                  
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="w-full"
                    onClick={() => window.open(partner.link, '_blank')}
                  >
                    <ExternalLink className="w-4 h-4 mr-1" />
                    Перейти
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
```

### FAQ секция с shadcn/ui
```typescript
// features/faq-section/ui/FAQSection.tsx
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/card"
import { Button } from "@/shared/ui/button"
import { 
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/shared/ui/accordion"
import { HelpCircle, ChevronDown } from "lucide-react"
import { useState } from "react"

interface FAQItem {
  id: string
  question: string
  answer: string
  category: string
}

const faqItems: FAQItem[] = [
  {
    id: 'bulk-delivery-cost',
    question: 'Сколько стоит доставка крупногабаритного заказа?',
    answer: 'Доставка крупногабаритного заказа (от 20 кг) стоит 200 лей. Стоимость не включает подъем на этаж.',
    category: 'delivery'
  },
  {
    id: 'door-delivery',
    question: 'А поднимут ли мне заказ до двери?',
    answer: 'Да, курьер поднимет заказ до вашей двери. Подъем на этаж для крупногабаритных заказов оплачивается отдельно.',
    category: 'delivery'
  },
  {
    id: 'order-requirements',
    question: 'Что нужно для получения заказа?',
    answer: 'Для получения заказа необходимо предъявить документ, удостоверяющий личность, и номер заказа.',
    category: 'delivery'
  },
  {
    id: 'delivery-time',
    question: 'Когда привезут мой заказ?',
    answer: 'Сроки доставки зависят от выбранного способа: самовывоз 1-5 дней, курьерская доставка 1-3 дня.',
    category: 'delivery'
  },
  {
    id: 'order-info',
    question: 'Где найти чек и информацию по заказу?',
    answer: 'Чек и информация по заказу доступны в личном кабинете в разделе "Мои заказы".',
    category: 'orders'
  },
  {
    id: 'payment-methods',
    question: 'Как оплатить заказ?',
    answer: 'Заказ можно оплатить картой Visa или MasterCard онлайн или при получении наличными.',
    category: 'payment'
  },
  {
    id: 'free-delivery',
    question: 'Как получить бесплатную доставку?',
    answer: 'Бесплатная доставка предоставляется при заказе от 1000 лей по Кишиневу.',
    category: 'delivery'
  }
]

export function FAQSection() {
  const [openItems, setOpenItems] = useState<string[]>([])

  const toggleItem = (itemId: string) => {
    setOpenItems(prev => 
      prev.includes(itemId) 
        ? prev.filter(id => id !== itemId)
        : [...prev, itemId]
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <HelpCircle className="w-5 h-5" />
          <span>Актуальные вопросы</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Accordion type="multiple" className="space-y-2">
          {faqItems.map((item) => (
            <AccordionItem key={item.id} value={item.id} className="border rounded-lg">
              <AccordionTrigger className="px-4 py-3 hover:no-underline">
                <span className="text-left font-medium">{item.question}</span>
              </AccordionTrigger>
              <AccordionContent className="px-4 pb-3">
                <p className="text-muted-foreground">{item.answer}</p>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </CardContent>
    </Card>
  )
}
```

### Мобильное приложение с shadcn/ui
```typescript
// features/app-download/ui/AppDownloadSection.tsx
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/card"
import { Button } from "@/shared/ui/button"
import { Badge } from "@/shared/ui/badge"
import { 
  Smartphone, 
  Download, 
  QrCode,
  ExternalLink,
  Star
} from "lucide-react"

interface AppStore {
  id: string
  name: string
  icon: string
  link: string
  description: string
}

const appStores: AppStore[] = [
  {
    id: 'google-play',
    name: 'Google Play',
    icon: '/icons/google-play.png',
    link: 'https://play.google.com/store/apps/details?id=com.myshop.app',
    description: 'Доступно в Google Play'
  },
  {
    id: 'app-store',
    name: 'App Store',
    icon: '/icons/app-store.png',
    link: 'https://apps.apple.com/app/myshop/id123456789',
    description: 'Загрузите в App Store'
  }
]

export function AppDownloadSection() {
  return (
    <Card className="bg-gradient-to-r from-[#A0C5CA]/5 to-[#27AE60]/5 border-[#A0C5CA]/20">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Smartphone className="w-5 h-5" />
          <span>Мобильное приложение</span>
          <Badge className="bg-[#27AE60]/10 text-[#27AE60]">Новое</Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Описание */}
        <div className="text-center space-y-2">
          <h3 className="text-xl font-semibold">Будьте в курсе новинок</h3>
          <p className="text-muted-foreground">
            Скачайте наше мобильное приложение и получайте уведомления о новых товарах, акциях и скидках
          </p>
        </div>

        {/* Кнопки скачивания */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          {appStores.map((store) => (
            <Button
              key={store.id}
              variant="outline"
              size="lg"
              className="flex items-center space-x-3 h-16 px-6"
              onClick={() => window.open(store.link, '_blank')}
            >
              <img src={store.icon} alt={store.name} className="w-8 h-8" />
              <div className="text-left">
                <div className="text-sm text-muted-foreground">{store.description}</div>
                <div className="font-semibold">{store.name}</div>
              </div>
              <ExternalLink className="w-4 h-4" />
            </Button>
          ))}
        </div>

        {/* QR код */}
        <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
          <div className="text-center">
            <QrCode className="w-16 h-16 mx-auto text-muted-foreground mb-2" />
            <p className="text-sm text-muted-foreground">Отсканируйте QR-код</p>
          </div>
          
          <div className="text-center">
            <div className="flex items-center justify-center space-x-1 mb-2">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 text-[#FFF500] fill-current" />
              ))}
            </div>
            <p className="text-sm text-muted-foreground">4.8/5 в магазинах приложений</p>
          </div>
        </div>

        {/* Преимущества */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="text-center space-y-2">
            <div className="w-12 h-12 bg-[#A0C5CA]/10 rounded-lg flex items-center justify-center mx-auto">
              <Download className="w-6 h-6 text-[#A0C5CA]" />
            </div>
            <h4 className="font-semibold">Быстрое скачивание</h4>
            <p className="text-sm text-muted-foreground">Установите за минуту</p>
          </div>
          
          <div className="text-center space-y-2">
            <div className="w-12 h-12 bg-[#27AE60]/10 rounded-lg flex items-center justify-center mx-auto">
              <Smartphone className="w-6 h-6 text-[#27AE60]" />
            </div>
            <h4 className="font-semibold">Удобный интерфейс</h4>
            <p className="text-sm text-muted-foreground">Оптимизировано для мобильных</p>
          </div>
          
          <div className="text-center space-y-2">
            <div className="w-12 h-12 bg-[#8800FF]/10 rounded-lg flex items-center justify-center mx-auto">
              <Star className="w-6 h-6 text-[#8800FF]" />
            </div>
            <h4 className="font-semibold">Эксклюзивные предложения</h4>
            <p className="text-sm text-muted-foreground">Только для пользователей приложения</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
```

## Responsive дизайн с Tailwind CSS

### Адаптивная раскладка
```typescript
// pages/delivery-payment/ui/DeliveryPaymentPage.tsx
import { DeliveryOptions } from "@/features/delivery-options/ui/DeliveryOptions"
import { PaymentMethods } from "@/features/payment-methods/ui/PaymentMethods"
import { FAQSection } from "@/features/faq-section/ui/FAQSection"
import { AppDownloadSection } from "@/features/app-download/ui/AppDownloadSection"

export function DeliveryPaymentPage() {
  return (
    <div className="min-h-screen bg-muted/30">
      {/* Заголовок */}
      <div className="bg-background border-b">
        <div className="container mx-auto px-4 py-8">
          <h1 className="text-3xl md:text-4xl font-bold text-center">
            Быстрая доставка по всей Молдове
          </h1>
        </div>
      </div>

      {/* Основной контент */}
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Левая колонка - Доставка и оплата */}
          <div className="lg:col-span-2 space-y-8">
            <DeliveryOptions />
            <PaymentMethods />
          </div>

          {/* Правая колонка - FAQ и приложение */}
          <div className="space-y-8">
            <FAQSection />
            <AppDownloadSection />
          </div>
        </div>
      </div>
    </div>
  )
}
```

### Мобильная оптимизация
```typescript
// features/responsive-layout/ui/ResponsiveLayout.tsx
import { useState } from "react"
import { Button } from "@/shared/ui/button"
import { Menu, X } from "lucide-react"

interface ResponsiveLayoutProps {
  children: React.ReactNode
}

export function ResponsiveLayout({ children }: ResponsiveLayoutProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  return (
    <div className="min-h-screen">
      {/* Мобильное меню */}
      <div className="lg:hidden">
        <div className="flex items-center justify-between p-4 bg-white border-b">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </Button>
        </div>
        
        {isMobileMenuOpen && (
          <div className="bg-white border-b p-4 space-y-2">
            <Button variant="ghost" className="w-full justify-start">
              Способы доставки
            </Button>
            <Button variant="ghost" className="w-full justify-start">
              Методы оплаты
            </Button>
            <Button variant="ghost" className="w-full justify-start">
              FAQ
            </Button>
            <Button variant="ghost" className="w-full justify-start">
              Мобильное приложение
            </Button>
          </div>
        )}
      </div>

      {/* Контент */}
      <div className="p-4 lg:p-8">
        {children}
      </div>
    </div>
  )
}
```
