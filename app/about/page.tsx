import Image from "next/image";
import Link from "next/link";
import {
  Nfc,
  QrCode,
  Building2,
  ArrowRight,
  Check,
} from "lucide-react";

import Navbar from "../components/Navbar";
import SmoothScroll from "../components/SmoothScroll";

const benefits = [
  {
    number: "01",
    title: "Instant Sharing",
    description:
      "Share your profile instantly with a simple tap or QR scan.",
  },
  {
    number: "02",
    title: "Always Up To Date",
    description:
      "Update your profile once and everyone always sees the latest information.",
  },
  {
    number: "03",
    title: "Analytics & Insights",
    description:
      "Track profile views, NFC taps, QR scans and lead activity.",
  },
  {
    number: "04",
    title: "Lead Generation",
    description:
      "Convert profile visitors into valuable business leads.",
  },
  {
    number: "05",
    title: "Professional Branding",
    description:
      "Present a consistent and professional digital identity.",
  },
  {
    number: "06",
    title: "Eco Friendly",
    description:
      "Reduce paper waste and support sustainable business practices.",
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      <SmoothScroll />
      <Navbar />

      {/* Hero */}
      <section className="bg-gradient-to-br from-white via-slate-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-20 lg:py-24 grid lg:grid-cols-2 gap-14 items-center">

          <div>
            <span className="inline-flex rounded-full bg-blue-100 px-4 py-2 text-xs font-bold tracking-wider text-blue-700">
              ABOUT ILINQ.TEAM
            </span>

            <h1 className="mt-6 text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1]">
              Connecting people.
              <span className="block text-blue-600">
                Creating possibilities.
              </span>
            </h1>

            <p className="mt-6 text-lg leading-relaxed text-slate-600">
              A next-generation digital networking platform
              powered by NFC and QR technology.
            </p>

            <Link
              href="/signup"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-blue-600 px-7 py-4 text-sm font-bold text-white hover:bg-blue-700 transition-colors"
            >
              Discover iLinq.Team
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>

          <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl">
            <Image
              src="/images/showcase/digital-business-card.png"
              alt="Illustration of the iLinq digital business card concept"
              width={1448}
              height={1086}
              sizes="(max-width: 1023px) 100vw, 50vw"
              className="w-full h-auto"
              priority
            />
          </div>

        </div>
      </section>

      {/* About the platform */}
      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">

          <div>
            <span className="text-sm font-bold tracking-wider text-blue-600">
              WHO WE ARE
            </span>

            <h2 className="mt-4 text-4xl font-extrabold tracking-tight">
              More than a business card.
            </h2>

            <p className="mt-6 text-lg leading-relaxed text-slate-600">
              iLinq.Team is a modern digital business card and
              professional networking platform that enables
              professionals, entrepreneurs, freelancers and
              businesses to instantly share their information
              using NFC and QR technology.
            </p>
          </div>

          <div className="rounded-3xl border border-blue-100 bg-blue-50 p-8 lg:p-10">
            <div className="space-y-5">
              {[
                "Modern digital business card platform",
                "Instant sharing with NFC",
                "Professional QR profiles",
                "Lead generation and analytics",
                "Environmentally friendly networking",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-4"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-blue-600 shadow-sm">
                    <Check size={19} aria-hidden="true" />
                  </span>

                  <span className="font-medium text-slate-700">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* Mission and Vision */}
      <section className="bg-slate-50 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-20">

          <div className="text-center">
            <span className="text-sm font-bold tracking-wider text-blue-600">
              OUR PURPOSE
            </span>

            <h2 className="mt-4 text-4xl font-extrabold tracking-tight">
              Building a more connected world.
            </h2>
          </div>

          <div className="mt-12 grid md:grid-cols-2 gap-8">

            <article className="rounded-3xl bg-blue-600 text-white p-9 lg:p-12 shadow-lg">
              <span className="text-sm font-bold tracking-widest text-blue-200">
                01 / MISSION
              </span>

              <h3 className="mt-5 text-3xl font-bold">
                Our Mission
              </h3>

              <p className="mt-5 text-lg leading-relaxed text-blue-100">
                To empower professionals and businesses with
                intelligent, environmentally friendly networking
                solutions that make connections faster, smarter,
                and more meaningful.
              </p>
            </article>

            <article className="rounded-3xl bg-slate-900 text-white p-9 lg:p-12 shadow-lg">
              <span className="text-sm font-bold tracking-widest text-blue-300">
                02 / VISION
              </span>

              <h3 className="mt-5 text-3xl font-bold">
                Our Vision
              </h3>

              <p className="mt-5 text-lg leading-relaxed text-slate-300">
                To become a globally trusted digital identity
                and networking platform that transforms how
                people exchange information, generate opportunities,
                and build professional relationships.
              </p>
            </article>

          </div>
        </div>
      </section>

      {/* NFC and QR */}
      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-20 lg:py-24">

        <div className="text-center max-w-3xl mx-auto">
          <div className="flex justify-center gap-4 mb-6">
            <div className="rounded-2xl bg-blue-50 p-4 text-blue-600">
              <Nfc size={32} aria-hidden="true" />
            </div>

            <div className="rounded-2xl bg-blue-50 p-4 text-blue-600">
              <QrCode size={32} aria-hidden="true" />
            </div>
          </div>

          <h2 className="text-4xl font-extrabold tracking-tight">
            Why NFC + QR business cards?
          </h2>

          <p className="mt-4 text-lg text-slate-600">
            Smarter tools for meaningful professional connections.
          </p>
        </div>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((benefit) => (
            <article
              key={benefit.number}
              className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm hover:shadow-lg hover:border-blue-200 transition-all"
            >
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 font-bold text-blue-600">
                {benefit.number}
              </span>

              <h3 className="mt-6 text-xl font-bold">
                {benefit.title}
              </h3>

              <p className="mt-3 text-slate-600 leading-relaxed">
                {benefit.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Parent Company */}
      <section className="bg-slate-50 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-20">

          <div className="grid lg:grid-cols-2 gap-12 items-center">

            <div className="rounded-3xl border border-slate-200 bg-white p-12 shadow-sm flex flex-col items-center text-center">

              <Image
                src="/iits-logo.png"
                alt="Imran IT Solutions"
                width={160}
                height={160}
                className="object-contain"
              />

              <h3 className="mt-6 text-2xl font-extrabold">
                Imran IT Solutions
              </h3>

              <p className="mt-2 text-slate-500">
                Established in 2019
              </p>

              <div className="mt-6 rounded-full bg-blue-50 px-5 py-2 text-sm font-medium text-blue-600">
                Sialkot, Punjab, Pakistan
              </div>
            </div>

            <div>
              <Building2
                size={36}
                className="text-blue-600"
                aria-hidden="true"
              />

              <h2 className="mt-5 text-4xl font-extrabold tracking-tight">
                The company behind iLinq.
              </h2>

              <p className="mt-6 text-lg text-slate-600 leading-relaxed">
                iLinq.Team is a product of Imran IT Solutions
                (IITS), a software development company based
                in Sialkot, Punjab, Pakistan.
              </p>

              <p className="mt-5 text-lg text-slate-600 leading-relaxed">
                Established in 2019, IITS specializes in ERP
                systems, POS solutions, custom software
                development, web applications and business
                automation platforms.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Founder and Leadership */}
      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-20">

        <div className="text-center">
          <span className="text-sm font-bold tracking-wider text-blue-600">
            OUR LEADERSHIP
          </span>

          <h2 className="mt-4 text-4xl font-extrabold tracking-tight">
            Founder &amp; Leadership
          </h2>
        </div>

        <div className="mt-12 rounded-[32px] bg-gradient-to-br from-slate-950 to-slate-800 px-8 py-14 lg:px-16 text-center text-white shadow-xl">

          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border border-white/20 bg-white/10 text-2xl font-bold">
            iL
          </div>

          <h3 className="mt-7 text-3xl font-bold">
            Imran Akram &amp; Haider Imran Akram
          </h3>

          <p className="mt-3 font-medium text-blue-300">
            Founder &amp; Managing Director
          </p>

          <p className="mt-7 max-w-3xl mx-auto text-lg leading-relaxed text-slate-300">
            The leadership behind Imran IT Solutions and
            iLinq.Team is committed to building innovative
            technologies that help businesses grow and connect
            more effectively, drawing on experience in software
            development, business automation, ERP systems,
            POS solutions and enterprise applications.
          </p>

          <div className="mt-10 border-t border-white/15 pt-8">
            <blockquote className="max-w-3xl mx-auto text-2xl lg:text-3xl font-medium italic leading-relaxed">
              &ldquo;Technology should simplify human
              connections, not complicate them.&rdquo;
            </blockquote>
          </div>

        </div>
      </section>

      {/* Development status */}
      <section className="max-w-7xl mx-auto px-6 lg:px-10 pb-16">
        <div className="rounded-2xl border border-blue-100 bg-blue-50 px-7 py-6">
          <h2 className="font-bold text-slate-900">
            Platform Development Status
          </h2>

          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            iLinq.Team is currently operating in a Public Beta
            phase. Features, subscription plans and integrations
            may be modified, interrupted or removed while
            development and testing continue.
          </p>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-blue-600 text-white">
        <div className="max-w-5xl mx-auto px-6 py-16 text-center">

          <h2 className="text-4xl font-extrabold tracking-tight">
            Your next connection starts here.
          </h2>

          <p className="mt-4 text-lg text-blue-100">
            Discover a smarter way to share your professional identity.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/signup"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-7 py-4 font-bold text-blue-600 hover:bg-blue-50 transition-colors"
            >
              Get Started Free
              <ArrowRight size={18} aria-hidden="true" />
            </Link>

            <Link
              href="/contact"
              className="rounded-xl border border-white/50 px-7 py-4 font-bold text-white hover:bg-white/10 transition-colors"
            >
              Contact Us
            </Link>
          </div>

        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 text-slate-300">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-14">

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">

            <div>
              <Link href="/" className="text-2xl font-extrabold text-white">
                iLinq<span className="text-blue-400">.Team</span>
              </Link>

              <p className="mt-4 text-sm leading-relaxed text-slate-400">
                Your professional identity. Connected everywhere.
              </p>
            </div>

            <div className="space-y-3 text-sm">
              <h3 className="font-bold text-white">Product</h3>
              <Link className="block hover:text-white" href="/#features">Features</Link>
              <Link className="block hover:text-white" href="/pricing">Pricing</Link>
              <Link className="block hover:text-white" href="/signup">Get Started</Link>
              <Link className="block hover:text-white" href="/login">Log in</Link>
            </div>

            <div className="space-y-3 text-sm">
              <h3 className="font-bold text-white">Company</h3>
              <Link className="block hover:text-white" href="/about">About Us</Link>
              <Link className="block hover:text-white" href="/contact">Contact Us</Link>
              <Link className="block hover:text-white" href="/support">Support</Link>
            </div>

            <div className="space-y-3 text-sm">
              <h3 className="font-bold text-white">Legal</h3>
              <Link className="block hover:text-white" href="/privacy-policy">Privacy Policy</Link>
              <Link className="block hover:text-white" href="/terms-of-service">Terms of Service</Link>
            </div>

          </div>

          <div className="mt-12 border-t border-slate-800 pt-7 text-sm text-slate-500">
            © {new Date().getFullYear()} iLinq.Team (Imran IT Solutions) — All rights reserved.
          </div>

        </div>
      </footer>
    </main>
  );
}
