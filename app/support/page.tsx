import Link from "next/link";
import Navbar from "@/app/components/Navbar";
import SmoothScroll from "@/app/components/SmoothScroll";
import {
  Mail,
  Clock,
  ArrowRight,
  ChevronDown,
  MessageCircle,
  KeyRound,
  UserRound,
  Nfc,
  Info,
  LifeBuoy,
} from "lucide-react";

const faqs = [
  {
    icon: KeyRound,
    question: "How do I reset my password?",
    answer: "Use the Forgot Password option on the login page to reset your password.",
    href: "/forgot-password",
    action: "Reset your password",
  },
  {
    icon: UserRound,
    question: "How do I update my profile?",
    answer: "Log in to your account and update your profile information.",
    href: "/login",
    action: "Log in to your account",
  },
  {
    icon: Nfc,
    question: "How do I use my NFC card?",
    answer: "Tap your NFC card on a compatible smartphone or scan the QR code to share your digital profile.",
  },
  {
    icon: Info,
    question: "Is iLinq.Team currently in Beta?",
    answer: "Yes. We are currently operating in Public Beta while continuously improving the platform.",
  },
];

export default function SupportPage() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      <SmoothScroll />
      <Navbar />

      {/* Hero */}
      <section className="bg-gradient-to-br from-white via-slate-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-20 lg:py-24 text-center">

          <div className="inline-flex items-center gap-2 rounded-full bg-blue-100 px-4 py-2 text-xs font-bold tracking-wide text-blue-700">
            <LifeBuoy size={16} />
            ILINQ SUPPORT CENTER
          </div>

          <h1 className="mt-7 text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
            How can we
            <span className="block text-blue-600">
              help you today?
            </span>
          </h1>

          <p className="mt-6 max-w-2xl mx-auto text-lg leading-8 text-slate-600">
            Find answers to common questions and get the support
            you need to make the most of iLinq.Team.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="#faq"
              className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-7 py-4 font-semibold text-white hover:bg-blue-700 transition"
            >
              Explore FAQs
              <ArrowRight size={18} />
            </Link>

            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-7 py-4 font-semibold hover:border-blue-400 hover:text-blue-600 transition"
            >
              Contact Support
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ and Support */}
      <section
        id="faq"
        className="scroll-mt-24 max-w-7xl mx-auto px-6 lg:px-10 py-20"
      >
        <div className="grid lg:grid-cols-[1.6fr_1fr] gap-10 lg:gap-16 items-start">

          <div className="min-w-0">
            <p className="text-xs font-bold tracking-widest text-blue-600">
              QUICK ANSWERS
            </p>

            <h2 className="mt-4 text-3xl sm:text-4xl font-bold tracking-tight">
              Frequently asked questions.
            </h2>

            <p className="mt-4 text-slate-600 leading-7">
              Everything you need to know to get started
              and stay connected.
            </p>

            <div className="mt-9 space-y-4">
              {faqs.map((faq) => (
                <details
                  key={faq.question}
                  className="group rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:border-blue-200 open:border-blue-200 open:bg-blue-50/30"
                >
                  <summary className="flex cursor-pointer list-none items-center gap-4 p-5 sm:p-6 [&::-webkit-details-marker]:hidden">

                    <span className="shrink-0 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                      <faq.icon size={22} />
                    </span>

                    <span className="flex-1 font-semibold text-slate-900">
                      {faq.question}
                    </span>

                    <ChevronDown
                      size={20}
                      className="shrink-0 text-slate-400 transition-transform duration-300 group-open:rotate-180 motion-reduce:transition-none"
                    />
                  </summary>

                  <div className="px-6 pb-6 sm:pl-[84px]">
                    <p className="text-slate-600 leading-7">
                      {faq.answer}
                    </p>

                    {faq.href && (
                      <Link
                        href={faq.href}
                        className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-800"
                      >
                        {faq.action}
                        <ArrowRight size={16} />
                      </Link>
                    )}
                  </div>
                </details>
              ))}
            </div>
          </div>

          {/* Direct Support */}
          <div className="space-y-5">
            <div className="rounded-3xl bg-slate-900 p-7 sm:p-9 text-white shadow-lg">

              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-blue-300">
                <MessageCircle size={28} />
              </div>

              <h2 className="mt-6 text-2xl font-bold">
                Still need help?
              </h2>

              <p className="mt-4 leading-7 text-slate-300">
                Our support team is here to assist you.
                Get in touch and tell us how we can help.
              </p>

              <Link
                href="/contact"
                className="mt-7 flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-4 font-semibold text-white hover:bg-blue-500 transition"
              >
                Contact Us
                <ArrowRight size={18} />
              </Link>
            </div>

            <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="shrink-0 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <Mail size={23} />
              </div>

              <div className="min-w-0">
                <h3 className="font-bold">Email Support</h3>
                <a
                  href="mailto:support@ilinq.team"
                  className="mt-1 block break-all text-sm text-blue-600 hover:underline"
                >
                  support@ilinq.team
                </a>
              </div>
            </div>

            <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="shrink-0 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <Clock size={23} />
              </div>

              <div>
                <h3 className="font-bold">Response Time</h3>
                <p className="mt-1 text-sm text-slate-600">
                  Typically within 24–48 hours
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-blue-600 px-6 py-16 text-center text-white">
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
          Stay connected with confidence.
        </h2>

        <p className="mt-4 text-blue-100">
          Your next professional connection is just a tap away.
        </p>

        <Link
          href="/"
          className="mt-7 inline-flex items-center gap-2 rounded-xl bg-white px-7 py-4 font-semibold text-blue-600 hover:bg-blue-50 transition"
        >
          Explore iLinq.Team
          <ArrowRight size={18} />
        </Link>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 text-slate-400">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-14">

          <div className="grid grid-cols-2 md:grid-cols-4 gap-10">

            <div className="col-span-2 md:col-span-1">
              <Link
                href="/"
                className="text-2xl font-extrabold text-white"
              >
                iLinq<span className="text-blue-400">.Team</span>
              </Link>

              <p className="mt-4 text-sm leading-7">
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
