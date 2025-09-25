import Link from "next/link"
import { Star } from "lucide-react"

import type { StoreHighlight } from "../model/mock"

interface StoresShowcaseProps {
  stores: StoreHighlight[]
}

export function StoresShowcase({ stores }: StoresShowcaseProps) {
  if (stores.length === 0) {
    return null
  }

  return (
    <section className="container mx-auto px-4">
      <div className="rounded-3xl bg-basic-white p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="text-xs font-semibold uppercase tracking-wide text-brand-fuchsia">Магазины</span>
            <h2 className="text-2xl font-bold text-brand-night">Покупайте у надёжных продавцов</h2>
          </div>

          <Link
            href="/stores"
            className="text-sm font-semibold text-brand-orange transition-colors hover:text-brand-orange/80"
          >
            Все магазины →
          </Link>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {stores.map((store) => (
            <Link
              key={store.id}
              href={store.href}
              className="group flex h-full flex-col gap-4 rounded-3xl border border-transparent bg-muted p-6 transition-all hover:-translate-y-1 hover:border-brand-lime hover:bg-basic-white hover:shadow-lg"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-basic-white">
                  <img src={store.logo} alt={store.name} className="h-10 w-10 object-contain" />
                </div>
                <div className="flex flex-col">
                  <span className="text-lg font-semibold text-brand-night">{store.name}</span>
                  <span className="text-sm text-brand-night/60">{store.category}</span>
                </div>
              </div>

              <div className="flex items-center gap-2 text-sm text-brand-night/80">
                <Star className="h-4 w-4 fill-additional-yellow text-additional-yellow" />
                <span className="font-medium">{store.rating}</span>
                <span>рейтинг магазина</span>
              </div>

              <div className="mt-auto flex items-center gap-3">
                {store.featuredProducts.map((product) => (
                  <span
                    key={product.id}
                    className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-2xl bg-basic-white"
                  >
                    <img src={product.imageUrl} alt="" className="h-full w-full object-cover" />
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
