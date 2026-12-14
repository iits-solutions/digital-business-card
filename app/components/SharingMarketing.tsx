"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import {
  Nfc,
  QrCode,
  Share2,
  ArrowRight,
} from "lucide-react";

const methods = [
  {
    title: "Tap.",
    label: "NFC TECHNOLOGY",
    headline: "One tap. A new connection.",
    description:
      "Make introductions effortless with an NFC business card and a compatible smartphone.",
    video: "/videos/ilinq-tap.mp4",
    icon: Nfc,
    background: "bg-[#101d36]",
    foreground: "text-white",
    secondary: "text-slate-300",
    accent: "text-blue-300",
    iconBackground: "bg-white/10",
  },
  {
    title: "Scan.",
    label: "QR TECHNOLOGY",
    headline: "From camera to connection.",
    description:
      "Let people discover your professional identity with a simple QR code scan.",
    video: "/videos/ilinq-scan.mp4",
    icon: QrCode,
    background: "bg-[#e8f2ff]",
    foreground: "text-slate-900",
    secondary: "text-slate-600",
    accent: "text-blue-700",
    iconBackground: "bg-white/80",
  },
  {
    title: "Share.",
    label: "DIGITAL LINKS",
    headline: "Beyond the meeting room.",
    description:
      "Share your digital business card through messages, emails and online conversations.",
    video: "/videos/ilinq-share.mp4",
    icon: Share2,
    background: "bg-[#f1eaff]",
    foreground: "text-slate-900",
    secondary: "text-slate-600",
    accent: "text-violet-700",
    iconBackground: "bg-white/80",
  },
];

function MarketingVideo({
  src,
  label,
}: {
  src: string;
  label: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const motion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    let visible = false;

    const updatePlayback = () => {
      if (
        visible &&
        !motion.matches &&
        !document.hidden
      ) {
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible =
          entry.isIntersecting &&
          entry.intersectionRatio >= 0.25;

        updatePlayback();
      },
      { threshold: 0.25 }
    );

    observer.observe(video);

    motion.addEventListener("change", updatePlayback);

    document.addEventListener(
      "visibilitychange",
      updatePlayback
    );

    return () => {
      observer.disconnect();

      motion.removeEventListener(
        "change",
        updatePlayback
      );

      document.removeEventListener(
        "visibilitychange",
        updatePlayback
      );

      video.pause();
    };
  }, []);

  return (
    <video
      ref={videoRef}
      src={src}
      muted
      loop
      playsInline
      preload="metadata"
      aria-label={label}
      className="block w-full aspect-square object-contain"
    />
  );
}

export default function SharingMarketing() {
  return (
    <section
      id="sharing"
      className="bg-white py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">

        <div className="grid items-end gap-6 lg:grid-cols-[1.4fr_1fr]">

          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-blue-600">
              Networking without boundaries
            </p>

            <h2 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight text-slate-900 lg:text-6xl">
              Great connections
              <span className="block text-blue-600">
                shouldn't have limitations.
              </span>
            </h2>
          </div>

          <p className="max-w-lg text-lg leading-relaxed text-slate-600 lg:pb-2">
            Across the table or across the world,
            share your professional identity wherever
            opportunity takes you.
          </p>

        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">

          {methods.map((method) => (
            <article
              key={method.title}
              className={`group flex flex-col overflow-hidden rounded-[2rem] ${method.background} ${method.foreground} transition-shadow duration-300 hover:shadow-xl`}
            >

              <div className="flex items-center justify-between px-7 pt-7">

                <p className={`text-xs font-bold tracking-widest ${method.accent}`}>
                  {method.label}
                </p>

                <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${method.iconBackground} ${method.accent}`}>
                  <method.icon
                    size={23}
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                </div>

              </div>

              <div className="overflow-hidden px-3 pt-3">
                <MarketingVideo
                  src={method.video}
                  label={`${method.label} illustrative product demonstration`}
                />
              </div>

              <div className="flex flex-1 flex-col px-7 pb-8 pt-4">

                <h3 className="text-5xl font-extrabold tracking-tight">
                  {method.title}
                </h3>

                <p className="mt-4 text-lg font-bold">
                  {method.headline}
                </p>

                <p className={`mt-3 text-sm leading-relaxed ${method.secondary}`}>
                  {method.description}
                </p>

              </div>

            </article>
          ))}

        </div>

        <div className="mt-12 flex flex-col items-center gap-4 text-center">

          <p className="text-lg font-semibold text-slate-700">
            Three ways to share. One powerful digital identity.
          </p>

          <Link
            href="/signup"
            className="inline-flex items-center gap-3 rounded-full bg-blue-600 px-8 py-4 font-semibold text-white transition hover:bg-blue-700"
          >
            Start Connecting
            <ArrowRight size={19} />
          </Link>

        </div>

      </div>
    </section>
  );
}
