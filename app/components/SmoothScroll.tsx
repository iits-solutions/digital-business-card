"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

export default function SmoothScroll() {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    const initialize = () => {
      lenisRef.current?.destroy();
      lenisRef.current = null;

      if (motionPreference.matches) return;

      lenisRef.current = new Lenis({
        autoRaf: true,
        smoothWheel: true,
        syncTouch: false,
        lerp: 0.08,
        wheelMultiplier: 1,
        anchors: {
          offset: -90,
        },
      });
    };

    initialize();

    motionPreference.addEventListener("change", initialize);

    return () => {
      motionPreference.removeEventListener("change", initialize);
      lenisRef.current?.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    const navigation = performance.getEntriesByType(
      "navigation"
    )[0] as PerformanceNavigationTiming | undefined;

    if (navigation?.type === "back_forward") return;

    const frame = requestAnimationFrame(() => {
      if (window.location.hash) return;

      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, {
          immediate: true,
          force: true,
        });
      } else {
        window.scrollTo({
          top: 0,
          left: 0,
          behavior: "instant",
        });
      }
    });

    return () => cancelAnimationFrame(frame);
  }, [pathname]);

  return null;
}
