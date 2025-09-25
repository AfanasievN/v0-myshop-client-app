import { Monitor, Smartphone, Headphones, Gamepad2, Watch, Laptop, Camera, Tv, Home, PackageSearch } from "lucide-react"

import type { Product } from "@/shared/types/product"

export const heroSlides = [
  {
    id: "new-year-sale",
    title: "Скидки до 50%",
    subtitle: "На крупную и мелкую бытовую технику",
    imageUrl: "/placeholder.jpg",
    ctaLabel: "Выбрать технику",
    ctaHref: "/promotions/sale",
    badge: "Только до 31 декабря",
  },
  {
    id: "apple-week",
    title: "Apple Week",
    subtitle: "Экосистема устройств по лучшим ценам",
    imageUrl: "/macbook-air-m3.jpg",
    ctaLabel: "Собрать комплект",
    ctaHref: "/catalog/electronics",
    badge: "Новинки",
  },
  {
    id: "gaming-marathon",
    title: "Геймерам",
    subtitle: "Консоли, аксессуары и игры со скидками",
    imageUrl: "/adidas-ultraboost-22.jpg",
    ctaLabel: "В каталог",
    ctaHref: "/catalog/gaming",
    badge: "Хит продаж",
  },
]

export const heroSidePromos = [
  {
    id: "delivery",
    title: "Доставка сегодня",
    description: "Получите заказ уже сегодня по Кишинёву",
    imageUrl: "/placeholder-logo.png",
    href: "/delivery-payment",
  },
  {
    id: "bonus",
    title: "Бонусы за покупки",
    description: "Дарим до 10% баллами на следующую покупку",
    imageUrl: "/placeholder-logo.svg",
    href: "/profile/loyalty",
  },
]

export const quickCategories = [
  { id: "smartphones", label: "Смартфоны", icon: Smartphone, href: "/catalog/smartphones" },
  { id: "laptops", label: "Ноутбуки", icon: Laptop, href: "/catalog/laptops" },
  { id: "desktops", label: "Компьютеры", icon: Monitor, href: "/catalog/computers" },
  { id: "tv", label: "Телевизоры", icon: Tv, href: "/catalog/tvs" },
  { id: "audio", label: "Аудио", icon: Headphones, href: "/catalog/audio" },
  { id: "photo", label: "Фото и видео", icon: Camera, href: "/catalog/photo-video" },
  { id: "wearables", label: "Гаджеты", icon: Watch, href: "/catalog/wearables" },
  { id: "gaming", label: "Игровые", icon: Gamepad2, href: "/catalog/gaming" },
  { id: "home", label: "Для дома", icon: Home, href: "/catalog/appliances" },
  { id: "accessories", label: "Аксессуары", icon: PackageSearch, href: "/catalog/accessories" },
]

export const storeShowcase = [
  {
    id: "store-tech",
    name: "TechStore MD",
    category: "Электроника",
    rating: 4.9,
    logo: "/placeholder-logo.png",
    href: "/store/techstore",
    featuredProducts: [
      { id: "1", imageUrl: "/iphone-15-pro-max.jpg" },
      { id: "2", imageUrl: "/macbook-air-m3.jpg" },
      { id: "3", imageUrl: "/sony-wh-1000xm5-headphones.jpg" },
    ],
  },
  {
    id: "store-audio",
    name: "Audio Pro",
    category: "Звук и музыка",
    rating: 4.7,
    logo: "/placeholder-logo.svg",
    href: "/store/audiopro",
    featuredProducts: [
      { id: "1", imageUrl: "/sony-wh-1000xm5-headphones.jpg" },
      { id: "2", imageUrl: "/placeholder.jpg" },
      { id: "3", imageUrl: "/placeholder.svg" },
    ],
  },
  {
    id: "store-fashion",
    name: "SportStyle",
    category: "Спорт и стиль",
    rating: 4.6,
    logo: "/placeholder-logo.png",
    href: "/store/sportstyle",
    featuredProducts: [
      { id: "1", imageUrl: "/nike-air-max-270.jpg" },
      { id: "2", imageUrl: "/adidas-ultraboost-22.jpg" },
      { id: "3", imageUrl: "/placeholder.jpg" },
    ],
  },
]

export const curatedCollections = [
  {
    id: "smart-home",
    title: "Умный дом",
    description: "Соберите систему умного дома с бесплатной установкой",
    imageUrl: "/placeholder.jpg",
    href: "/catalog/smart-home",
  },
  {
    id: "work-setup",
    title: "Рабочее место",
    description: "Подберите технику для эффективной работы из дома",
    imageUrl: "/placeholder.jpg",
    href: "/catalog/office",
  },
  {
    id: "travel",
    title: "Для путешествий",
    description: "Гаджеты и аксессуары для поездок",
    imageUrl: "/placeholder.jpg",
    href: "/catalog/travel",
  },
]

export function getHomeProducts(products: Product[]) {
  const recommended = products.slice(0, 10)
  const bestDeals = products.filter((product) => product.originalPrice && product.originalPrice > product.price)
  const newArrivals = [...products].reverse().slice(0, 8)

  return {
    recommended,
    bestDeals,
    newArrivals,
  }
}

export type HeroSlide = (typeof heroSlides)[number]
export type HeroSidePromo = (typeof heroSidePromos)[number]
export type QuickCategory = (typeof quickCategories)[number]
export type StoreHighlight = (typeof storeShowcase)[number]
export type CuratedCollection = (typeof curatedCollections)[number]
