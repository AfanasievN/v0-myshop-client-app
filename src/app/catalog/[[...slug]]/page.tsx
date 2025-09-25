import { CategoryPageContent } from "@/features/catalog/ui/category-page-content"
import ProductsPage from "@/pages/products/page"

interface CatalogCatchAllPageProps {
  params: { slug?: string | string[] }
}

export default function CatalogCatchAllPage({ params }: CatalogCatchAllPageProps) {
  const slugParam = params.slug
  const slugSegments = Array.isArray(slugParam)
    ? slugParam
    : slugParam
      ? [slugParam]
      : []

  if (slugSegments.length === 0) {
    return <ProductsPage />
  }

  return <CategoryPageContent slugSegments={slugSegments} />
}
