import Link from "next/link";
import {
  Check,
  ArrowRight,
  CreditCard,
  Nfc,
  Building2,
} from "lucide-react";

import Navbar from "../components/Navbar";
import SmoothScroll from "../components/SmoothScroll";

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "",
    description: "Everything you need to start networking.",
    features: [
      "Digital Profile",
      "QR Code Sharing",
      "Social Links",
      "Basic Customization",
      "Community Support",
    ],
    action: "Get Started",
    href: "/signup",
    featured: false,
  },
  {
    name: "Professional",
    price: "$4.99",
    period: "/ month",
    description: "For professionals building stronger connections.",
    features: [
      "Everything in Free",
      "NFC Card Support",
      "Analytics",
      "Custom Branding",
      "Priority Support",
    ],
    action: "Coming Soon",
    href: "",
    featured: true,
  },
  {
    name: "Business",
    price: "$14.99",
    period: "/ month",
    description: "Powerful networking for growing businesses.",
    features: [
      "Everything in Professional",
      "Team Management",
      "Multiple Profiles",
      "Advanced Analytics",
      "Premium Support",
    ],
    action: "Coming Soon",
    href: "",
    featured: false,
  },
  {
    name: "Enterprise",
    price: "Custom Quote",
    period: "",
    description: "Tailored solutions for your organization.",
    features: [
      "Team Dashboard",
      "Employee Profiles",
      "Custom NFC Cards",
      "Dedicated Support",
      "Custom Solutions",
    ],
    action: "Contact Sales",
    href: "/contact",
    featured: false,
  },
];

const cards = [
  {
    name: "Basic NFC Card",
    price: "$9.99",
    description: "A simple and professional way to share your digital identity.",
    icon: CreditCard,
    style: "bg-white text-slate-900 border border-slate-200",
  },
  {
    name: "Premium NFC Card",
    price: "$19.99",
    description: "Make a lasting impression with premium networking.",
    icon: Nfc,
    style: "bg-slate-900 text-white",
  },
  {
    name: "Custom Business Cards",
    price: "Custom Quote",
    description: "Personalized NFC cards for your company and team.",
    icon: Building2,
    style: "bg-blue-600 text-white",
  },
];

export default function PricingPage() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      <SmoothScroll />
      <Navbar />

      {/* Pricing Header */}
      <section className="bg-gradient-to-br from-white via-slate-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-20 text-center">
          <span className="inline-flex rounded-full bg-blue-100 px-4 py-2 text-xs font-bold tracking-wider text-blue-700">
            SIMPLE, TRANSPARENT PRICING
          </span>

          <h1 className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight">
            Choose the right
            <span className="block text-blue-600">
              plan for you.
            </span>
          </h1>

          <p className="mt-6 max-w-2xl mx-auto text-lg leading-relaxed text-slate-600">
            From individual professionals to growing businesses,
            find the right digital networking solution for your needs.
          </p>
        </div>
      </section>

      {/* Subscription Plans */}
      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-16 lg:py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 items-stretch">
          {plans.map((plan) => (
            <article
              key={plan.name}
              className={`relative flex flex-col rounded-3xl p-7 transition-shadow duration-300 ${
                plan.featured
                  ? "bg-blue-600 text-white shadow-xl shadow-blue-200"
                  : "bg-white text-slate-900 border border-slate-200 shadow-sm hover:shadow-lg"
              }`}
            >
              <div className="h-8">
                {plan.featured && (
                  <span className="inline-flex rounded-full bg-white/20 px-3 py-1 text-xs font-bold">
                    MOST POPULAR
                  </span>
                )}
              </div>

              <h2 className="mt-3 text-2xl font-bold">
                {plan.name}
              </h2>

              <p className={`mt-3 min-h-16 text-sm leading-relaxed ${
                plan.featured ? "text-blue-100" : "text-slate-500"
              }`}>
                {plan.description}
              </p>

              <div className="mt-5 min-h-16 flex flex-wrap items-baseline gap-1">
                <span className={`font-extrabold tracking-tight ${
                  plan.name === "Enterprise"
                    ? "text-3xl"
                    : "text-4xl"
                }`}>
                  {plan.price}
                </span>

                <span className={`text-sm ${
                  plan.featured ? "text-blue-100" : "text-slate-500"
                }`}>
                  {plan.period}
                </span>
              </div>

              <div className={`my-6 border-t ${
                plan.featured ? "border-white/25" : "border-slate-200"
              }`} />

              <ul className="space-y-4 flex-1">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm">
                    <Check
                      size={18}
                      className={`shrink-0 ${
                        plan.featured ? "text-white" : "text-blue-600"
                      }`}
                      aria-hidden="true"
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-9">
                {plan.href ? (
                  <Link
                    href={plan.href}
                    className="flex items-center justify-center gap-2 w-full rounded-xl bg-blue-600 hover:bg-blue-700 px-4 py-3.5 text-sm font-bold text-white transition-colors"
                  >
                    {plan.action}
                    <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                ) : (
                  <button
                    type="button"
                    disabled
                    className={`w-full rounded-xl px-4 py-3.5 text-sm font-bold cursor-not-allowed ${
                      plan.featured
                        ? "bg-white text-blue-700"
                        : "bg-slate-100 text-slate-500"
                    }`}
                  >
                    {plan.action}
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* NFC Card Pricing */}
      <section className="bg-slate-50 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-20">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-sm font-bold tracking-wider text-blue-600">
              SMART NETWORKING
            </span>

            <h2 className="mt-4 text-4xl font-extrabold tracking-tight">
              NFC Card Collection
            </h2>

            <p className="mt-4 text-slate-600">
              Connect with a simple tap. Choose the card that
              complements your professional identity.
            </p>
          </div>

          <div className="mt-12 grid md:grid-cols-3 gap-8">
            {cards.map((card) => (
              <article
                key={card.name}
                className="flex flex-col rounded-3xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-lg transition-shadow"
              >
                <div className={`aspect-[1.7] rounded-2xl p-6 flex flex-col justify-between shadow-md ${card.style}`}>
                  <div className="flex justify-between items-center">
                    <span className="text-xl font-bold tracking-tight">
                      iLinq.Team
                    </span>
                    <card.icon size={28} aria-hidden="true" />
                  </div>

                  <div className="flex items-end justify-between">
                    <span className="text-xs tracking-widest opacity-70">
                      SMART DIGITAL CARD
                    </span>
                    <Nfc size={24} aria-hidden="true" />
                  </div>
                </div>

                <h3 className="mt-7 text-xl font-bold">
                  {card.name}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-slate-500 flex-1">
                  {card.description}
                </p>

                <div className="mt-6">
                  {card.price !== "Custom Quote" && (
                    <p className="text-xs text-slate-500">
                      Starting at
                    </p>
                  )}

                  <p className="mt-1 text-3xl font-extrabold">
                    {card.price}
                  </p>
                </div>

                <Link
                  href="/contact"
                  className="mt-6 block rounded-xl border border-blue-200 px-4 py-3 text-center text-sm font-bold text-blue-600 hover:bg-blue-50 transition-colors"
                >
                  Contact Sales
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="bg-blue-600 text-white">
        <div className="max-w-5xl mx-auto px-6 py-16 text-center">
          <h2 className="text-3xl sm:text-4xl font-extrabold">
            Need help choosing a plan?
          </h2>

          <p className="mt-4 text-blue-100 text-lg">
            Our team is here to help you find the right solution.
          </p>

          <Link
            href="/contact"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-7 py-4 font-bold text-blue-600 hover:bg-blue-50 transition-colors"
          >
            Talk to Our Team
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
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
