"use client"

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/shared/ui/shadcn/select"
import type { ProductFilters } from "@/shared/types/filters"

interface SortDropdownProps {
  sortBy?: ProductFilters["sortBy"]
  onSortChange: (sortBy: ProductFilters["sortBy"]) => void
}

export function SortDropdown({ sortBy, onSortChange }: SortDropdownProps) {
  return (
    <Select value={sortBy} onValueChange={onSortChange}>
      <SelectTrigger className="w-48">
        <SelectValue placeholder="Сортировать по" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="popular">Популярности</SelectItem>
        <SelectItem value="newest">Новинки</SelectItem>
        <SelectItem value="price-asc">Цена: по возрастанию</SelectItem>
        <SelectItem value="price-desc">Цена: по убыванию</SelectItem>
        <SelectItem value="rating">Рейтингу</SelectItem>
      </SelectContent>
    </Select>
  )
}
