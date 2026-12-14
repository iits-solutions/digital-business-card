"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle,
} from "lucide-react";

const benefits = [
  "Personalized professional profiles",
  "Your company branding",
  "Contact information and social links",
  "Multiple professional identities",
];

export default function IdentityMarketing() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const motion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (
          entry.isIntersecting &&
          !motion.matches
        ) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(video);

    const handleMotion = () => {
      if (motion.matches) video.pause();
    };

    motion.addEventListener("change", handleMotion);

    return () => {
      observer.disconnect();
      motion.removeEventListener("change", handleMotion);
      video.pause();
    };
  }, []);

  return (
    <section
      id="digital-identity"
      className="bg-gradient-to-br from-blue-50 via-white to-slate-100 py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">

        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-bold uppercase tracking-widest text-blue-600">
            Uniquely yours
          </p>

          <h2 className="mt-5 text-4xl font-extrabold tracking-tight text-slate-900 lg:text-6xl">
            Your identity. Your brand.
            <span className="block text-blue-600">
              Your way.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-600">
            No two professionals are the same.
            Your digital business card shouldn't be either.
            Create an identity that reflects who you are.
          </p>
        </div>

        <div className="relative mx-auto mt-12 max-w-4xl overflow-hidden rounded-[2rem] border border-blue-100 bg-white shadow-xl">

          <video
            ref={videoRef}
            src="/videos/ilinq-identity-demo.mp4"
            muted
            loop
            playsInline
            preload="metadata"
            aria-label="Illustrative animation of different digital business card designs"
            className="aspect-[4/3] w-full object-contain"
          />


        </div>

        <div className="mx-auto mt-10 grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit) => (
            <div
              key={benefit}
              className="flex items-center gap-3 rounded-2xl border border-blue-100 bg-white p-5"
            >
              <CheckCircle
                size={22}
                className="shrink-0 text-blue-600"
              />
              <span className="text-sm font-semibold text-slate-700">
                {benefit}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/signup"
            className="inline-flex items-center gap-3 rounded-full bg-blue-600 px-8 py-4 font-semibold text-white transition hover:bg-blue-700"
          >
            Create Your Digital Identity
            <ArrowRight size={19} />
          </Link>

          <p className="mt-4 text-xs text-slate-500">
            Customization options may vary by membership.
          </p>
        </div>

      </div>
    </section>
  );
}
