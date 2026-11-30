"use client";

import React, { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { PromoBanner } from "@/lib/promo-banners";

/**
 * Homepage promotional banner section.
 * Banners are managed in WordPress → "Promo Banners" (see /wordpress plugin).
 * If none are published (or WordPress is unreachable) the default banner is shown.
 */

const AUTOPLAY_MS = 5000;

// Hosts allowed in next.config.ts → images.remotePatterns
const OPTIMIZABLE_HOSTS = ["dairycoolfarm.com"];

const FALLBACK_BANNER: PromoBanner = {
  id: 0,
  title: "Dairy Cool Farm Special Promotional Offer",
  image: { url: "/images/Dairy Cool banner.png", width: 1920, height: 600 },
  mobileImage: null,
  linkUrl: "#shop",
  openInNewTab: false,
};

function canOptimize(url: string) {
  if (url.startsWith("/")) return true;
  try {
    return OPTIMIZABLE_HOSTS.includes(new URL(url).hostname);
  } catch {
    return false;
  }
}

function BannerSlide({ banner, priority }: { banner: PromoBanner; priority: boolean }) {
  const { image, mobileImage } = banner;

  const images = (
    <div className="relative w-full overflow-hidden bg-slate-900">
      <Image
        src={image.url}
        alt={banner.title}
        width={image.width || 1920}
        height={image.height || 600}
        sizes="100vw"
        unoptimized={!canOptimize(image.url)}
        priority={priority}
        className={`w-full h-auto object-contain group-hover:scale-[1.01] transition-transform duration-700 ${
          mobileImage ? "hidden sm:block" : "block"
        }`}
      />
      {mobileImage && (
        <Image
          src={mobileImage.url}
          alt={banner.title}
          width={mobileImage.width || 800}
          height={mobileImage.height || 800}
          sizes="100vw"
          unoptimized={!canOptimize(mobileImage.url)}
          priority={priority}
          className="block sm:hidden w-full h-auto object-contain"
        />
      )}
    </div>
  );

  const shine = (
    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 pointer-events-none" />
  );

  const className = "block relative group bg-slate-900";

  if (!banner.linkUrl) {
    return <div className={className}>{images}</div>;
  }

  const isExternal = /^https?:\/\//i.test(banner.linkUrl);

  if (isExternal || banner.openInNewTab) {
    return (
      <a
        href={banner.linkUrl}
        className={`${className} cursor-pointer`}
        target={banner.openInNewTab ? "_blank" : undefined}
        rel={banner.openInNewTab ? "noopener noreferrer" : undefined}
      >
        {images}
        {shine}
      </a>
    );
  }

  return (
    <Link href={banner.linkUrl} className={`${className} cursor-pointer`}>
      {images}
      {shine}
    </Link>
  );
}

export default function AdsBanner() {
  const [banners, setBanners] = useState<PromoBanner[] | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/promo-banners")
      .then((r) => (r.ok ? r.json() : { banners: [] }))
      .then((data) => {
        if (cancelled) return;
        const list: PromoBanner[] = Array.isArray(data?.banners) ? data.banners : [];
        setBanners(list.length > 0 ? list : [FALLBACK_BANNER]);
      })
      .catch(() => {
        if (!cancelled) setBanners([FALLBACK_BANNER]);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section
      aria-label="Promotional offers"
      className="py-12 md:py-16 bg-gradient-to-b from-white via-sky-50/40 to-white"
    >
      <div className="w-full max-w-[1700px] mx-auto px-2 sm:px-4 md:px-6">
        <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl hover:shadow-sky-500/10 border border-sky-100/80 transition-all duration-500 bg-slate-900">
          {banners === null ? (
            // Loading placeholder keeps the layout stable
            <div className="w-full aspect-[16/5] bg-slate-100 animate-pulse" />
          ) : banners.length === 1 ? (
            <BannerSlide banner={banners[0]} priority />
          ) : (
            <BannerCarousel banners={banners} />
          )}
        </div>
      </div>
    </section>
  );
}

function BannerCarousel({ banners }: { banners: PromoBanner[] }) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });
  const [selected, setSelected] = useState(0);
  const [paused, setPaused] = useState(false);

  const onSelect = useCallback(() => {
    if (emblaApi) setSelected(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onSelect);
    };
  }, [emblaApi, onSelect]);

  // Autoplay (paused on hover / focus and for reduced-motion users)
  useEffect(() => {
    if (!emblaApi || paused) return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => emblaApi.scrollNext(), AUTOPLAY_MS);
    return () => window.clearInterval(id);
  }, [emblaApi, paused, selected]);

  return (
    <div
      className="relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div ref={emblaRef} className="overflow-hidden">
        <div className="flex items-center">
          {banners.map((banner, i) => (
            <div
              key={banner.id}
              className="min-w-0 shrink-0 grow-0 basis-full"
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${banners.length}`}
            >
              <BannerSlide banner={banner} priority={i === 0} />
            </div>
          ))}
        </div>
      </div>

      {/* Prev / Next */}
      <button
        type="button"
        aria-label="Previous banner"
        onClick={() => emblaApi?.scrollPrev()}
        className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 h-8 w-8 sm:h-11 sm:w-11 rounded-full bg-white/80 hover:bg-white text-slate-800 shadow-md flex items-center justify-center transition"
      >
        <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5" />
      </button>
      <button
        type="button"
        aria-label="Next banner"
        onClick={() => emblaApi?.scrollNext()}
        className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 h-8 w-8 sm:h-11 sm:w-11 rounded-full bg-white/80 hover:bg-white text-slate-800 shadow-md flex items-center justify-center transition"
      >
        <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-2 sm:bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5 sm:gap-2">
        {banners.map((b, i) => (
          <button
            key={b.id}
            type="button"
            aria-label={`Go to banner ${i + 1}`}
            aria-current={i === selected}
            onClick={() => emblaApi?.scrollTo(i)}
            className={`h-2 rounded-full transition-all ${
              i === selected ? "w-6 bg-white" : "w-2 bg-white/60 hover:bg-white/80"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
