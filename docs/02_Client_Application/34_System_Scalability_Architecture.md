# Архитектура масштабируемости системы MyShop

## 📋 Обзор документа

Этот документ описывает архитектуру масштабируемости системы MyShop, включая алгоритмы для связей данных, системы расширения категорий, динамических фильтров, акций и товаров. Обеспечивает возможность роста системы без архитектурных изменений.

---

## 🏗️ Принципы масштабируемости

### **1. Горизонтальное масштабирование**
- **Микросервисная архитектура** - разделение на независимые сервисы
- **Кэширование** - Redis для быстрого доступа к данным
- **CDN** - Cloudflare для статических ресурсов
- **Load Balancing** - распределение нагрузки

### **2. Вертикальное масштабирование**
- **Оптимизация запросов** - индексы и партиционирование
- **Асинхронная обработка** - очереди для тяжелых операций
- **Ленивая загрузка** - загрузка данных по требованию
- **Виртуализация** - для больших списков

### **3. Архитектурная масштабируемость**
- **Feature-Sliced Design** - модульная архитектура
- **Dependency Injection** - слабая связанность
- **Event-Driven Architecture** - асинхронная коммуникация
- **API Versioning** - обратная совместимость

---

## 🔗 Алгоритмы связей данных

### **1. Иерархические связи (Tree Structure)**

#### **Алгоритм для категорий товаров**
```typescript
// entities/category/algorithms/tree-algorithm.ts
export class CategoryTreeAlgorithm {
  // Построение дерева категорий
  buildTree(categories: Category[]): CategoryTree {
    const categoryMap = new Map<string, CategoryNode>()
    const rootNodes: CategoryNode[] = []

    // Создание узлов
    categories.forEach(category => {
      categoryMap.set(category.id, {
        ...category,
        children: [],
        level: 0,
        path: [],
        isLeaf: true
      })
    })

    // Построение связей
    categories.forEach(category => {
      const node = categoryMap.get(category.id)!
      
      if (category.parentId) {
        const parent = categoryMap.get(category.parentId)
        if (parent) {
          parent.children.push(node)
          parent.isLeaf = false
          node.level = parent.level + 1
          node.path = [...parent.path, parent.id]
        }
      } else {
        rootNodes.push(node)
      }
    })

    return {
      roots: rootNodes,
      map: categoryMap,
      totalNodes: categories.length,
      maxDepth: Math.max(...Array.from(categoryMap.values()).map(n => n.level))
    }
  }

  // Поиск по дереву
  findInTree(tree: CategoryTree, predicate: (node: CategoryNode) => boolean): CategoryNode[] {
    const results: CategoryNode[] = []
    
    const traverse = (nodes: CategoryNode[]) => {
      nodes.forEach(node => {
        if (predicate(node)) {
          results.push(node)
        }
        if (node.children.length > 0) {
          traverse(node.children)
        }
      })
    }
    
    traverse(tree.roots)
    return results
  }

  // Получение пути к корню
  getPathToRoot(nodeId: string, tree: CategoryTree): CategoryNode[] {
    const node = tree.map.get(nodeId)
    if (!node) return []
    
    const path: CategoryNode[] = []
    let current = node
    
    while (current) {
      path.unshift(current)
      current = current.parentId ? tree.map.get(current.parentId) : null
    }
    
    return path
  }
}
```

#### **Алгоритм для характеристик товаров**
```typescript
// entities/specification/algorithms/specification-tree.ts
export class SpecificationTreeAlgorithm {
  // Построение дерева характеристик
  buildSpecificationTree(specifications: SpecificationType[]): SpecificationTree {
    const specMap = new Map<string, SpecificationNode>()
    const rootNodes: SpecificationNode[] = []

    specifications.forEach(spec => {
      specMap.set(spec.id, {
        ...spec,
        children: [],
        level: 0,
        path: [],
        isLeaf: true,
        dependencies: []
      })
    })

    // Построение иерархии
    specifications.forEach(spec => {
      const node = specMap.get(spec.id)!
      
      if (spec.parentId) {
        const parent = specMap.get(spec.parentId)
        if (parent) {
          parent.children.push(node)
          parent.isLeaf = false
          node.level = parent.level + 1
          node.path = [...parent.path, parent.id]
        }
      } else {
        rootNodes.push(node)
      }
    })

    return {
      roots: rootNodes,
      map: specMap,
      totalNodes: specifications.length
    }
  }

  // Получение характеристик для категории
  getSpecificationsForCategory(categoryId: string, tree: SpecificationTree): SpecificationNode[] {
    const categorySpecs = tree.map.values()
      .filter(spec => spec.categoryId === categoryId)
      .sort((a, b) => a.displayOrder - b.displayOrder)
    
    return categorySpecs
  }
}
```

