import Link from "next/link"

import type { QuickCategory } from "../model/mock"

interface CategoryShortcutsProps {
  categories: QuickCategory[]
}

export function CategoryShortcuts({ categories }: CategoryShortcutsProps) {
  if (categories.length === 0) {
    return null
  }

  return (
    <section className="container mx-auto px-4">
      <div className="rounded-3xl bg-basic-white p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="text-xs font-semibold uppercase tracking-wide text-brand-fuchsia">Категории</span>
            <h2 className="text-2xl font-bold text-brand-night">Покупайте по категориям</h2>
          </div>

          <Link
            href="/catalog"
            className="text-sm font-semibold text-brand-orange transition-colors hover:text-brand-orange/80"
          >
            Все категории →
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5 xl:grid-cols-10">
          {categories.map((category) => (
            <Link
              key={category.id}
              href={category.href}
              className="group flex flex-col items-center justify-center gap-3 rounded-2xl border border-transparent bg-muted p-4 text-center transition-all hover:-translate-y-1 hover:border-brand-lime hover:bg-basic-white hover:shadow-lg"
            >
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-basic-white text-brand-night shadow-sm transition-transform group-hover:scale-105">
                <category.icon className="h-6 w-6" />
              </span>
              <span className="text-sm font-semibold text-brand-night">{category.label}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
