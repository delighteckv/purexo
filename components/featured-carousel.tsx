'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ArrowDownRight, ArrowLeft, ArrowRight, Pause, Play } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useLanguage } from '@/components/language-provider'
import type { GalleryItem } from '@/lib/gallery-content'

export function FeaturedCarousel({ slides }: { slides: GalleryItem[] }) {
  const { t } = useLanguage()
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(true)
  const activeSlide = slides[activeIndex]

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setIsPlaying(false)
  }, [])

  useEffect(() => {
    if (!isPlaying || slides.length < 2) return
    const interval = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % slides.length)
    }, 6500)
    return () => window.clearInterval(interval)
  }, [isPlaying, slides.length])

  function goTo(index: number) {
    setActiveIndex((index + slides.length) % slides.length)
  }

  if (!activeSlide) return null

  return (
    <section
      className="featured-hero relative isolate flex min-h-[640px] max-h-[900px] items-end overflow-hidden bg-foreground text-background md:min-h-[720px]"
      aria-label={t('Featured catering moments')}
      aria-roledescription="carousel"
    >
      <div className="absolute inset-0 -z-20" aria-hidden="true">
        {slides.map((slide, index) => <div key={slide.id} className={`absolute inset-0 transition-[opacity,transform] duration-1000 ease-in-out ${index === activeIndex ? 'scale-100 opacity-100' : 'scale-[1.025] opacity-0'}`}>
          <Image
            src={slide.image}
            alt=""
            fill
            priority={index === 0}
            sizes="100vw"
            className="object-cover"
          />
        </div>)}
      </div>
      <div className="featured-hero__scrim absolute inset-0 -z-10" />

      <div className="wrap relative flex w-full flex-col justify-between gap-16 pb-8 pt-20 md:pb-12 md:pt-28">
        <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[.2em] text-background/90">
          <span className="h-px w-10 bg-primary" />
          <span>{t('Pune · PCMC · Made to be shared')}</span>
        </div>

        <div key={`${activeSlide.id}-copy`} className="max-w-4xl animate-hero-copy">
          <p className="mb-5 text-sm font-semibold uppercase tracking-[.16em] text-accent">
            {t(activeSlide.category)} <span aria-hidden="true">/</span> {String(activeIndex + 1).padStart(2, '0')} — {String(slides.length).padStart(2, '0')}
          </p>
          <h1 className="max-w-4xl text-balance font-serif text-5xl leading-[.98] tracking-[-.045em] text-background sm:text-6xl md:text-7xl lg:text-8xl">
            {t(activeSlide.title)}
          </h1>
          <p className="mt-5 max-w-xl text-pretty text-base leading-relaxed text-background/85 md:text-lg">
            {t(activeSlide.description)}
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/get-a-quote" className="btn-primary min-h-12">
              {t('Plan your event')} <ArrowDownRight aria-hidden="true" size={17} />
            </Link>
            <Link href="/gallery" className="inline-flex min-h-12 items-center justify-center border border-background/70 px-5 text-sm font-semibold text-background transition-colors hover:bg-background hover:text-foreground">
              {t('Explore the gallery')}
            </Link>
          </div>
        </div>

        <div className="flex flex-wrap items-end justify-between gap-5 border-t border-background/35 pt-5">
          <div className="flex items-center gap-2" aria-label={t('Choose a featured slide')}>
            {slides.map((slide, index) => (
              <button
                key={slide.id}
                type="button"
                aria-label={`${t('Go to slide')} ${index + 1}: ${t(slide.title)}`}
                aria-current={activeIndex === index ? 'true' : undefined}
                onClick={() => goTo(index)}
                className={`h-1.5 transition-all duration-300 ${activeIndex === index ? 'w-12 bg-primary' : 'w-6 bg-background/55 hover:bg-background'}`}
              />
            ))}
          </div>

          <div className="flex items-center gap-2">
            <span className="mr-2 font-mono text-sm tracking-widest" aria-live="polite">
              {String(activeIndex + 1).padStart(2, '0')} <span className="text-background/50">/ {String(slides.length).padStart(2, '0')}</span>
            </span>
            <button type="button" onClick={() => setIsPlaying((playing) => !playing)} aria-label={isPlaying ? t('Pause carousel') : t('Play carousel')} className="flex size-11 items-center justify-center border border-background/50 text-background transition-colors hover:border-primary hover:bg-primary hover:text-foreground">
              {isPlaying ? <Pause aria-hidden="true" size={17} /> : <Play aria-hidden="true" size={17} />}
            </button>
            <button type="button" onClick={() => goTo(activeIndex - 1)} aria-label={t('Previous slide')} className="flex size-11 items-center justify-center border border-background/50 text-background transition-colors hover:border-primary hover:bg-primary hover:text-foreground">
              <ArrowLeft aria-hidden="true" size={17} />
            </button>
            <button type="button" onClick={() => goTo(activeIndex + 1)} aria-label={t('Next slide')} className="flex size-11 items-center justify-center border border-background/50 text-background transition-colors hover:border-primary hover:bg-primary hover:text-foreground">
              <ArrowRight aria-hidden="true" size={17} />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
