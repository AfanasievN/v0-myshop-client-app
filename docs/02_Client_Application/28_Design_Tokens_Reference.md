# Справочник дизайн-токенов

## Цветовая палитра shadcn/ui + Tailwind CSS

### 🎨 **Основные цвета**

#### **Primary (Основной)**
```css
/* Основной бренд-цвет MyShop */
--primary: #D7DF23;                  /* Lime - основной бренд-цвет */
--primary-foreground: #262626;        /* Night - темный текст на светлом фоне */

/* Использование в Tailwind */
bg-primary text-primary-foreground
border-primary
ring-primary
```

#### **Secondary (Вторичный)**
```css
--secondary: #FF6700;                 /* Orange - вторичный бренд-цвет */
--secondary-foreground: #FFFFFF;      /* White - белый текст на оранжевом фоне */

/* Использование в Tailwind */
bg-secondary text-secondary-foreground
border-secondary
```

#### **Accent (Акцентный)**
```css
--accent: #FF0074;                    /* Fuchsia - третичный бренд-цвет */
--accent-foreground: #FFFFFF;         /* White - белый текст на фуксии */

/* Использование в Tailwind */
bg-accent text-accent-foreground
```

#### **Destructive (Опасный)**
```css
--destructive: #FF5151;               /* Red - цвет ошибок */
--destructive-foreground: #FFFFFF;     /* White - белый текст на красном */

/* Использование в Tailwind */
bg-destructive text-destructive-foreground
border-destructive
```

#### **Muted (Приглушенный)**
```css
--muted: #F8F8F8;                    /* Gray Blocks - приглушенный фон */
--muted-foreground: #828282;          /* Gray Text - приглушенный текст */

/* Использование в Tailwind */
bg-muted text-muted-foreground
```

#### **Border (Границы)**
```css
--border: #EFEFEF;                   /* Gray Stroke - границы */
--input: #EFEFEF;                    /* Gray Stroke - поля ввода */

/* Использование в Tailwind */
border-border
border-input
```

#### **Background (Фон)**
```css
--background: #FFFFFF;                /* Basic White - основной фон */
--foreground: #262626;                /* Brand Night - основной текст */

/* Использование в Tailwind */
bg-background text-foreground
```

#### **Card (Карточки)**
```css
--card: 0 0% 100%;                    /* hsl(0, 0%, 100%) - белый */
--card-foreground: 222.2 84% 4.9%;   /* hsl(222.2, 84%, 4.9%) - темно-синий */

/* Использование в Tailwind */
bg-card text-card-foreground
```

#### **Popover (Всплывающие окна)**
```css
--popover: 0 0% 100%;                 /* hsl(0, 0%, 100%) - белый */
--popover-foreground: 222.2 84% 4.9%; /* hsl(222.2, 84%, 4.9%) - темно-синий */

/* Использование в Tailwind */
bg-popover text-popover-foreground
```

### 🌈 **Дополнительные цвета**

#### **Success (Успех)**
```css
/* Зеленые оттенки для успешных операций */
bg-[#27AE60] text-white             /* Basic Green - успешные операции */
bg-green-50 text-green-800          /* Светло-зеленый фон, темно-зеленый текст */
bg-green-100 text-green-900         /* Зеленый фон, очень темно-зеленый текст */
```

#### **Warning (Предупреждение)**
```css
/* Оранжевые оттенки для предупреждений */
bg-[#FF9232] text-white             /* Basic Orange - предупреждения */
bg-orange-50 text-orange-800        /* Светло-оранжевый фон, темно-оранжевый текст */
bg-orange-100 text-orange-900       /* Оранжевый фон, очень темно-оранжевый текст */
```

#### **Error (Ошибка)**
```css
/* Красные оттенки для ошибок */
bg-[#FF5151] text-white             /* Basic Red - ошибки */
bg-red-50 text-red-800              /* Светло-красный фон, темно-красный текст */
bg-red-100 text-red-900             /* Красный фон, очень темно-красный текст */
```

#### **Info (Информация)**
```css
/* Светло-синие оттенки для информации */
bg-[#A0C5CA] text-white             /* Additional Light Blue - информация */
bg-blue-50 text-blue-800            /* Светло-синий фон, темно-синий текст */
bg-blue-100 text-blue-900           /* Синий фон, очень темно-синий текст */
```

### 🎯 **Специальные цвета для маркетплейса**

#### **Brand Colors (Брендовые цвета)**
```css
/* Основной бренд-цвет маркетплейса */
bg-[#D7DF23] text-[#262626]          /* Brand Lime - основной CTA */
bg-[#EAF226] text-[#262626]          /* Brand Lime Light - hover */
bg-[#C1C91F] text-white              /* Brand Lime Dark - активное состояние */

/* Вторичный бренд-цвет */
bg-[#FF6700] text-white              /* Brand Orange - вторичные CTA */
bg-[#FF0074] text-white              /* Brand Fuchsia - акценты, метки */
```

