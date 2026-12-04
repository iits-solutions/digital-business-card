import Link from "next/link";
import Navbar from "../components/Navbar";
import SmoothScroll from "../components/SmoothScroll";
import { ShieldCheck, ArrowRight, Mail } from "lucide-react";

const sections = [
  {
    id: "information-we-collect",
    title: "Information We Collect",
    content:
      "We collect information that you voluntarily provide when creating an account or using our services.",
  },
  {
    id: "how-we-use-information",
    title: "How We Use Information",
    content:
      "We use your information to provide, maintain, and improve the iLinq.Team platform.",
  },
  {
    id: "account-security",
    title: "Account Security",
    content:
      "We take reasonable measures to protect user data and account information.",
  },
  {
    id: "third-party-services",
    title: "Third-Party Services",
    content:
      "We may use trusted third-party services such as Supabase and Resend to provide platform functionality.",
  },
  {
    id: "cookies-and-analytics",
    title: "Cookies & Analytics",
    content:
      "We may use cookies and analytics tools to improve user experience and platform performance.",
  },
  {
    id: "contact-information",
    title: "Contact Information",
    content:
      "Questions regarding privacy may be directed to support@ilinq.team.",
  },
];

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      <SmoothScroll />
      <Navbar />

      {/* Hero */}
      <section className="bg-gradient-to-br from-white via-slate-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-20 lg:py-24 text-center">

          <div className="inline-flex items-center gap-2 rounded-full bg-blue-100 px-4 py-2 text-xs font-bold tracking-wide text-blue-600">
            <ShieldCheck size={16} />
            PRIVACY & SECURITY
          </div>

          <h1 className="mt-7 text-5xl sm:text-6xl font-extrabold tracking-tight">
            Privacy <span className="text-blue-600">Policy.</span>
          </h1>

          <p className="mt-6 text-lg text-slate-600 max-w-2xl mx-auto leading-8">
            Learn how iLinq.Team collects, uses and protects
            your information.
          </p>

          <p className="mt-5 text-sm font-medium text-slate-500">
            Last Updated: June 2026
          </p>

        </div>
      </section>

      {/* Policy Content */}
      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-16 lg:py-24">

        <div className="grid lg:grid-cols-[280px_minmax(0,1fr)] gap-10 items-start">

          {/* Table of Contents */}
          <aside className="lg:sticky lg:top-28">

            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6">

              <h2 className="text-lg font-bold mb-5">
                On this page
              </h2>

              <nav aria-label="Privacy policy contents" className="space-y-2">

                {sections.map((section, index) => (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-slate-600 hover:bg-blue-100 hover:text-blue-700 transition"
                  >
                    <span className="text-xs font-bold text-blue-600">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    {section.title}
                  </a>
                ))}

              </nav>

            </div>

            <div className="mt-6 rounded-3xl bg-slate-900 p-6 text-white">

              <Mail size={25} className="text-blue-300 mb-4" />

              <h3 className="font-bold text-lg">
                Privacy questions?
              </h3>

              <p className="mt-3 text-sm leading-6 text-slate-300">
                Contact our team for assistance with privacy-related inquiries.
              </p>

              <Link
                href="/contact"
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-blue-300 hover:text-white"
              >
                Contact Us <ArrowRight size={16} />
              </Link>

            </div>

          </aside>

          {/* Legal Sections */}
          <div className="min-w-0 rounded-3xl border border-slate-200 bg-white p-6 sm:p-10 shadow-sm">

            {sections.map((section, index) => (
              <section
                key={section.id}
                id={section.id}
                className={`scroll-mt-32 ${
                  index > 0
                    ? "mt-8 pt-8 border-t border-slate-200"
                    : ""
                }`}
              >

                <div className="flex items-start gap-4">

                  <span className="shrink-0 flex items-center justify-center w-11 h-11 rounded-xl bg-blue-50 text-blue-600 text-sm font-bold">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <div className="min-w-0">

                    <h2 className="text-xl sm:text-2xl font-bold tracking-tight">
                      {section.title}
                    </h2>

                    <p className="mt-4 text-slate-600 leading-8">
                      {section.content}
                    </p>

                  </div>

                </div>

              </section>
            ))}

          </div>

        </div>

      </section>

      {/* Contact Section */}
      <section className="bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-6 py-16 text-center">

          <h2 className="text-3xl font-bold tracking-tight">
            Have a question about your privacy?
          </h2>

          <p className="mt-4 text-blue-100">
            Our team is here to help.
          </p>

          <Link
            href="/contact"
            className="mt-7 inline-flex items-center gap-2 rounded-xl bg-white px-7 py-4 text-sm font-bold text-blue-600 hover:bg-blue-50 transition"
          >
            Contact Us <ArrowRight size={18} />
          </Link>

        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 text-slate-400">

        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-14">

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">

            <div>
              <Link href="/" className="text-2xl font-extrabold text-white">
                iLinq<span className="text-blue-400">.Team</span>
              </Link>

              <p className="mt-4 text-sm leading-6">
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
