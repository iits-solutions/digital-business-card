"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const slides = [
  {
    image: "/images/showcase/digital-business-card.png",
    title: "Your Digital Business Card",
    description: "Your professional identity, always with you.",
  },
  {
    image: "/images/showcase/nfc-sharing.png",
    title: "Tap. Connect. Share.",
    description: "Make instant connections with NFC technology.",
  },
  {
    image: "/images/showcase/qr-sharing.png",
    title: "Scan and Connect",
    description: "Share your professional profile using QR codes.",
  },
  {
    image: "/images/showcase/cross-platform.png",
    title: "Connected Everywhere",
    description: "Your digital identity across multiple devices.",
  },
  {
    image: "/images/showcase/professional-networking.png",
    title: "Build Meaningful Connections",
    description: "Turn every introduction into a new opportunity.",
  },
  {
    image: "/images/showcase/digital-identity.png",
    title: "The Future of Digital Identity",
    description: "Your professional identity, reimagined for a connected world.",
  },
  {
    image: "/images/showcase/professional-profile.png",
    title: "Make Your Identity Stand Out",
    description: "Showcase your professional presence with confidence.",
  },
];

export default function ProductShowcase() {
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(true);

  useEffect(() => {
    const preference = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    const update = () => setReducedMotion(preference.matches);

    update();
    preference.addEventListener("change", update);

    return () =>
      preference.removeEventListener("change", update);
  }, []);

  const rotating =
    !hovered && !focused && !reducedMotion;

  useEffect(() => {
    if (!rotating) return;

    const timer = window.setInterval(() => {
      setActive((current) =>
        (current + 1) % slides.length
      );
    }, 4000);

    return () => window.clearInterval(timer);
  }, [rotating, active]);

  const previous = () =>
    setActive((current) =>
      (current - 1 + slides.length) % slides.length
    );

  const next = () =>
    setActive((current) =>
      (current + 1) % slides.length
    );

  return (
    <div
      className="w-full"
      role="region"
      aria-label="iLinq product showcase"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setFocused(false);
        }
      }}
    >
      <div className="relative overflow-hidden rounded-3xl bg-white border border-slate-200 shadow-xl">

        <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">

          {slides.map((slide, index) => (
            <div
              key={slide.image}
              aria-hidden={active !== index}
              className={`absolute inset-0 transition-opacity duration-500 motion-reduce:transition-none ${
                active === index
                  ? "opacity-100"
                  : "opacity-0 pointer-events-none"
              }`}
            >
              <Image
                src={slide.image}
                alt={slide.title}
                fill
                loading={index === 0 ? "eager" : "lazy"}
                sizes="(max-width: 1023px) 100vw, 50vw"
                className="object-contain"
              />
            </div>
          ))}

          <button
            type="button"
            onClick={previous}
            aria-label="Previous slide"
            className="absolute z-10 left-3 top-1/2 -translate-y-1/2 flex items-center justify-center w-11 h-11 rounded-full bg-white/90 text-slate-900 shadow-lg hover:bg-blue-600 hover:text-white transition text-2xl"
          >
            ‹
          </button>

          <button
            type="button"
            onClick={next}
            aria-label="Next slide"
            className="absolute z-10 right-3 top-1/2 -translate-y-1/2 flex items-center justify-center w-11 h-11 rounded-full bg-white/90 text-slate-900 shadow-lg hover:bg-blue-600 hover:text-white transition text-2xl"
          >
            ›
          </button>

        </div>

        <div
          aria-live={rotating ? "off" : "polite"}
          className="px-5 py-5 text-center bg-white"
        >
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
            {slides[active].title}
          </h2>

          <p className="mt-2 text-sm text-slate-600">
            {slides[active].description}
          </p>
        </div>

      </div>

      <div className="flex justify-center items-center gap-1 pt-4">
        {slides.map((slide, index) => (
          <button
            key={slide.image}
            type="button"
            onClick={() => setActive(index)}
            aria-label={`Show slide ${index + 1}: ${slide.title}`}
            aria-current={active === index}
            className="flex h-10 w-10 items-center justify-center"
          >
            <span
              className={`block h-2.5 rounded-full transition-all duration-300 motion-reduce:transition-none ${
                active === index
                  ? "w-8 bg-blue-600"
                  : "w-2.5 bg-slate-300 hover:bg-blue-400"
              }`}
            />
          </button>
        ))}
      </div>

    </div>
  );
}
