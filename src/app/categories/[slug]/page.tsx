import { CategoryPageContent } from "@/features/catalog/ui/category-page-content"

interface CategoryPageProps {
  params: { slug?: string | string[] }
}

export default function CategoryPage({ params }: CategoryPageProps) {
  const slugParam = params.slug
  const slugSegments = Array.isArray(slugParam)
    ? slugParam
    : slugParam
      ? [slugParam]
      : []

  return <CategoryPageContent slugSegments={slugSegments} />
}