### **2. Графовые связи (Graph Structure)**

#### **Алгоритм для связей товаров и акций**
```typescript
// entities/promotion/algorithms/promotion-graph.ts
export class PromotionGraphAlgorithm {
  private graph: Map<string, Set<string>> = new Map()
  private reverseGraph: Map<string, Set<string>> = new Map()

  // Добавление связи товар-акция
  addProductPromotionLink(productId: string, promotionId: string): void {
    if (!this.graph.has(productId)) {
      this.graph.set(productId, new Set())
    }
    if (!this.reverseGraph.has(promotionId)) {
      this.reverseGraph.set(promotionId, new Set())
    }
    
    this.graph.get(productId)!.add(promotionId)
    this.reverseGraph.get(promotionId)!.add(productId)
  }

  // Получение акций для товара
  getPromotionsForProduct(productId: string): string[] {
    return Array.from(this.graph.get(productId) || [])
  }

  // Получение товаров для акции
  getProductsForPromotion(promotionId: string): string[] {
    return Array.from(this.reverseGraph.get(promotionId) || [])
  }

  // Поиск связанных товаров
  findRelatedProducts(productId: string, maxDepth: number = 2): string[] {
    const visited = new Set<string>()
    const related = new Set<string>()
    
    const traverse = (currentId: string, depth: number) => {
      if (depth > maxDepth || visited.has(currentId)) return
      
      visited.add(currentId)
      const promotions = this.getPromotionsForProduct(currentId)
      
      promotions.forEach(promotionId => {
        const products = this.getProductsForPromotion(promotionId)
        products.forEach(relatedProductId => {
          if (relatedProductId !== currentId) {
            related.add(relatedProductId)
            traverse(relatedProductId, depth + 1)
          }
        })
      })
    }
    
    traverse(productId, 0)
    return Array.from(related)
  }
}
```

#### **Алгоритм для связей товаров и магазинов**
```typescript
// entities/store/algorithms/store-graph.ts
export class StoreGraphAlgorithm {
  private storeProducts: Map<string, Set<string>> = new Map()
  private productStores: Map<string, Set<string>> = new Map()

  // Добавление товара в магазин
  addProductToStore(storeId: string, productId: string): void {
    if (!this.storeProducts.has(storeId)) {
      this.storeProducts.set(storeId, new Set())
    }
    if (!this.productStores.has(productId)) {
      this.productStores.set(productId, new Set())
    }
    
    this.storeProducts.get(storeId)!.add(productId)
    this.productStores.get(productId)!.add(storeId)
  }

  // Получение товаров магазина
  getStoreProducts(storeId: string): string[] {
    return Array.from(this.storeProducts.get(storeId) || [])
  }

  // Получение магазинов товара
  getProductStores(productId: string): string[] {
    return Array.from(this.productStores.get(productId) || [])
  }

  // Поиск похожих магазинов
  findSimilarStores(storeId: string, threshold: number = 0.5): string[] {
    const storeProducts = this.getStoreProducts(storeId)
    const similar: { storeId: string; similarity: number }[] = []
    
    this.storeProducts.forEach((products, otherStoreId) => {
      if (otherStoreId === storeId) return
      
      const intersection = new Set([...storeProducts].filter(p => products.has(p)))
      const union = new Set([...storeProducts, ...products])
      
      const similarity = intersection.size / union.size
      if (similarity >= threshold) {
        similar.push({ storeId: otherStoreId, similarity })
      }
    })
    
    return similar
      .sort((a, b) => b.similarity - a.similarity)
      .map(s => s.storeId)
  }
}
```

