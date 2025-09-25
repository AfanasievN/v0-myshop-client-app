"use client"

import { PageLayout } from "@/widgets/layout/page-layout"
import { CategoriesSection } from "@/widgets/categories-section/ui/categories-section"
import { mockProducts, mockCategories } from "@/entities/product/mock/products"
import {
  heroSlides,
  heroSidePromos,
  quickCategories,
  storeShowcase,
  curatedCollections,
  getHomeProducts,
} from "@/widgets/home-page/model/mock"
import { HomeHero } from "@/widgets/home-page/ui/hero"
import { CategoryShortcuts } from "@/widgets/home-page/ui/category-shortcuts"
import { HomeProductSection } from "@/widgets/home-page/ui/home-product-section"
import { PromoHighlight, CuratedCollections } from "@/widgets/home-page/ui/promo-blocks"
import { GiftCardsSection } from "@/widgets/home-page/ui/gift-cards"
import { StoresShowcase } from "@/widgets/home-page/ui/stores-showcase"

export default function HomePage() {
  const { recommended, bestDeals, newArrivals } = getHomeProducts(mockProducts)

  const handleToggleWishlist = (productId: string) => {
    console.log("Toggle wishlist:", productId)
  }

  return (
    <PageLayout
      title="MyShop"
      disableContainer
      mainClassName="space-y-12 bg-gray-blocks pb-32 pt-8 lg:space-y-16"
    >
      <HomeHero slides={heroSlides} sidePromos={heroSidePromos} />

      <CategoryShortcuts categories={quickCategories} />

      <HomeProductSection
        title="Рекомендованное для вас"
        badge="Лучшие предложения"
        products={recommended}
        viewAllHref="/catalog"
        onToggleWishlist={handleToggleWishlist}
      />

      <PromoHighlight />

      <HomeProductSection
        title="Акции и скидки"
        badge="-20% и более"
        products={bestDeals}
        viewAllHref="/promotions"
        onToggleWishlist={handleToggleWishlist}
      />

      <StoresShowcase stores={storeShowcase} />

      <CuratedCollections collections={curatedCollections} />

      <HomeProductSection
        title="Новинки недели"
        badge="Новое"
        highlightColor="lime"
        products={newArrivals}
        viewAllHref="/catalog/new"
        onToggleWishlist={handleToggleWishlist}
      />

      <GiftCardsSection />

      <div className="container mx-auto px-4 pb-8">
        <CategoriesSection categories={mockCategories} />
      </div>
    </PageLayout>
  )
}
