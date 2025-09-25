# Система характеристик товаров MyShop

## 📋 Обзор системы

Этот документ описывает расширенную систему характеристик товаров для маркетплейса MyShop, покрывающую все возможные типы товаров: от электроники до продуктов питания, от одежды до строительных материалов.

---

## 🏗️ Архитектура системы характеристик

### **Иерархическая структура**
```
ProductSpecifications
├── CategorySpecifications (характеристики по категориям)
├── ProductAttributes (атрибуты товара)
├── ProductVariants (варианты товара)
├── ProductMeasurements (измерения)
└── ProductProperties (свойства)
```

---

## 📊 Типы характеристик

### **1. Физические характеристики**

#### **Размеры и вес**
```typescript
// entities/product/types/specifications.ts
export interface PhysicalSpecifications {
  // Размеры
  dimensions: {
    length: number
    width: number
    height: number
    unit: 'mm' | 'cm' | 'm' | 'inch'
  }
  
  // Вес
  weight: {
    value: number
    unit: 'g' | 'kg' | 'lb' | 'oz'
  }
  
  // Объем (для жидкостей)
  volume?: {
    value: number
    unit: 'ml' | 'l' | 'fl_oz' | 'gal'
  }
  
  // Плотность (для сыпучих)
  density?: {
    value: number
    unit: 'g/cm³' | 'kg/m³'
  }
}
```

#### **Материалы и состав**
```typescript
export interface MaterialSpecifications {
  // Основной материал
  primaryMaterial: string
  
  // Дополнительные материалы
  secondaryMaterials: string[]
  
  // Состав (для продуктов питания)
  composition?: {
    ingredients: string[]
    allergens: string[]
    nutritionalInfo: NutritionalInfo
  }
  
  // Строительные материалы
  constructionMaterials?: {
    type: 'concrete' | 'wood' | 'metal' | 'plastic' | 'glass'
    grade: string
    strength?: number
    durability?: string
  }
}
```

### **2. Технические характеристики**

#### **Электроника**
```typescript
export interface ElectronicsSpecifications {
  // Процессор
  processor?: {
    brand: string
    model: string
    cores: number
    frequency: number
    unit: 'GHz' | 'MHz'
  }
  
  // Память
  memory?: {
    ram: {
      size: number
      unit: 'GB' | 'MB'
      type: 'DDR3' | 'DDR4' | 'DDR5'
    }
    storage: {
      size: number
      unit: 'GB' | 'TB'
      type: 'SSD' | 'HDD' | 'NVMe'
    }
  }
  
  // Дисплей
  display?: {
    size: number
    unit: 'inch' | 'cm'
    resolution: string
    type: 'LCD' | 'LED' | 'OLED' | 'AMOLED'
    refreshRate: number
    unit: 'Hz'
  }
  
  // Батарея
  battery?: {
    capacity: number
    unit: 'mAh' | 'Wh'
    type: 'Li-ion' | 'Li-poly' | 'NiMH'
    removable: boolean
  }
  
  // Подключения
  connectivity: {
    wifi: string[]
    bluetooth: string
    ports: string[]
    cellular?: string
  }
}
```

#### **Бытовая техника**
```typescript
export interface ApplianceSpecifications {
  // Энергопотребление
  powerConsumption: {
    wattage: number
    energyClass: 'A+++' | 'A++' | 'A+' | 'A' | 'B' | 'C' | 'D'
    annualConsumption?: number
    unit: 'kWh/year'
  }
  
  // Вместимость
  capacity?: {
    value: number
    unit: 'L' | 'kg' | 'items'
    type: 'washing' | 'drying' | 'cooling' | 'cooking'
  }
  
  // Функции
  features: string[]
  
  // Управление
  controls: {
    type: 'mechanical' | 'electronic' | 'smart'
    display?: boolean
    remoteControl?: boolean
  }
}
```

### **3. Характеристики продуктов питания**

#### **Пищевые продукты**
```typescript
export interface FoodSpecifications {
  // Пищевая ценность
  nutritionalInfo: {
    calories: number
    protein: number
    carbohydrates: number
    fat: number
    fiber?: number
    sugar?: number
    sodium?: number
    unit: 'per 100g' | 'per serving'
  }
  
  // Состав
  ingredients: string[]
  allergens: string[]
  
  // Хранение
  storage: {
    temperature: {
      min: number
      max: number
      unit: '°C' | '°F'
    }
    humidity?: {
      min: number
      max: number
      unit: '%'
    }
    shelfLife: {
      value: number
      unit: 'days' | 'months' | 'years'
      from: 'production' | 'opening'
    }
  }
  
  // Происхождение
  origin?: {
    country: string
    region?: string
    organic: boolean
    fairTrade: boolean
  }
}
```

