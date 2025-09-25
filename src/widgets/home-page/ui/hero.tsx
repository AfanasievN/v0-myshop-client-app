"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { ChevronLeft, ChevronRight } from "lucide-react"

import { Button } from "@/shared/ui/shadcn/button"
import { Badge } from "@/shared/ui/shadcn/badge"
import { cn } from "@/shared/lib/utils"
import type { HeroSlide, HeroSidePromo } from "../model/mock"

interface HomeHeroProps {
  slides: HeroSlide[]
  sidePromos: HeroSidePromo[]
}

export function HomeHero({ slides, sidePromos }: HomeHeroProps) {
  const [activeSlide, setActiveSlide] = useState(0)

  useEffect(() => {
    if (slides.length <= 1) {
      return
    }

    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length)
    }, 5000)

    return () => clearInterval(timer)
  }, [slides.length])

  if (slides.length === 0) {
    return null
  }

  const handlePrev = () => {
    if (slides.length === 0) {
      return
    }

    setActiveSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }

  const handleNext = () => {
    if (slides.length === 0) {
      return
    }

    setActiveSlide((prev) => (prev + 1) % slides.length)
  }

  return (
    <section className="container mx-auto px-4">
      <div className="grid gap-4 lg:grid-cols-[2fr_1fr]">
        <div className="relative min-h-[420px] overflow-hidden rounded-3xl bg-gray-banner">
          {slides.map((slide, index) => (
            <article
              key={slide.id}
              className={cn(
                "absolute inset-0 z-10 flex flex-col justify-end bg-gradient-to-tr from-brand-night/80 via-brand-night/20 to-transparent p-8 text-basic-white transition-all duration-500",
                index === activeSlide ? "opacity-100" : "pointer-events-none opacity-0",
              )}
            >
              <img
                src={slide.imageUrl}
                alt={slide.title}
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="relative z-10 flex flex-col gap-4">
                {slide.badge ? (
                  <Badge className="w-fit rounded-full bg-brand-fuchsia px-4 py-1 text-xs font-semibold uppercase tracking-wide">
                    {slide.badge}
                  </Badge>
                ) : null}
                <h2 className="text-4xl font-bold leading-tight md:text-5xl">{slide.title}</h2>
                <p className="max-w-xl text-base md:text-lg">{slide.subtitle}</p>
                <Button
                  asChild
                  size="lg"
                  className="w-fit rounded-full bg-brand-orange px-8 text-button text-basic-white hover:bg-brand-orange/90"
                >
                  <Link href={slide.ctaHref}>{slide.ctaLabel}</Link>
                </Button>
              </div>
            </article>
          ))}

          <div className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-tr from-brand-night/70 via-brand-night/10 to-transparent" />

          <Button
            variant="ghost"
            size="icon"
            onClick={handlePrev}
            className="absolute left-4 top-1/2 z-20 h-12 w-12 -translate-y-1/2 rounded-full bg-basic-white/80 text-brand-night shadow-lg backdrop-blur hover:bg-basic-white"
          >
            <ChevronLeft className="h-6 w-6" />
            <span className="sr-only">Предыдущий слайд</span>
          </Button>

          <Button
            variant="ghost"
            size="icon"
            onClick={handleNext}
            className="absolute right-4 top-1/2 z-20 h-12 w-12 -translate-y-1/2 rounded-full bg-basic-white/80 text-brand-night shadow-lg backdrop-blur hover:bg-basic-white"
          >
            <ChevronRight className="h-6 w-6" />
            <span className="sr-only">Следующий слайд</span>
          </Button>

          <div className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 gap-2">
            {slides.map((slide, index) => (
              <button
                key={slide.id}
                onClick={() => setActiveSlide(index)}
                className={cn(
                  "h-2 rounded-full transition-all",
                  index === activeSlide ? "w-6 bg-basic-white" : "w-2 bg-basic-white/70",
                )}
                aria-label={`Перейти к слайду ${index + 1}`}
              />
            ))}
          </div>
        </div>

        <div className="grid gap-4">
          {sidePromos.map((promo) => (
            <Link
              key={promo.id}
              href={promo.href}
              className="group relative flex h-full min-h-[180px] items-center overflow-hidden rounded-3xl bg-basic-white p-6 shadow-sm transition-transform hover:-translate-y-1 hover:shadow-lg"
            >
              <img
                src={promo.imageUrl}
                alt=""
                className="absolute right-4 top-1/2 h-20 w-20 -translate-y-1/2 rounded-full bg-muted object-cover"
              />
              <div className="relative z-10 flex max-w-[60%] flex-col gap-2 text-brand-night">
                <span className="text-xs font-semibold uppercase tracking-wide text-brand-fuchsia/80">Новое</span>
                <h3 className="text-xl font-semibold leading-tight">{promo.title}</h3>
                <p className="text-sm text-brand-night/70">{promo.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