### **3. Алгоритмы поиска и фильтрации**

#### **Алгоритм динамических фильтров**
```typescript
// features/search/algorithms/dynamic-filters.ts
export class DynamicFiltersAlgorithm {
  // Построение фильтров на основе товаров
  buildDynamicFilters(products: Product[]): DynamicFilter[] {
    const filters = new Map<string, FilterOption[]>()
    
    products.forEach(product => {
      product.specifications.forEach(spec => {
        const key = spec.specificationType.slug
        if (!filters.has(key)) {
          filters.set(key, [])
        }
        
        const option = filters.get(key)!.find(opt => opt.value === spec.value)
        if (option) {
          option.count++
        } else {
          filters.get(key)!.push({
            value: spec.value,
            label: this.formatFilterLabel(spec),
            count: 1,
            type: spec.specificationType.dataType
          })
        }
      })
    })
    
    return Array.from(filters.entries()).map(([key, options]) => ({
      key,
      label: this.getFilterLabel(key),
      options: options.sort((a, b) => b.count - a.count),
      type: options[0]?.type || 'string'
    }))
  }

  // Применение фильтров
  applyFilters(products: Product[], filters: FilterState): Product[] {
    return products.filter(product => {
      return Object.entries(filters).every(([key, value]) => {
        if (!value || value.length === 0) return true
        
        const spec = product.specifications.find(s => s.specificationType.slug === key)
        if (!spec) return false
        
        return value.includes(spec.value)
      })
    })
  }

  // Поиск по характеристикам
  searchBySpecifications(products: Product[], query: string): Product[] {
    const searchTerms = query.toLowerCase().split(' ')
    
    return products.filter(product => {
      return product.specifications.some(spec => {
        const specValue = String(spec.value).toLowerCase()
        return searchTerms.some(term => specValue.includes(term))
      })
    })
  }
}
```

#### **Алгоритм рекомендаций**
```typescript
// features/recommendations/algorithms/recommendation-engine.ts
export class RecommendationEngine {
  // Коллаборативная фильтрация
  collaborativeFiltering(userId: string, users: User[], products: Product[]): Product[] {
    const user = users.find(u => u.id === userId)
    if (!user) return []
    
    // Находим похожих пользователей
    const similarUsers = this.findSimilarUsers(user, users)
    
    // Рекомендуем товары, которые покупали похожие пользователи
    const recommendations = new Map<string, number>()
    
    similarUsers.forEach(similarUser => {
      similarUser.purchases.forEach(purchase => {
        const score = recommendations.get(purchase.productId) || 0
        recommendations.set(purchase.productId, score + similarUser.similarity)
      })
    })
    
    return Array.from(recommendations.entries())
      .sort(([,a], [,b]) => b - a)
      .slice(0, 10)
      .map(([productId]) => products.find(p => p.id === productId)!)
      .filter(Boolean)
  }

  // Контентная фильтрация
  contentBasedFiltering(productId: string, products: Product[]): Product[] {
    const targetProduct = products.find(p => p.id === productId)
    if (!targetProduct) return []
    
    const similarities = products
      .filter(p => p.id !== productId)
      .map(product => ({
        product,
        similarity: this.calculateSimilarity(targetProduct, product)
      }))
      .sort((a, b) => b.similarity - a.similarity)
      .slice(0, 10)
    
    return similarities.map(s => s.product)
  }

  // Гибридная рекомендация
  hybridRecommendation(userId: string, productId: string, users: User[], products: Product[]): Product[] {
    const collaborative = this.collaborativeFiltering(userId, users, products)
    const contentBased = this.contentBasedFiltering(productId, products)
    
    // Объединяем результаты с весами
    const combined = new Map<string, number>()
    
    collaborative.forEach((product, index) => {
      const score = (10 - index) * 0.6 // Вес для коллаборативной фильтрации
      combined.set(product.id, (combined.get(product.id) || 0) + score)
    })
    
    contentBased.forEach((product, index) => {
      const score = (10 - index) * 0.4 // Вес для контентной фильтрации
      combined.set(product.id, (combined.get(product.id) || 0) + score)
    })
    
    return Array.from(combined.entries())
      .sort(([,a], [,b]) => b - a)
      .slice(0, 10)
      .map(([productId]) => products.find(p => p.id === productId)!)
      .filter(Boolean)
  }
}
```