#### **Напитки**
```typescript
export interface BeverageSpecifications {
  // Основные характеристики
  type: 'alcoholic' | 'non-alcoholic' | 'energy' | 'sports'
  alcoholContent?: number
  unit: '%' | 'proof'
  
  // Объем
  volume: {
    value: number
    unit: 'ml' | 'l' | 'fl_oz' | 'gal'
  }
  
  // Температура подачи
  servingTemperature: {
    min: number
    max: number
    unit: '°C' | '°F'
  }
  
  // Упаковка
  packaging: {
    material: 'glass' | 'plastic' | 'aluminum' | 'cardboard'
    recyclable: boolean
    returnable: boolean
  }
}
```

### **4. Характеристики одежды**

#### **Одежда и обувь**
```typescript
export interface ClothingSpecifications {
  // Размеры
  sizes: {
    available: string[]
    type: 'numeric' | 'letter' | 'custom'
    chart?: string // ссылка на таблицу размеров
  }
  
  // Материалы
  materials: {
    primary: string
    secondary?: string[]
    care: string[]
  }
  
  // Сезонность
  season: 'summer' | 'winter' | 'all-season' | 'spring' | 'autumn'
  
  // Стиль
  style: {
    gender: 'men' | 'women' | 'unisex' | 'kids'
    ageGroup?: 'baby' | 'toddler' | 'child' | 'teen' | 'adult'
    occasion: string[]
  }
  
  // Уход
  care: {
    washing: string[]
    drying: string[]
    ironing: string[]
    dryCleaning: boolean
  }
}
```

### **5. Характеристики строительных материалов**

#### **Строительные материалы**
```typescript
export interface ConstructionSpecifications {
  // Тип материала
  materialType: 'concrete' | 'wood' | 'metal' | 'plastic' | 'glass' | 'ceramic'
  
  // Прочность
  strength?: {
    compressive: number
    tensile: number
    unit: 'MPa' | 'PSI'
  }
  
  // Размеры
  dimensions: {
    length: number
    width: number
    thickness: number
    unit: 'mm' | 'cm' | 'm'
  }
  
  // Огнестойкость
  fireResistance?: {
    class: 'A' | 'B' | 'C' | 'D' | 'E' | 'F'
    time: number
    unit: 'minutes'
  }
  
  // Водостойкость
  waterResistance: {
    level: 'low' | 'medium' | 'high' | 'waterproof'
    rating?: string
  }
  
  // Экологичность
  environmental: {
    recyclable: boolean
    renewable: boolean
    carbonFootprint?: number
    unit: 'kg CO2'
  }
}
```

### **6. Характеристики сыпучих материалов**

#### **Сыпучие материалы**
```typescript
export interface BulkSpecifications {
  // Тип сыпучего материала
  type: 'sand' | 'gravel' | 'cement' | 'flour' | 'sugar' | 'salt' | 'grain'
  
  // Гранулометрический состав
  particleSize: {
    min: number
    max: number
    unit: 'mm' | 'μm'
    distribution?: string
  }
  
  // Плотность
  density: {
    bulk: number
    unit: 'kg/m³' | 'g/cm³'
  }
  
  // Влажность
  moisture?: {
    content: number
    unit: '%'
    maxAllowed: number
  }
  
  // Упаковка
  packaging: {
    type: 'bag' | 'bulk' | 'container'
    weight: number
    unit: 'kg' | 'ton'
    material: string
  }
}
```

---

## 🗄️ База данных для характеристик

