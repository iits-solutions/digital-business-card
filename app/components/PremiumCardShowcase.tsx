"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import styles from "./PremiumCardShowcase.module.css";

const cards = [
  {
    name: "Rose Gold",
    image: "/images/premium-cards/rose-gold.jpeg",
    finish: "Warm. Refined. Distinctive.",
  },
  {
    name: "Champagne Gold",
    image: "/images/premium-cards/champagne-gold.jpeg",
    finish: "Timeless. Elegant. Premium.",
  },
  {
    name: "Matte Black",
    image: "/images/premium-cards/matte-black.jpeg",
    finish: "Bold. Minimal. Sophisticated.",
  },
];

export default function PremiumCardShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting);
      },
      { threshold: 0.15 }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Premium iLinq card collection"
      className={`${styles.showcase} ${
        visible ? styles.visible : ""
      } ${paused ? styles.paused : ""}`}
    >
      <div className="relative max-w-7xl mx-auto px-6 lg:px-10 py-16 lg:py-20">

        <div className="text-center">
          <span className={styles.eyebrow}>
            THE PREMIUM COLLECTION
          </span>

          <h2 className="mt-5 text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white">
            Make an impression.
          </h2>

          <p className="mt-5 text-lg text-slate-400">
            Your identity. Your style. Your iLinq.
          </p>
        </div>

        <div className={styles.stage}>
          {cards.map((card, index) => (
            <article
              key={card.name}
              className={`${styles.cardItem} ${
                styles[`card${index}`]
              }`}
            >
              <div className={styles.floating}>
                <div className={styles.cardSurface}>
                  <Image
                    src={card.image}
                    alt={`iLinq ${card.name} card`}
                    width={500}
                    height={350}
                    sizes="(max-width: 767px) 85vw, 30vw"
                    className={styles.cardImage}
                  />
                </div>
              </div>

              <div className={styles.cardLabel}>
                <h3 className="text-lg font-semibold text-white">
                  {card.name}
                </h3>

                <p className="mt-2 text-xs text-slate-400">
                  {card.finish}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="text-center">
          <p className="text-sm tracking-widest text-slate-400 uppercase">
            Designed to stand out.
          </p>

          <button
            type="button"
            onClick={() => setPaused((value) => !value)}
            className="mt-6 text-xs text-slate-400 hover:text-white transition-colors"
            aria-pressed={paused}
          >
            {paused ? "Resume animation" : "Pause animation"}
          </button>
        </div>

      </div>
    </section>
  );
}
