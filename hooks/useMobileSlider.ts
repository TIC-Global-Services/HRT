"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Manages horizontal snap-scroll slider state and dot pagination on mobile viewports.
 */
export function useMobileSlider(itemCount: number) {
  const sliderRef = useRef<HTMLDivElement>(null);
  const [activeSlide, setActiveSlide] = useState(0);

  const updateScrollState = useCallback(() => {
    const container = sliderRef.current;
    if (!container || itemCount <= 0) return;

    const { scrollLeft, clientWidth } = container;
    const cardEl = container.firstElementChild as HTMLElement | null;
    const cardWidth = cardEl ? cardEl.offsetWidth + 16 : clientWidth * 0.86;
    const currentSlide = Math.round(scrollLeft / cardWidth);
    setActiveSlide(Math.min(Math.max(currentSlide, 0), itemCount - 1));
  }, [itemCount]);

  useEffect(() => {
    const rafId = requestAnimationFrame(updateScrollState);
    window.addEventListener("resize", updateScrollState);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", updateScrollState);
    };
  }, [updateScrollState]);

  const scrollToSlide = useCallback((index: number) => {
    const container = sliderRef.current;
    if (!container) return;
    const slide = container.children[index] as HTMLElement | undefined;
    if (slide) {
      slide.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: "center",
      });
    }
  }, []);

  return { sliderRef, activeSlide, updateScrollState, scrollToSlide };
}