### **Таблицы характеристик**
```sql
-- Категории характеристик
CREATE TABLE specification_categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  description TEXT,
  parent_id UUID REFERENCES specification_categories(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Типы характеристик
CREATE TABLE specification_types (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  data_type TEXT NOT NULL, -- 'string', 'number', 'boolean', 'json', 'enum'
  unit TEXT,
  required BOOLEAN DEFAULT false,
  category_id UUID REFERENCES specification_categories(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Значения характеристик для товаров
CREATE TABLE product_specifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id UUID REFERENCES products(id) ON DELETE CASCADE,
  specification_type_id UUID REFERENCES specification_types(id),
  value_text TEXT,
  value_number DECIMAL(10,4),
  value_boolean BOOLEAN,
  value_json JSONB,
  unit TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Связи категорий товаров с типами характеристик
CREATE TABLE category_specification_types (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  category_id UUID REFERENCES categories(id),
  specification_type_id UUID REFERENCES specification_types(id),
  required BOOLEAN DEFAULT false,
  display_order INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### **Индексы для производительности**
```sql
-- Индексы для поиска по характеристикам
CREATE INDEX idx_product_specifications_product ON product_specifications (product_id);
CREATE INDEX idx_product_specifications_type ON product_specifications (specification_type_id);
CREATE INDEX idx_product_specifications_value_text ON product_specifications USING gin(to_tsvector('english', value_text));
CREATE INDEX idx_product_specifications_value_number ON product_specifications (value_number);
CREATE INDEX idx_product_specifications_value_boolean ON product_specifications (value_boolean);

-- Индексы для фильтрации
CREATE INDEX idx_category_specification_types_category ON category_specification_types (category_id);
CREATE INDEX idx_specification_types_category ON specification_types (category_id);
```

---

## 🔌 API для характеристик

### **Endpoints для характеристик**
```typescript
// API: Product Specifications
GET /api/specifications/categories
GET /api/specifications/types
GET /api/specifications/types/category/:categoryId
GET /api/products/:id/specifications
POST /api/products/:id/specifications
PUT /api/products/:id/specifications/:specId
DELETE /api/products/:id/specifications/:specId

// API: Filtering by specifications
GET /api/products/search?specifications[color]=red&specifications[memory]=8GB
GET /api/products/filter?category=electronics&specifications[brand]=Apple
```

### **Типы для API**
```typescript
// entities/product/types/specifications.ts
export interface SpecificationCategory {
  id: string
  name: string
  slug: string
  description?: string
  parentId?: string
  children?: SpecificationCategory[]
}

export interface SpecificationType {
  id: string
  name: string
  slug: string
  dataType: 'string' | 'number' | 'boolean' | 'json' | 'enum'
  unit?: string
  required: boolean
  categoryId: string
  enumValues?: string[]
}

export interface ProductSpecification {
  id: string
  productId: string
  specificationTypeId: string
  specificationType: SpecificationType
  value: string | number | boolean | object
  unit?: string
}

export interface SpecificationFilter {
  [key: string]: string | number | boolean | string[]
}
```

---

## 🔍 Поиск и фильтрация по характеристикам

### **Algolia Integration для характеристик**
```typescript
// shared/lib/algolia-specifications.ts
import algoliasearch from 'algoliasearch/lite'

const client = algoliasearch(
  import.meta.env.VITE_ALGOLIA_APP_ID,
  import.meta.env.VITE_ALGOLIA_SEARCH_KEY
)

export const productsIndex = client.initIndex('products')

// Поиск по характеристикам
export const searchProductsBySpecifications = async (
  query: string, 
  specifications: SpecificationFilter
) => {
  const filters = Object.entries(specifications)
    .map(([key, value]) => {
      if (Array.isArray(value)) {
        return value.map(v => `specifications.${key}:${v}`).join(' OR ')
      }
      return `specifications.${key}:${value}`
    })
    .join(' AND ')

  const { hits } = await productsIndex.search(query, {
    filters,
    facets: ['specifications.*']
  })
  
  return hits
}

// Фильтрация по характеристикам
export const filterProductsBySpecifications = async (
  categoryId: string,
  specifications: SpecificationFilter
) => {
  const { hits } = await productsIndex.search('', {
    filters: `category_id:${categoryId} AND ${Object.entries(specifications)
      .map(([key, value]) => `specifications.${key}:${value}`)
      .join(' AND ')}`,
    facets: ['specifications.*']
  })
  
  return hits
}
```

---

## 🎨 UI компоненты для характеристик

### **Компонент отображения характеристик**
```typescript
// features/product-specifications/ui/ProductSpecifications.tsx
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/card"
import { Badge } from "@/shared/ui/badge"
import { Separator } from "@/shared/ui/separator"

interface ProductSpecificationsProps {
  specifications: ProductSpecification[]
  category: string
}

