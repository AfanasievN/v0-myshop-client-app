# Дизайн-система маркетплейса MyShop

## Обзор

Дизайн-система маркетплейса MyShop построена на основе современных принципов Material Design с адаптацией под специфику e-commerce платформы. Система включает в себя цветовую палитру, типографику, сетки, отступы и компоненты.

## Цветовая палитра

### Основные цвета (Basic Colors)

#### Basic / White
- **Цвет**: `#FFFFFF`
- **RGBA**: `rgba(255,255,255,1)`
- **Назначение**: Фон, поверхности, светлые элементы

#### Basic / Black
- **Цвет**: `#000000`
- **RGBA**: `rgba(0,0,0,1)`
- **Назначение**: Текст, темные элементы

#### Basic / Red
- **Цвет**: `#FF5151`
- **RGBA**: `rgba(255,81,81,1)`
- **Назначение**: Ошибки, предупреждения

#### Basic / Orange
- **Цвет**: `#FF9232`
- **RGBA**: `rgba(255,146,50,1)`
- **Назначение**: Дополнительные элементы

#### Basic / Green
- **Цвет**: `#27AE60`
- **RGBA**: `rgba(39,174,96,1)`
- **Назначение**: Успех, подтверждения

### Брендовые цвета (Brand Colors)

#### Brand / Lime (Основной бренд)
- **Цвет**: `#D7DF23`
- **RGBA**: `rgba(215,223,35,1)`
- **Назначение**: Ключевые элементы интерфейса, CTA кнопки
- **Вариации**:
  - `#EAF226` (Lime / Light)
  - `#C1C91F` (Lime / #2)
  - `#737800` (Lime / #3)

#### Brand / Orange (Вторичный бренд)
- **Цвет**: `#FF6700`
- **RGBA**: `rgba(255,103,0,1)`
- **Назначение**: Дополнительные элементы, акценты

#### Brand / Fuchsia (Третичный бренд)
- **Цвет**: `#FF0074`
- **RGBA**: `rgba(255,0,116,1)`
- **Назначение**: Метки, акценты, уведомления

#### Brand / Night (Темный тон)
- **Цвет**: `#262626`
- **RGBA**: `rgba(38,38,38,1)`
- **Назначение**: Текст, темные элементы

### Градации серого (Grayscale)

#### Grayscale / Blocks
- **Цвет**: `#F8F8F8`
- **RGBA**: `rgba(248,248,248,1)`
- **Назначение**: Блоки, карточки

#### Grayscale / Stroke
- **Цвет**: `#EFEFEF`
- **RGBA**: `rgba(239,239,239,1)`
- **Назначение**: Границы, разделители

#### Grayscale / onBackground
- **Цвет**: `#CFCFCF`
- **RGBA**: `rgba(207,207,207,1)`
- **Назначение**: Вторичный текст на фоне

#### Grayscale / Banner
- **Цвет**: `#C4C4C4`
- **RGBA**: `rgba(196,196,196,1)`
- **Назначение**: Баннеры, фоны

#### Grayscale / Text
- **Цвет**: `#828282`
- **RGBA**: `rgba(130,130,130,1)`
- **Назначение**: Вторичный текст

### Дополнительные цвета (Additional Colors)

#### Additional / Light blue
- **Цвет**: `#A0C5CA`
- **RGBA**: `rgba(160,197,202,1)`
- **Назначение**: Информационные элементы

#### Additional / Yellow
- **Цвет**: `#FFF500`
- **RGBA**: `rgba(255,245,0,1)`
- **Назначение**: Предупреждения, выделения

#### Additional / Peach
- **Цвет**: `#FFA364`
- **RGBA**: `rgba(255,163,100,1)`
- **Назначение**: Теплые акценты

#### Additional / Burghundy
- **Цвет**: `#BA0055`
- **RGBA**: `rgba(186,0,85,1)`
- **Назначение**: Элегантные акценты

#### Additional / Plum
- **Цвет**: `#662D91`
- **RGBA**: `rgba(102,45,145,1)`
- **Назначение**: Премиум элементы

#### Additional / Purple
- **Цвет**: `#8800FF`
- **RGBA**: `rgba(136,0,255,1)`
- **Назначение**: Креативные акценты

### Семантические цвета

#### Primary (Основной)
- **Цвет**: `#D7DF23` (Lime)
- **Назначение**: Основные кнопки, ссылки, активные элементы

#### onPrimary (На основном)
- **Цвет**: `#FF6700` (Orange) / `#262626` (Night) / `#FF0074` (Fuchsia)
- **Назначение**: Текст и иконки на основном цвете

#### Background (Фон)
- **Цвет**: `#FFFFFF` (Day)
- **Назначение**: Основной фон приложения

#### onBackground (На фоне)
- **Цвет**: `#CFCFCF` (Day 400)
- **Назначение**: Вторичный текст на фоне

#### Surface (Поверхность)
- **Цвет**: `#FFFFFF` (Day)
- **Назначение**: Карточки, модальные окна, панели

#### onSurface (На поверхности)
- **Цвет**: `#CCCCCC` (Night 400) / `#FF0074` (Fuchsia)
- **Назначение**: Текст на поверхностях

### Распределение цветов
- **Primary**: 30% (основные элементы)
- **Secondary**: 25% (дополнительные элементы)
- **Tertiary**: 5% (акценты)
- **Dark**: 20% (текст)
- **Light**: 20% (фон и поверхности)

## Типографика

### Шрифты
- **Основной шрифт**: GT Eesti Pro Display
- **Дополнительный шрифт**: Roboto (для документации)

### Шкала типографики

#### Headings / Hero
- **Шрифт**: GT Eesti Pro Display
- **Вес**: Medium (400)
- **Размер**: 60px
- **Высота строки**: Automatic (1.16em)
- **Межбуквенный интервал**: 0%
- **Декорация**: None
- **Регистр**: Original
- **Назначение**: Главные заголовки страниц

#### Headings / Header #1
- **Шрифт**: GT Eesti Pro Display
- **Вес**: Bold (700)
- **Размер**: 36px
- **Высота строки**: Automatic (1.16em)
- **Межбуквенный интервал**: 0%
- **Декорация**: None
- **Регистр**: Original
- **Назначение**: Заголовки первого уровня

#### Headings / Header #2
- **Шрифт**: GT Eesti Pro Display
- **Вес**: Medium (400)
- **Размер**: 24px
- **Высота строки**: Automatic (1.16em)
- **Межбуквенный интервал**: 0%
- **Декорация**: None
- **Регистр**: Original
- **Назначение**: Заголовки второго уровня

#### Headings / Subtitle
- **Шрифт**: GT Eesti Pro Display
- **Вес**: Light (300)
- **Размер**: 24px
- **Высота строки**: Automatic (1.16em)
- **Межбуквенный интервал**: 0%
- **Декорация**: None
- **Регистр**: Original
- **Назначение**: Подзаголовки

#### Headings / Title
- **Шрифт**: GT Eesti Pro Display
- **Вес**: Medium (400)
- **Размер**: 18px
- **Высота строки**: Automatic (1.16em)
- **Межбуквенный интервал**: 0%
- **Декорация**: None
- **Регистр**: Original
- **Назначение**: Заголовки разделов

#### Text / Main
- **Шрифт**: GT Eesti Pro Display
- **Вес**: Regular (400)
- **Размер**: 16px
- **Высота строки**: 20px (1.25em)
- **Межбуквенный интервал**: 0%
- **Декорация**: None
- **Регистр**: Original
- **Назначение**: Основной текст

#### Text / Uppercase
- **Шрифт**: GT Eesti Pro Display
- **Вес**: Medium (400)
- **Размер**: 16px
- **Высота строки**: 24px (1.5em)
- **Межбуквенный интервал**: 0%
- **Декорация**: None
- **Регистр**: UPPER
- **Назначение**: Заголовки в верхнем регистре

#### Text / Body
- **Шрифт**: GT Eesti Pro Display
- **Вес**: Light (300)
- **Размер**: 16px
- **Высота строки**: 18px (1.125em)
- **Межбуквенный интервал**: 0%
- **Декорация**: None
- **Регистр**: Original
- **Назначение**: Основной текст (легкий)

#### Button / Main
- **Шрифт**: GT Eesti Pro Display
- **Вес**: Medium (400)
- **Размер**: 16px
- **Высота строки**: Automatic (1.16em)
- **Межбуквенный интервал**: 0%
- **Декорация**: None
- **Регистр**: Original
- **Назначение**: Текст кнопок

#### Badge / Label
- **Шрифт**: GT Eesti Pro Display
- **Вес**: Regular (400)
- **Размер**: 12px
- **Высота строки**: 16px (1.33em)
- **Межбуквенный интервал**: 0%
- **Декорация**: None
- **Регистр**: UPPER
- **Назначение**: Метки, бейджи

#### Caption / Main
- **Шрифт**: GT Eesti Pro Display
- **Вес**: Light (300)
- **Размер**: 14px
- **Высота строки**: 18px (1.29em)
- **Межбуквенный интервал**: 0%
- **Декорация**: None
- **Регистр**: Original
- **Назначение**: Подписи, мелкие метки

#### Caption / Crossed
- **Шрифт**: GT Eesti Pro Display
- **Вес**: Light (300)
- **Размер**: 14px
- **Высота строки**: 16px (1.14em)
- **Межбуквенный интервал**: 0%
- **Декорация**: Strikethrough
- **Регистр**: Original
- **Назначение**: Зачеркнутый текст (старые цены)

#### Link / Main
- **Шрифт**: GT Eesti Pro Display
- **Вес**: Regular (400)
- **Размер**: 16px
- **Высота строки**: Automatic (1.16em)
- **Межбуквенный интервал**: 0%
- **Декорация**: Underline
- **Регистр**: Original
- **Назначение**: Основные ссылки

#### Link / small
- **Шрифт**: GT Eesti Pro Display
- **Вес**: Light (300)
- **Размер**: 14px
- **Высота строки**: 18px (1.29em)
- **Межбуквенный интервал**: 0%
- **Декорация**: Underline
- **Регистр**: Original
- **Назначение**: Мелкие ссылки

### Принципы типографики
- **8pt grid**: Все размеры выровнены по сетке 8px
- **4pt baseline grid**: Высота строк выровнена по сетке 4px
- **Консистентность**: Единые принципы для всех элементов

## Сетки и отступы

### Шкала отступов
- **XXS**: 4px
- **XS**: 8px
- **S**: 16px
- **M**: 24px
- **L**: 32px
- **XL**: 40px
- **XXL**: 48px
- **XXXL**: 64px

### Дополнительные отступы
- 72px, 80px, 88px, 96px, 104px, 112px, 120px, 128px, 256px

### Адаптивные сетки

#### Grid XXL (>1300px)
- **Количество колонок**: 12
- **Ширина колонки**: 80px
- **Отступы**: 32px
- **Общая ширина**: 1344px

#### Grid XL (960-1200px)
- **Количество колонок**: 12
- **Ширина колонки**: 64px
- **Отступы**: 32px
- **Общая ширина**: 1152px

#### Grid L (740-960px)
- **Количество колонок**: 12
- **Ширина колонки**: 48px
- **Отступы**: 32px
- **Общая ширина**: 960px

#### Grid M (480-740px)
- **Количество колонок**: 12
- **Ширина колонки**: 56px
- **Отступы**: 32px
- **Общая ширина**: 704px

### Принципы сеток
- **12-колоночная система**: Гибкая сетка для всех устройств
- **Консистентные отступы**: 32px между колонками
- **Адаптивность**: Автоматическое переключение между сетками

## Компоненты

### Основные компоненты
- **Кнопки**: Primary, Secondary, Tertiary
- **Карточки**: Product, Category, Store
- **Формы**: Input, Select, Checkbox, Radio
- **Навигация**: Header, Footer, Breadcrumbs
- **Модальные окна**: Dialog, Drawer, Popover
- **Индикаторы**: Progress, Loading, Badge

### Принципы компонентов
- **Консистентность**: Единый стиль для всех компонентов
- **Доступность**: Поддержка screen readers и клавиатурной навигации
- **Адаптивность**: Работа на всех устройствах
- **Переиспользование**: Модульная архитектура

## Применение в проекте

### Tailwind CSS конфигурация
```javascript
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        // Basic Colors
        'basic-white': '#FFFFFF',
        'basic-black': '#000000',
        'basic-red': '#FF5151',
        'basic-orange': '#FF9232',
        'basic-green': '#27AE60',
        
        // Brand Colors
        'brand-lime': {
          light: '#EAF226',
          DEFAULT: '#D7DF23',
          dark: '#C1C91F',
          darker: '#737800',
        },
        'brand-orange': '#FF6700',
        'brand-fuchsia': '#FF0074',
        'brand-night': '#262626',
        
        // Grayscale
        'gray-blocks': '#F8F8F8',
        'gray-stroke': '#EFEFEF',
        'gray-background': '#CFCFCF',
        'gray-banner': '#C4C4C4',
        'gray-text': '#828282',
        
        // Additional Colors
        'additional-light-blue': '#A0C5CA',
        'additional-yellow': '#FFF500',
        'additional-peach': '#FFA364',
        'additional-burghundy': '#BA0055',
        'additional-plum': '#662D91',
        'additional-purple': '#8800FF',
        
        // Semantic Colors
        primary: '#D7DF23',
        secondary: '#FF6700',
        tertiary: '#FF0074',
        success: '#27AE60',
        warning: '#FF9232',
        error: '#FF5151',
        info: '#A0C5CA',
      },
      fontFamily: {
        'display': ['GT Eesti Pro Display', 'sans-serif'],
        'body': ['GT Eesti Pro Display', 'sans-serif'],
        'documentation': ['Roboto', 'sans-serif'],
      },
      fontSize: {
        'hero': ['60px', { lineHeight: '1.16em', letterSpacing: '0em' }],
        'header-1': ['36px', { lineHeight: '1.16em', letterSpacing: '0em' }],
        'header-2': ['24px', { lineHeight: '1.16em', letterSpacing: '0em' }],
        'subtitle': ['24px', { lineHeight: '1.16em', letterSpacing: '0em' }],
        'title': ['18px', { lineHeight: '1.16em', letterSpacing: '0em' }],
        'text-main': ['16px', { lineHeight: '1.25em', letterSpacing: '0em' }],
        'text-uppercase': ['16px', { lineHeight: '1.5em', letterSpacing: '0em' }],
        'text-body': ['16px', { lineHeight: '1.125em', letterSpacing: '0em' }],
        'button': ['16px', { lineHeight: '1.16em', letterSpacing: '0em' }],
        'badge': ['12px', { lineHeight: '1.33em', letterSpacing: '0em' }],
        'caption': ['14px', { lineHeight: '1.29em', letterSpacing: '0em' }],
        'caption-crossed': ['14px', { lineHeight: '1.14em', letterSpacing: '0em' }],
        'link': ['16px', { lineHeight: '1.16em', letterSpacing: '0em' }],
        'link-small': ['14px', { lineHeight: '1.29em', letterSpacing: '0em' }],
      },
      fontWeight: {
        'light': '300',
        'regular': '400',
        'medium': '500',
        'bold': '700',
      },
      textDecoration: {
        'strikethrough': 'line-through',
      },
      textTransform: {
        'upper': 'uppercase',
      },
      spacing: {
        'xxs': '4px',
        'xs': '8px',
        's': '16px',
        'm': '24px',
        'l': '32px',
        'xl': '40px',
        'xxl': '48px',
        'xxxl': '64px',
      }
    }
  }
}
```

### CSS переменные
```css
:root {
  /* Basic Colors */
  --color-basic-white: #FFFFFF;
  --color-basic-black: #000000;
  --color-basic-red: #FF5151;
  --color-basic-orange: #FF9232;
  --color-basic-green: #27AE60;
  
  /* Brand Colors */
  --color-brand-lime: #D7DF23;
  --color-brand-lime-light: #EAF226;
  --color-brand-lime-dark: #C1C91F;
  --color-brand-lime-darker: #737800;
  --color-brand-orange: #FF6700;
  --color-brand-fuchsia: #FF0074;
  --color-brand-night: #262626;
  
  /* Grayscale */
  --color-gray-blocks: #F8F8F8;
  --color-gray-stroke: #EFEFEF;
  --color-gray-background: #CFCFCF;
  --color-gray-banner: #C4C4C4;
  --color-gray-text: #828282;
  
  /* Additional Colors */
  --color-additional-light-blue: #A0C5CA;
  --color-additional-yellow: #FFF500;
  --color-additional-peach: #FFA364;
  --color-additional-burghundy: #BA0055;
  --color-additional-plum: #662D91;
  --color-additional-purple: #8800FF;
  
  /* Semantic Colors */
  --color-primary: #D7DF23;
  --color-secondary: #FF6700;
  --color-tertiary: #FF0074;
  --color-success: #27AE60;
  --color-warning: #FF9232;
  --color-error: #FF5151;
  --color-info: #A0C5CA;
  
  /* Typography */
  --font-display: 'GT Eesti Pro Display', sans-serif;
  --font-body: 'GT Eesti Pro Display', sans-serif;
  --font-documentation: 'Roboto', sans-serif;
  
  /* Font Weights */
  --font-weight-light: 300;
  --font-weight-regular: 400;
  --font-weight-medium: 500;
  --font-weight-bold: 700;
  
  /* Font Sizes */
  --font-size-hero: 60px;
  --font-size-header-1: 36px;
  --font-size-header-2: 24px;
  --font-size-subtitle: 24px;
  --font-size-title: 18px;
  --font-size-text-main: 16px;
  --font-size-text-uppercase: 16px;
  --font-size-text-body: 16px;
  --font-size-button: 16px;
  --font-size-badge: 12px;
  --font-size-caption: 14px;
  --font-size-caption-crossed: 14px;
  --font-size-link: 16px;
  --font-size-link-small: 14px;
  
  /* Line Heights */
  --line-height-hero: 1.16em;
  --line-height-header-1: 1.16em;
  --line-height-header-2: 1.16em;
  --line-height-subtitle: 1.16em;
  --line-height-title: 1.16em;
  --line-height-text-main: 1.25em;
  --line-height-text-uppercase: 1.5em;
  --line-height-text-body: 1.125em;
  --line-height-button: 1.16em;
  --line-height-badge: 1.33em;
  --line-height-caption: 1.29em;
  --line-height-caption-crossed: 1.14em;
  --line-height-link: 1.16em;
  --line-height-link-small: 1.29em;
  
  /* Spacing */
  --spacing-xxs: 4px;
  --spacing-xs: 8px;
  --spacing-s: 16px;
  --spacing-m: 24px;
  --spacing-l: 32px;
  --spacing-xl: 40px;
  --spacing-xxl: 48px;
  --spacing-xxxl: 64px;
}
```

## Заключение

Дизайн-система MyShop обеспечивает:

1. **Консистентность**: Единый стиль для всех компонентов
2. **Масштабируемость**: Легкое добавление новых элементов
3. **Адаптивность**: Работа на всех устройствах
4. **Доступность**: Поддержка стандартов доступности
5. **Производительность**: Оптимизированные компоненты

Система готова для интеграции с shadcn/ui и Tailwind CSS в рамках Feature-Sliced Design архитектуры.
