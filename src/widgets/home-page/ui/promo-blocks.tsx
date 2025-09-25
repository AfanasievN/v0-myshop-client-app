import Link from "next/link"

import { Button } from "@/shared/ui/shadcn/button"
import type { CuratedCollection } from "../model/mock"

export function PromoHighlight() {
  return (
    <section className="container mx-auto px-4">
      <div className="overflow-hidden rounded-3xl bg-gradient-to-r from-additional-plum via-brand-fuchsia to-brand-orange p-8 text-basic-white shadow-lg">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div className="space-y-4">
            <span className="inline-flex items-center rounded-full bg-basic-white/20 px-4 py-1 text-xs font-semibold uppercase tracking-wide">
              Выгодно сейчас
            </span>
            <h2 className="text-3xl font-bold leading-tight md:text-4xl">
              Скидки до 50% на технику для дома и офиса
            </h2>
            <p className="max-w-2xl text-sm text-basic-white/80 md:text-base">
              Подберите бытовую технику, телевизоры и аксессуары по специальным ценам. Бесплатная доставка от 799 MDL.
            </p>
          </div>

          <Button
            asChild
            size="lg"
            className="h-12 rounded-full bg-basic-white px-8 text-button font-semibold text-brand-night hover:bg-basic-white/90"
          >
            <Link href="/promotions">Перейти к акциям</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}

interface CuratedCollectionsProps {
  collections: CuratedCollection[]
}

export function CuratedCollections({ collections }: CuratedCollectionsProps) {
  if (collections.length === 0) {
    return null
  }

  return (
    <section className="container mx-auto px-4">
      <div className="rounded-3xl bg-basic-white p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="text-xs font-semibold uppercase tracking-wide text-brand-fuchsia">Подборки</span>
            <h2 className="text-2xl font-bold text-brand-night">Готовые подборки для вдохновения</h2>
          </div>

          <Link
            href="/promotions"
            className="text-sm font-semibold text-brand-orange transition-colors hover:text-brand-orange/80"
          >
            Все подборки →
          </Link>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {collections.map((collection) => (
            <Link
              key={collection.id}
              href={collection.href}
              className="group relative overflow-hidden rounded-3xl bg-muted p-6 transition-transform hover:-translate-y-1 hover:shadow-lg"
            >
              <img
                src={collection.imageUrl}
                alt=""
                className="absolute right-4 top-1/2 h-32 w-32 -translate-y-1/2 rounded-full object-cover opacity-70"
              />
              <div className="relative z-10 space-y-3 text-brand-night">
                <h3 className="text-xl font-semibold leading-tight">{collection.title}</h3>
                <p className="text-sm text-brand-night/70">{collection.description}</p>
                <span className="text-sm font-semibold text-brand-orange">Перейти →</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