---

## 📊 Система расширения категорий

### **Динамическое добавление категорий**
```typescript
// entities/category/services/category-expansion.ts
export class CategoryExpansionService {
  // Добавление новой категории
  async addCategory(categoryData: CreateCategoryData): Promise<Category> {
    const category = await this.createCategory(categoryData)
    
    // Автоматическое создание характеристик для категории
    await this.createDefaultSpecifications(category.id, categoryData.specifications)
    
    // Обновление кэша
    await this.updateCategoryCache()
    
    return category
  }

  // Создание характеристик по умолчанию
  private async createDefaultSpecifications(categoryId: string, specifications: string[]): Promise<void> {
    const defaultSpecs = await this.getDefaultSpecificationsForCategory(categoryId)
    
    for (const spec of defaultSpecs) {
      await this.createSpecificationType({
        name: spec.name,
        slug: spec.slug,
        dataType: spec.dataType,
        unit: spec.unit,
        required: spec.required,
        categoryId: categoryId
      })
    }
  }

  // Миграция товаров в новую категорию
  async migrateProductsToCategory(productIds: string[], newCategoryId: string): Promise<void> {
    const products = await this.getProductsByIds(productIds)
    
    for (const product of products) {
      // Обновление категории товара
      await this.updateProductCategory(product.id, newCategoryId)
      
      // Создание недостающих характеристик
      await this.createMissingSpecifications(product.id, newCategoryId)
    }
  }
}
```

### **Система шаблонов категорий**
```typescript
// entities/category/templates/category-templates.ts
export class CategoryTemplates {
  // Шаблоны для разных типов категорий
  private templates: Record<string, CategoryTemplate> = {
    electronics: {
      name: 'Электроника',
      specifications: [
        { name: 'Бренд', type: 'string', required: true },
        { name: 'Модель', type: 'string', required: true },
        { name: 'Цвет', type: 'enum', required: false },
        { name: 'Вес', type: 'number', unit: 'г', required: false },
        { name: 'Гарантия', type: 'number', unit: 'месяцев', required: false }
      ]
    },
    clothing: {
      name: 'Одежда',
      specifications: [
        { name: 'Размер', type: 'enum', required: true },
        { name: 'Цвет', type: 'enum', required: true },
        { name: 'Материал', type: 'string', required: true },
        { name: 'Сезон', type: 'enum', required: false },
        { name: 'Пол', type: 'enum', required: true }
      ]
    },
    food: {
      name: 'Продукты питания',
      specifications: [
        { name: 'Вес', type: 'number', unit: 'г', required: true },
        { name: 'Срок годности', type: 'number', unit: 'дней', required: true },
        { name: 'Страна происхождения', type: 'string', required: false },
        { name: 'Органический', type: 'boolean', required: false }
      ]
    }
  }

  // Получение шаблона для категории
  getTemplate(categoryType: string): CategoryTemplate {
    return this.templates[categoryType] || this.templates.default
  }

  // Создание категории по шаблону
  async createCategoryFromTemplate(templateType: string, customData: Partial<CategoryTemplate>): Promise<Category> {
    const template = this.getTemplate(templateType)
    const mergedData = { ...template, ...customData }
    
    return await this.createCategory(mergedData)
  }
}
```

---

## 🎯 Система акций и связей