#### **Status Colors (Цвета статусов)**
```css
/* Статусы заказов */
bg-[#FFF500] text-[#262626]          /* Additional Yellow - ожидает оплаты */
bg-[#A0C5CA] text-white              /* Additional Light Blue - подтвержден */
bg-[#FF9232] text-white              /* Basic Orange - в обработке */
bg-[#8800FF] text-white              /* Additional Purple - отправлен */
bg-[#27AE60] text-white              /* Basic Green - доставлен */
bg-[#FF5151] text-white              /* Basic Red - отменен */

/* Статусы возвратов */
bg-[#FFF500] text-[#262626]          /* Additional Yellow - ожидает рассмотрения */
bg-[#27AE60] text-white              /* Basic Green - одобрен */
bg-[#FF5151] text-white              /* Basic Red - отклонен */
bg-[#A0C5CA] text-white              /* Additional Light Blue - выполнен */
```

### 📱 **Responsive цвета**

#### **Mobile-specific colors**
```css
/* Цвета для мобильных устройств */
bg-gray-50 text-gray-900             /* Основной фон мобильных */
bg-white text-gray-900                /* Карточки на мобильных */
bg-gray-100 text-gray-700             /* Вторичный текст */
```

### 🎨 **Градиенты**

#### **Brand Gradients**
```css
/* Брендовые градиенты MyShop */
bg-gradient-to-r from-[#D7DF23] to-[#EAF226]      /* Lime градиент */
bg-gradient-to-r from-[#FF6700] to-[#FF9232]      /* Orange градиент */
bg-gradient-to-r from-[#FF0074] to-[#BA0055]      /* Fuchsia-Burghundy градиент */
bg-gradient-to-r from-[#8800FF] to-[#662D91]      /* Purple-Plum градиент */
```

### 🔤 **Типографика**

#### **Text Colors**
```css
text-foreground                       /* Основной текст */
text-muted-foreground                 /* Приглушенный текст */
text-secondary-foreground             /* Вторичный текст */
text-destructive                      /* Ошибки */
text-success                          /* Успех */
text-warning                          /* Предупреждения */
text-info                             /* Информация */
```

### 🎯 **Применение в компонентах**

#### **Buttons**
```css
/* Primary button */
bg-primary text-primary-foreground hover:bg-primary/90

/* Secondary button */
bg-secondary text-secondary-foreground hover:bg-secondary/80

/* Destructive button */
bg-destructive text-destructive-foreground hover:bg-destructive/90

/* Outline button */
border border-input bg-background hover:bg-accent hover:text-accent-foreground
```

#### **Cards**
```css
/* Основная карточка */
bg-card text-card-foreground border border-border

/* Карточка с акцентом */
bg-accent text-accent-foreground border border-border

/* Карточка с предупреждением */
bg-yellow-50 text-yellow-800 border border-yellow-200
```

#### **Badges**
```css
/* Статус badge */
bg-green-100 text-green-800 border border-green-200

/* Предупреждение badge */
bg-yellow-100 text-yellow-800 border border-yellow-200

/* Ошибка badge */
bg-red-100 text-red-800 border border-red-200
```

### 📐 **Spacing и размеры**

#### **Standard Spacing**
```css
/* Стандартные отступы */
p-1, p-2, p-3, p-4, p-6, p-8        /* Padding */
m-1, m-2, m-3, m-4, m-6, m-8        /* Margin */
space-x-1, space-x-2, space-x-3     /* Horizontal spacing */
space-y-1, space-y-2, space-y-3     /* Vertical spacing */
```

#### **Border Radius**
```css
rounded-sm                            /* 2px */
rounded                               /* 4px */
rounded-md                            /* 6px */
rounded-lg                            /* 8px */
rounded-xl                            /* 12px */
rounded-2xl                           /* 16px */
```

### 🎨 **Тени и эффекты**

#### **Box Shadows**
```css
shadow-sm                             /* Маленькая тень */
shadow                                /* Стандартная тень */
shadow-md                             /* Средняя тень */
shadow-lg                             /* Большая тень */
shadow-xl                             /* Очень большая тень */
```

#### **Hover Effects**
```css
hover:shadow-lg transition-shadow     /* Тень при наведении */
hover:bg-accent transition-colors     /* Цвет при наведении */
hover:scale-105 transition-transform  /* Масштаб при наведении */
```

## Примеры использования

### ✅ **Правильное использование**
```tsx
// Хорошо - используем дизайн-токены MyShop
<Button className="bg-[#D7DF23] text-[#262626] hover:bg-[#EAF226]">
  Добавить в корзину
</Button>

<Card className="bg-card text-card-foreground border border-border">
  <CardContent>
    <Badge className="bg-[#27AE60] text-white">В наличии</Badge>
  </CardContent>
</Card>
```

### ❌ **Неправильное использование**
```tsx
// Плохо - используем произвольные цвета
<Button className="bg-[#ff6b35] text-white">
  Добавить в корзину
</Button>

<Card className="bg-white text-black border border-gray-300">
  <CardContent>
    <Badge className="bg-[#10b981] text-[#064e3b]">В наличии</Badge>
  </CardContent>
</Card>
```

## Заключение

Этот справочник обеспечивает консистентность дизайна во всем приложении, используя стандартные дизайн-токены shadcn/ui и Tailwind CSS. Все компоненты должны следовать этим правилам для поддержания единообразного пользовательского интерфейса.
