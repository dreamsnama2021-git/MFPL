"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { CaretLeftIcon, CaretRightIcon } from "@phosphor-icons/react";

const slides = [
  {
    desktopImage: "/Ak 3.jpg",
    mobileImage: "/MFPL_BANNER_MB1.jpg",
  },
  {
    desktopImage: "/MFPL_BANNER_DK2.jpg",
    mobileImage: "/MFPL_BANNER_MB2.jpg",
  },
];

// Extended track: [lastClone, ...slides, firstClone] for seamless infinite looping
const extendedSlides = [slides[slides.length - 1], ...slides, slides[0]];

export default function HeroSection() {
  const [trackIndex, setTrackIndex] = useState(1);
  const [isTransitioning, setIsTransitioning] = useState(true);
  const isAnimatingRef = useRef(false);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const snapWithoutTransition = useCallback((targetIndex: number) => {
    setIsTransitioning(false);
    setTrackIndex(targetIndex);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setIsTransitioning(true);
        isAnimatingRef.current = false;
      });
    });
  }, []);

  const goToNext = useCallback(() => {
    if (isAnimatingRef.current) return;
    isAnimatingRef.current = true;
    setIsTransitioning(true);
    setTrackIndex((prev) => Math.min(prev + 1, extendedSlides.length - 1));
  }, []);

  const goToPrev = useCallback(() => {
    if (isAnimatingRef.current) return;
    isAnimatingRef.current = true;
    setIsTransitioning(true);
    setTrackIndex((prev) => Math.max(prev - 1, 0));
  }, []);

  // Auto-slide every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      goToNext();
    }, 5000);

    return () => clearInterval(interval);
  }, [goToNext, trackIndex]);

  // Handle seamless loop snap after transition completes (and reduced-motion fallback)
  useEffect(() => {
    if (!isTransitioning) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const delay = prefersReducedMotion ? 0 : 720;
    const timer = setTimeout(() => {
      if (trackIndex === extendedSlides.length - 1) {
        snapWithoutTransition(1);
      } else if (trackIndex === 0) {
        snapWithoutTransition(slides.length);
      } else {
        isAnimatingRef.current = false;
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [trackIndex, isTransitioning, snapWithoutTransition]);

  const handleTransitionEnd = () => {
    if (trackIndex === extendedSlides.length - 1) {
      snapWithoutTransition(1);
    } else if (trackIndex === 0) {
      snapWithoutTransition(slides.length);
    } else {
      isAnimatingRef.current = false;
    }
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLElement>) => {
    const touch = e.touches[0];
    if (!touch) return;
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLElement>) => {
    if (!touchStartRef.current) return;
    const touch = e.changedTouches[0];
    if (!touch) return;

    const deltaX = touch.clientX - touchStartRef.current.x;
    const deltaY = touch.clientY - touchStartRef.current.y;
    touchStartRef.current = null;

    // Trigger slide only on intentional horizontal swipe
    if (Math.abs(deltaX) > 40 && Math.abs(deltaX) > Math.abs(deltaY)) {
      if (deltaX < 0) {
        goToNext();
      } else {
        goToPrev();
      }
    }
  };

  return (
    <section
      className="relative h-[55vh] lg:h-[75vh] overflow-hidden touch-pan-y"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* SLIDE TRACK */}
      <div
        onTransitionEnd={handleTransitionEnd}
        style={{ transform: `translateX(-${trackIndex * 100}%)` }}
        className={`flex h-full w-full will-change-transform ${
          isTransitioning
            ? "transition-transform duration-700 ease-in-out motion-reduce:transition-none"
            : ""
        }`}
      >
        {extendedSlides.map((slide, idx) => (
          <picture key={idx} className="relative h-full w-full shrink-0">
            <source media="(max-width: 500px)" srcSet={slide.mobileImage} />
            <img
              src={slide.desktopImage}
              alt="Medicosmo Formulations private label cosmetics manufacturing"
              draggable={false}
              className="w-full h-full object-fill lg:object-fill select-none"
            />
          </picture>
        ))}
      </div>

      {/* CTA CONTENT — pinned to bottom with consistent spacing */}
      <div className="absolute bottom-8 sm:bottom-10 md:bottom-20 lg:bottom-25 xl:bottom-10 left-0 right-0 z-20 md:-left-12 lg:left-10 xl:left-35 2xl:pl-12">
        <div className="ui-section">
          <div className="flex gap-4">
            <Link
              href="/contact-us"
              className="ui-btn ui-btn-primary rounded-3xl hover:bg-green-700"
            >
              Start Your Brand Today
            </Link>

            <Link
              href="/products"
              className="ui-btn ui-btn-outline rounded-3xl text-white"
            >
              Explore Products
            </Link>
          </div>
        </div>
      </div>

      {/* LEFT ARROW */}
      <button
        type="button"
        aria-label="Previous banner"
        onClick={goToPrev}
        className="absolute z-30 left-4 top-1/2 -translate-y-1/2
          hidden md:flex items-center justify-center
          w-10 h-10 rounded-full bg-white/90
          text-[var(--clr-primary)] shadow-lg
          hover:scale-110 transition cursor-pointer"
      >
        <CaretLeftIcon className="w-5 h-5" />
      </button>

      {/* RIGHT ARROW */}
      <button
        type="button"
        aria-label="Next banner"
        onClick={goToNext}
        className="absolute z-30 right-4 top-1/2 -translate-y-1/2
          hidden md:flex items-center justify-center
          w-10 h-10 rounded-full bg-white/90
          text-[var(--clr-primary)] shadow-lg
          hover:scale-110 transition cursor-pointer"
      >
        <CaretRightIcon className="w-5 h-5" />
      </button>
    </section>
  );
}