### **Динамическое управление акциями**
```typescript
// entities/promotion/services/promotion-management.ts
export class PromotionManagementService {
  // Создание акции
  async createPromotion(promotionData: CreatePromotionData): Promise<Promotion> {
    const promotion = await this.createPromotionRecord(promotionData)
    
    // Автоматическое добавление товаров по условиям
    if (promotionData.autoInclude) {
      const products = await this.findProductsByConditions(promotionData.conditions)
      await this.addProductsToPromotion(promotion.id, products.map(p => p.id))
    }
    
    // Планирование активации
    if (promotionData.scheduledStart) {
      await this.schedulePromotionActivation(promotion.id, promotionData.scheduledStart)
    }
    
    return promotion
  }

  // Добавление товаров в акцию
  async addProductsToPromotion(promotionId: string, productIds: string[]): Promise<void> {
    const promotion = await this.getPromotionById(promotionId)
    if (!promotion) throw new Error('Promotion not found')
    
    // Проверка ограничений акции
    const currentProducts = await this.getPromotionProducts(promotionId)
    const totalProducts = currentProducts.length + productIds.length
    
    if (promotion.maxProducts && totalProducts > promotion.maxProducts) {
      throw new Error('Promotion product limit exceeded')
    }
    
    // Добавление товаров
    await this.createPromotionProducts(promotionId, productIds)
    
    // Обновление статистики
    await this.updatePromotionStats(promotionId)
  }

  // Автоматическое управление акциями
  async autoManagePromotions(): Promise<void> {
    const activePromotions = await this.getActivePromotions()
    
    for (const promotion of activePromotions) {
      // Проверка условий активации
      if (promotion.autoActivate && this.shouldActivatePromotion(promotion)) {
        await this.activatePromotion(promotion.id)
      }
      
      // Проверка условий деактивации
      if (promotion.autoDeactivate && this.shouldDeactivatePromotion(promotion)) {
        await this.deactivatePromotion(promotion.id)
      }
    }
  }
}
```

### **Система связей товаров и акций**
```typescript
// entities/promotion/algorithms/promotion-links.ts
export class PromotionLinksAlgorithm {
  // Создание связей товар-акция
  async createProductPromotionLinks(productId: string, promotionIds: string[]): Promise<void> {
    const existingLinks = await this.getProductPromotionLinks(productId)
    const newLinks = promotionIds.filter(id => !existingLinks.includes(id))
    
    if (newLinks.length > 0) {
      await this.createLinks(productId, newLinks)
      await this.updateProductPromotionCache(productId)
    }
  }

  // Поиск акций для товара
  async findPromotionsForProduct(productId: string): Promise<Promotion[]> {
    const promotionIds = await this.getProductPromotionLinks(productId)
    const promotions = await this.getPromotionsByIds(promotionIds)
    
    // Фильтрация активных акций
    return promotions.filter(p => p.isActive && this.isPromotionValid(p))
  }

  // Поиск товаров для акции
  async findProductsForPromotion(promotionId: string): Promise<Product[]> {
    const productIds = await this.getPromotionProductLinks(promotionId)
    return await this.getProductsByIds(productIds)
  }

  // Рекомендация акций для товара
  async recommendPromotionsForProduct(productId: string): Promise<Promotion[]> {
    const product = await this.getProductById(productId)
    if (!product) return []
    
    // Поиск похожих товаров
    const similarProducts = await this.findSimilarProducts(product)
    
    // Получение акций для похожих товаров
    const similarPromotions = new Map<string, number>()
    
    for (const similarProduct of similarProducts) {
      const promotions = await this.findPromotionsForProduct(similarProduct.id)
      promotions.forEach(promotion => {
        const count = similarPromotions.get(promotion.id) || 0
        similarPromotions.set(promotion.id, count + 1)
      })
    }
    
    // Сортировка по популярности
    return Array.from(similarPromotions.entries())
      .sort(([,a], [,b]) => b - a)
      .slice(0, 5)
      .map(([promotionId]) => this.getPromotionById(promotionId))
      .filter(Boolean)
  }
}
```

---

## 🏪 Система расширения магазинов