export function ProductSpecifications({ specifications, category }: ProductSpecificationsProps) {
  const groupedSpecs = specifications.reduce((acc, spec) => {
    const category = spec.specificationType.categoryId
    if (!acc[category]) acc[category] = []
    acc[category].push(spec)
    return acc
  }, {} as Record<string, ProductSpecification[]>)

  return (
    <Card>
      <CardHeader>
        <CardTitle>Характеристики</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {Object.entries(groupedSpecs).map(([categoryId, specs]) => (
          <div key={categoryId} className="space-y-2">
            <h4 className="font-semibold text-sm text-muted-foreground">
              {specs[0].specificationType.category?.name}
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {specs.map((spec) => (
                <div key={spec.id} className="flex justify-between">
                  <span className="text-sm font-medium">
                    {spec.specificationType.name}:
                  </span>
                  <span className="text-sm">
                    {formatSpecificationValue(spec)}
                  </span>
                </div>
              ))}
            </div>
            <Separator />
          </div>
        ))}
      </CardContent>
    </Card>
  )
}

function formatSpecificationValue(spec: ProductSpecification): string {
  switch (spec.specificationType.dataType) {
    case 'boolean':
      return spec.value ? 'Да' : 'Нет'
    case 'number':
      return `${spec.value} ${spec.unit || ''}`
    case 'json':
      return JSON.stringify(spec.value)
    default:
      return String(spec.value)
  }
}
```

### **Компонент фильтрации по характеристикам**
```typescript
// features/product-filters/ui/SpecificationFilters.tsx
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/card"
import { Checkbox } from "@/shared/ui/checkbox"
import { Slider } from "@/shared/ui/slider"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/shared/ui/select"

interface SpecificationFiltersProps {
  specifications: SpecificationType[]
  values: SpecificationFilter
  onChange: (filters: SpecificationFilter) => void
}

export function SpecificationFilters({ specifications, values, onChange }: SpecificationFiltersProps) {
  const handleSpecificationChange = (specId: string, value: any) => {
    onChange({
      ...values,
      [specId]: value
    })
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Фильтры</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {specifications.map((spec) => (
          <div key={spec.id} className="space-y-2">
            <label className="text-sm font-medium">
              {spec.name}
            </label>
            
            {spec.dataType === 'boolean' && (
              <Checkbox
                checked={values[spec.id] === true}
                onCheckedChange={(checked) => 
                  handleSpecificationChange(spec.id, checked)
                }
              />
            )}
            
            {spec.dataType === 'enum' && (
              <Select
                value={values[spec.id] as string}
                onValueChange={(value) => 
                  handleSpecificationChange(spec.id, value)
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder={`Выберите ${spec.name}`} />
                </SelectTrigger>
                <SelectContent>
                  {spec.enumValues?.map((value) => (
                    <SelectItem key={value} value={value}>
                      {value}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
            
            {spec.dataType === 'number' && (
              <Slider
                min={0}
                max={1000}
                step={1}
                value={[values[spec.id] as number || 0]}
                onValueChange={([value]) => 
                  handleSpecificationChange(spec.id, value)
                }
                className="w-full"
              />
            )}
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
```

---

## 📊 Статистика системы характеристик

### **Типы характеристик**: 6 основных категорий
- **Физические** - размеры, вес, объем, плотность
- **Технические** - электроника, бытовая техника
- **Пищевые** - продукты питания, напитки
- **Одежда** - размеры, материалы, уход
- **Строительные** - прочность, огнестойкость, экологичность
- **Сыпучие** - гранулометрия, плотность, влажность

### **Таблиц в БД**: 4
- `specification_categories` - категории характеристик
- `specification_types` - типы характеристик
- `product_specifications` - значения характеристик
- `category_specification_types` - связи категорий и характеристик

### **API Endpoints**: 7
### **UI компонентов**: 2
### **Типов данных**: 15+

---

## 🔗 Связанные документы

### **Техническая спецификация**
- [31_Technical_API_Specification.md](31_Technical_API_Specification.md) - Полная техническая спецификация API
- [32_Database_Schema_Diagram.md](32_Database_Schema_Diagram.md) - Схема базы данных

### **Анализ страниц**
- [12_Catalog_Page_Analysis.md](12_Catalog_Page_Analysis.md) - Каталог товаров с фильтрами
- [10_Product_Page_Reviews_Analysis.md](10_Product_Page_Reviews_Analysis.md) - Страница товара

---

*Последнее обновление: Декабрь 2024*
*Версия системы характеристик: 1.0*
*Создано для поддержки всех типов товаров в маркетплейсе MyShop*
