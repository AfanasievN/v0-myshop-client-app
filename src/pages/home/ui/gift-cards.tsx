import Link from "next/link"

import { Button } from "@/shared/ui/shadcn/button"

export function GiftCardsSection() {
  return (
    <section className="container mx-auto px-4">
      <div className="grid gap-6 lg:grid-cols-[2fr_3fr]">
        <div className="rounded-3xl bg-additional-plum p-8 text-basic-white shadow-lg">
          <div className="space-y-4">
            <span className="inline-flex items-center rounded-full bg-basic-white/20 px-3 py-1 text-xs font-semibold uppercase tracking-wide">
              Подарки
            </span>
            <h2 className="text-3xl font-bold">Подарочные карты</h2>
            <p className="text-sm text-basic-white/80">
              Выберите номинал и отправьте близким мгновенно. Карта работает на все товары MyShop.
            </p>

            <div className="flex flex-wrap gap-3">
              {[1000, 2000, 5000].map((amount) => (
                <div
                  key={amount}
                  className="flex h-20 w-32 flex-col items-center justify-center rounded-2xl bg-basic-white/10 text-center"
                >
                  <span className="text-xs uppercase text-basic-white/60">Номинал</span>
                  <span className="text-xl font-bold">{amount} MDL</span>
                </div>
              ))}
            </div>

            <Button
              asChild
              size="lg"
              className="h-12 w-fit rounded-full bg-basic-white px-8 text-button font-semibold text-additional-plum hover:bg-basic-white/90"
            >
              <Link href="/gift-cards">Оформить карту</Link>
            </Button>
          </div>
        </div>

        <div className="rounded-3xl bg-basic-white p-8 shadow-sm">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="space-y-3">
              <span className="text-xs font-semibold uppercase tracking-wide text-brand-fuchsia">Мобильное приложение</span>
              <h2 className="text-2xl font-bold text-brand-night">Покупайте ещё быстрее в приложении MyShop</h2>
              <p className="max-w-xl text-sm text-brand-night/70">
                Получайте персональные подборки, отслеживайте заказы и оплачивайте покупки в один клик. QR-код ведёт на App Store и Google Play.
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <Button
                  asChild
                  variant="secondary"
                  className="rounded-full bg-brand-night px-6 text-button text-basic-white hover:bg-brand-night/90"
                >
                  <Link href="https://apps.apple.com" target="_blank">
                    App Store
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="secondary"
                  className="rounded-full bg-brand-night px-6 text-button text-basic-white hover:bg-brand-night/90"
                >
                  <Link href="https://play.google.com" target="_blank">
                    Google Play
                  </Link>
                </Button>
              </div>
            </div>

            <div className="flex items-center justify-center">
              <div className="flex h-40 w-40 items-center justify-center rounded-3xl border-2 border-dashed border-brand-orange">
                <span className="text-xs font-semibold uppercase text-brand-orange">QR-код</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