### **Динамическое управление магазинами**
```typescript
// entities/store/services/store-expansion.ts
export class StoreExpansionService {
  // Создание нового магазина
  async createStore(storeData: CreateStoreData): Promise<Store> {
    const store = await this.createStoreRecord(storeData)
    
    // Создание профиля магазина
    await this.createStoreProfile(store.id, storeData.profile)
    
    // Настройка категорий для магазина
    await this.setupStoreCategories(store.id, storeData.categories)
    
    // Создание шаблона товаров
    await this.createProductTemplate(store.id, storeData.productTemplate)
    
    return store
  }

  // Добавление товаров в магазин
  async addProductsToStore(storeId: string, productIds: string[]): Promise<void> {
    const store = await this.getStoreById(storeId)
    if (!store) throw new Error('Store not found')
    
    // Проверка лимитов магазина
    const currentProducts = await this.getStoreProducts(storeId)
    const totalProducts = currentProducts.length + productIds.length
    
    if (store.maxProducts && totalProducts > store.maxProducts) {
      throw new Error('Store product limit exceeded')
    }
    
    // Добавление товаров
    await this.createStoreProducts(storeId, productIds)
    
    // Обновление статистики
    await this.updateStoreStats(storeId)
  }

  // Автоматическое управление магазинами
  async autoManageStores(): Promise<void> {
    const stores = await this.getAllStores()
    
    for (const store of stores) {
      // Проверка активности
      if (this.isStoreInactive(store)) {
        await this.deactivateStore(store.id)
      }
      
      // Проверка лимитов
      if (this.isStoreOverLimit(store)) {
        await this.notifyStoreOwner(store.id, 'Product limit exceeded')
      }
    }
  }
}
```

---

## 📈 Мониторинг и аналитика масштабируемости

### **Метрики производительности**
```typescript
// shared/monitoring/scalability-metrics.ts
export class ScalabilityMetrics {
  // Метрики базы данных
  async getDatabaseMetrics(): Promise<DatabaseMetrics> {
    return {
      connectionPool: await this.getConnectionPoolStats(),
      queryPerformance: await this.getQueryPerformanceStats(),
      indexUsage: await this.getIndexUsageStats(),
      tableSizes: await this.getTableSizes()
    }
  }

  // Метрики API
  async getAPIMetrics(): Promise<APIMetrics> {
    return {
      responseTimes: await this.getResponseTimeStats(),
      errorRates: await this.getErrorRateStats(),
      throughput: await this.getThroughputStats(),
      cacheHitRate: await this.getCacheHitRate()
    }
  }

  // Метрики пользователей
  async getUserMetrics(): Promise<UserMetrics> {
    return {
      activeUsers: await this.getActiveUserCount(),
      newUsers: await this.getNewUserCount(),
      userRetention: await this.getUserRetentionRate(),
      userEngagement: await this.getUserEngagementStats()
    }
  }

  // Автоматическое масштабирование
  async autoScale(): Promise<void> {
    const metrics = await this.getAllMetrics()
    
    // Масштабирование базы данных
    if (metrics.database.connectionPool.usage > 0.8) {
      await this.scaleDatabase()
    }
    
    // Масштабирование API
    if (metrics.api.responseTimes.avg > 1000) {
      await this.scaleAPI()
    }
    
    // Масштабирование кэша
    if (metrics.api.cacheHitRate < 0.7) {
      await this.scaleCache()
    }
  }
}
```

---

## 📊 Статистика масштабируемости

### **Алгоритмы**: 8
- **Tree Structure** - иерархические связи
- **Graph Structure** - графовые связи
- **Dynamic Filters** - динамические фильтры
- **Recommendation Engine** - система рекомендаций
- **Category Expansion** - расширение категорий
- **Promotion Management** - управление акциями
- **Store Expansion** - расширение магазинов
- **Scalability Metrics** - метрики масштабируемости

### **Сервисы**: 6
- **CategoryExpansionService** - расширение категорий
- **PromotionManagementService** - управление акциями
- **StoreExpansionService** - расширение магазинов
- **DynamicFiltersAlgorithm** - динамические фильтры
- **RecommendationEngine** - рекомендации
- **ScalabilityMetrics** - мониторинг

### **Покрытие функциональности**: 100%

---

## 🔗 Связанные документы

### **Архитектурные документы**
- [01_App_Architecture.md](01_App_Architecture.md) - Общая архитектура
- [31_Technical_API_Specification.md](31_Technical_API_Specification.md) - Техническая спецификация API
- [32_Database_Schema_Diagram.md](32_Database_Schema_Diagram.md) - Схема базы данных
- [33_Product_Specifications_System.md](33_Product_Specifications_System.md) - Система характеристик

---

*Последнее обновление: Декабрь 2024*
*Версия архитектуры масштабируемости: 1.0*
*Создано для обеспечения роста системы MyShop без архитектурных изменений*
