"use client";
import { ReactNode, useRef, useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { usePathname } from "next/navigation";

interface LenisProviderProps {
  children: ReactNode;
}

const SmoothScroller = ({ children }: LenisProviderProps) => {
  const lenisRef = useRef<Lenis | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.12,
      wheelMultiplier: 1,
      syncTouch: false,
      autoRaf: true,
      // Let modals, dropdowns and other inner scroll areas scroll natively.
      allowNestedScroll: true,
    });
    lenisRef.current = lenis;

    return () => {
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    const targetBg = pathname === "/" ? "#ffffff" : "#F7F6F3";
    document.body.style.backgroundColor = targetBg;
    document.documentElement.style.backgroundColor = targetBg;

    // Reset to the top on every route change so pages (e.g. a blog article)
    // don't open mid-scroll.
    lenisRef.current?.scrollTo(0, { immediate: true, force: true });
  }, [pathname]);

  return <>{children}</>;
};

export default SmoothScroller;
