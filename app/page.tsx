import FAQMarketing from "./components/FAQMarketing";
import SharingMarketing from "./components/SharingMarketing";
import IdentityMarketing from "./components/IdentityMarketing";
import LifestyleMarketing from "./components/LifestyleMarketing";
import PremiumCardShowcase from "./components/PremiumCardShowcase";
import SmoothScroll from "./components/SmoothScroll";
import { QrCode, Nfc, Building2, Languages } from "lucide-react";
import Link from "next/link";
import Navbar from "./components/Navbar";

import ProductShowcase from "./components/ProductShowcase";

const features = [
  {
    icon: QrCode,
    title: "QR Sharing",
    description: "Instantly share your professional profile with a simple QR code scan.",
  },
  {
    icon: Nfc,
    title: "NFC Technology",
    description: "Share your digital business card with a simple tap.",
  },
  {
    icon: Building2,
    title: "Company Profiles",
    description: "Manage employee digital business cards professionally.",
  },
  {
    icon: Languages,
    title: "Multi-language",
    description: "Connect across languages with English, Arabic, Urdu and more.",
  },
];

const steps = [
  {
    title: "Create your profile",
    description: "Build your professional digital business card with all your details.",
  },
  {
    title: "Share instantly",
    description: "Share your profile using QR codes or NFC technology.",
  },
  {
    title: "Grow your network",
    description: "Connect with clients, professionals and businesses effortlessly.",
  },
];

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "",
    description: "Perfect for personal use.",
    features: [
      "Digital Profile",
      "QR Code Sharing",
      "Social Links",
      "Basic Customization",
      "Community Support",
    ],
    action: "Get Started",
    href: "/signup",
  },
  {
    name: "Professional",
    price: "$4.99",
    period: "/mo",
    description: "Designed for growing businesses.",
    features: [
      "Everything in Free",
      "NFC Card Support",
      "Analytics",
      "Custom Branding",
      "Priority Support",
    ],
    action: "View Plan",
    href: "/pricing",
  },
  {
    name: "Business",
    price: "$14.99",
    period: "/mo",
    description: "For business-oriented and VIP users.",
    features: [
      "Everything in Professional",
      "Team Management",
      "Multiple Profiles",
      "Advanced Analytics",
      "Premium Support",
    ],
    action: "View Plan",
    href: "/pricing",
  },
  {
    name: "Enterprise",
    price: "Custom Quote",
    period: "",
    description: "Custom business solutions.",
    features: [
      "Team Dashboard",
      "Employee Profiles",
      "Custom NFC Cards",
      "Dedicated Support",
      "Volume Discounts",
      "Custom Integrations",
    ],
    action: "Contact Sales",
    href: "/contact",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      
      <SmoothScroll />
      <Navbar />

      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-br from-white via-slate-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16 lg:py-24 grid lg:grid-cols-2 gap-12 items-center">

          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-blue-100 text-blue-700 px-4 py-2 text-xs font-semibold tracking-wide">
              <span className="w-2 h-2 rounded-full bg-blue-600" />
              THE FUTURE OF NETWORKING
            </div>

            <h1 className="mt-7 text-5xl sm:text-6xl xl:text-7xl font-extrabold tracking-tight leading-[1.08]">
              Make every
              <span className="block text-blue-600">
                connection
              </span>
              count.
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-600">
              Your professional identity, reimagined.
              Create a smart digital business card and
              connect instantly through NFC and QR technology.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/signup"
                className="rounded-full bg-blue-600 px-7 py-4 font-semibold text-white hover:bg-blue-700 transition"
              >
                Get Started Free →
              </Link>

              <Link
                href="/#features"
                className="rounded-full border border-slate-300 bg-white px-7 py-4 font-semibold text-slate-800 hover:border-blue-600 transition"
              >
                Explore Features
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap gap-x-5 gap-y-3 text-sm font-medium text-slate-600">
              <span>✓ Digital Business Cards</span>
              <span>✓ NFC Sharing</span>
              <span>✓ QR Technology</span>
            </div>
          </div>

          <div className="min-w-0">
            <ProductShowcase />
          </div>

        </div>
      </section>

      {/* FEATURES */}
      <LifestyleMarketing />

      <IdentityMarketing />

      <SharingMarketing />

      <PremiumCardShowcase />

      <section
        id="features"
        className="scroll-mt-24 max-w-7xl mx-auto px-6 lg:px-10 py-20 lg:py-24"
      >
        <div className="max-w-2xl mb-12">
          <p className="text-sm font-bold tracking-widest text-blue-600 uppercase">
            Built for modern professionals
          </p>

          <h2 className="mt-4 text-4xl lg:text-5xl font-bold tracking-tight">
            Everything you need to connect.
          </h2>

          <p className="mt-4 text-lg text-slate-600">
            Powerful tools to build and share your professional digital identity.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map((feature) => (
            <article
              key={feature.title}
              className="group rounded-3xl border border-slate-200 bg-white p-7 hover:border-blue-300 hover:shadow-lg transition"
            >
              <div className="w-14 h-14 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-lg">
                <feature.icon size={26} strokeWidth={1.8} aria-hidden="true" />
              </div>

              <h3 className="mt-6 text-xl font-bold">
                {feature.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                {feature.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="bg-slate-950 text-white py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <p className="text-center text-sm font-bold tracking-widest text-blue-400 uppercase">
            Simple by design
          </p>

          <h2 className="mt-4 text-center text-4xl lg:text-5xl font-bold tracking-tight">
            Three steps. Endless connections.
          </h2>

          <div className="mt-14 grid md:grid-cols-3 gap-6">
            {steps.map((step, index) => (
              <article
                key={step.title}
                className="rounded-3xl border border-slate-700 bg-slate-900 p-8"
              >
                <div className="text-5xl font-bold text-blue-400">
                  0{index + 1}
                </div>

                <h3 className="mt-6 text-2xl font-bold">
                  {step.title}
                </h3>

                <p className="mt-4 leading-relaxed text-slate-300">
                  {step.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SUBSCRIPTION PRICING */}
      <section
        id="pricing"
        className="scroll-mt-24 bg-slate-50 py-20 lg:py-24"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-sm font-bold tracking-widest text-blue-600 uppercase">
              Flexible pricing
            </p>

            <h2 className="mt-4 text-4xl lg:text-5xl font-bold tracking-tight">
              A plan for every ambition.
            </h2>

            <p className="mt-4 text-lg text-slate-600">
              Choose the plan that best fits your networking needs.
            </p>
          </div>

          <div className="mt-14 grid sm:grid-cols-2 xl:grid-cols-4 gap-5">
            {plans.map((plan) => {
              const popular = plan.name === "Professional";

              return (
                <article
                  key={plan.name}
                  className={`relative rounded-3xl p-7 flex flex-col border ${
                    popular
                      ? "bg-blue-600 text-white border-blue-600 shadow-xl"
                      : "bg-white text-slate-900 border-slate-200"
                  }`}
                >
                  <div className="h-7">
                    {popular && (
                      <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-semibold">
                        MOST POPULAR
                      </span>
                    )}
                  </div>

                  <h3 className="mt-4 text-xl font-bold">
                    {plan.name}
                  </h3>

                  <p className={`mt-3 text-sm min-h-12 ${
                    popular ? "text-blue-100" : "text-slate-600"
                  }`}>
                    {plan.description}
                  </p>

                  <div className="mt-5 min-h-14 flex items-baseline gap-1">
                    <span className={
                      plan.name === "Enterprise"
                        ? "text-2xl font-bold"
                        : "text-4xl font-extrabold tracking-tight"
                    }>
                      {plan.price}
                    </span>

                    <span className="text-sm">
                      {plan.period}
                    </span>
                  </div>

                  <div className={`my-6 border-t ${
                    popular ? "border-white/25" : "border-slate-200"
                  }`} />

                  <ul className="space-y-4 text-sm flex-1">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex gap-3">
                        <span className={
                          popular ? "text-white" : "text-blue-600"
                        }>
                          ✓
                        </span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    href={plan.href}
                    className={`mt-8 block rounded-full py-3 px-4 text-center font-semibold text-sm transition ${
                      popular
                        ? "bg-white text-blue-700 hover:bg-blue-50"
                        : "bg-slate-900 text-white hover:bg-blue-600"
                    }`}
                  >
                    {plan.action}
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* NFC CARDS */}
      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-20">
        <div className="rounded-[2rem] bg-blue-50 border border-blue-100 p-8 lg:p-12">

          <p className="text-sm font-bold tracking-widest text-blue-600 uppercase">
            Physical meets digital
          </p>

          <h2 className="mt-4 text-4xl font-bold tracking-tight">
            NFC Business Cards
          </h2>

          <div className="mt-10 grid md:grid-cols-3 gap-5">
            <div className="rounded-2xl bg-white p-6">
              <h3 className="font-semibold">Basic NFC Card</h3>
              <p className="mt-3 text-sm text-slate-600">Starting at</p>
              <p className="text-3xl font-bold">$9.99</p>
            </div>

            <div className="rounded-2xl bg-white p-6">
              <h3 className="font-semibold">Premium NFC Card</h3>
              <p className="mt-3 text-sm text-slate-600">Starting at</p>
              <p className="text-3xl font-bold">$19.99</p>
            </div>

            <div className="rounded-2xl bg-white p-6">
              <h3 className="font-semibold">Custom Business Cards</h3>
              <Link
                href="/contact"
                className="inline-block mt-5 font-bold text-blue-600 hover:underline"
              >
                Contact Us →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <FAQMarketing />

      {/* FINAL CTA */}
      <section className="px-6 py-16 bg-blue-600 text-white text-center">
        <h2 className="text-4xl lg:text-5xl font-bold tracking-tight">
          Your next connection starts here.
        </h2>

        <p className="mt-5 text-blue-100 text-lg">
          Create your professional digital identity with iLinq.Team.
        </p>

        <Link
          href="/signup"
          className="inline-block mt-8 rounded-full bg-white text-blue-700 px-8 py-4 font-bold hover:bg-blue-50 transition"
        >
          Get Started Free →
        </Link>
      </section>

      {/* FOOTER */}
      <footer className="bg-slate-950 text-white px-6 lg:px-10 py-16">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-10">

            <div className="col-span-2 lg:col-span-1">
              <Link href="/" className="text-3xl font-extrabold">
                iLinq<span className="text-blue-400">.Team</span>
              </Link>

              <p className="mt-5 text-sm leading-relaxed text-slate-400">
                Smart digital business cards powered by NFC and QR technology.
              </p>
            </div>

            <div>
              <h3 className="font-bold mb-5">Product</h3>
              <div className="flex flex-col gap-3 text-sm text-slate-400">
                <Link href="/#features">Features</Link>
                <Link href="/pricing">Pricing</Link>
                <Link href="/signup">Get Started</Link>
                <Link href="/login">Log in</Link>
              </div>
            </div>

            <div>
              <h3 className="font-bold mb-5">Company</h3>
              <div className="flex flex-col gap-3 text-sm text-slate-400">
                <Link href="/about">About</Link>
                <Link href="/contact">Contact</Link>
                <Link href="/support">Support</Link>
              </div>
            </div>

            <div>
              <h3 className="font-bold mb-5">Legal</h3>
              <div className="flex flex-col gap-3 text-sm text-slate-400">
                <Link href="/privacy-policy">Privacy Policy</Link>
                <Link href="/terms-of-service">Terms of Service</Link>
              </div>
            </div>

          </div>

          <div className="mt-14 pt-6 border-t border-slate-800 text-sm text-slate-400">
            © {new Date().getFullYear()} iLinq.Team
            (Imran IT Solutions) — All rights reserved.
          </div>
        </div>
      </footer>
    </main>
  );
}
