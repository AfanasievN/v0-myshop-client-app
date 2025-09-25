"use client"

import { useParams } from "next/navigation"

import ProductsPage from "@/pages/products/page"
import CategoryPage from "@/pages/categories/[slug]/page"

export default function CatalogCatchAllPage() {
  const params = useParams()
  const slugParam = params?.slug
  const hasSlug = Array.isArray(slugParam) ? slugParam.length > 0 : Boolean(slugParam)

  return hasSlug ? <CategoryPage /> : <ProductsPage />
}
