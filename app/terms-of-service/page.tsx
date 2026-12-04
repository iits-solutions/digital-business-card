import Link from "next/link";
import Navbar from "../components/Navbar";
import SmoothScroll from "../components/SmoothScroll";
import { FileText, ArrowRight, Mail } from "lucide-react";

const sections = [
  {
    id: "acceptance-of-terms",
    title: "Acceptance of Terms",
    content:
      "By accessing or using iLinq.Team, you agree to be bound by these Terms of Service.",
  },
  {
    id: "user-accounts",
    title: "User Accounts",
    content:
      "Users are responsible for maintaining the security of their accounts and passwords.",
  },
  {
    id: "acceptable-use",
    title: "Acceptable Use",
    content:
      "Users must not misuse the platform, attempt unauthorized access, or engage in unlawful activities.",
  },
  {
    id: "intellectual-property",
    title: "Intellectual Property",
    content:
      "All content, branding, logos, and software associated with iLinq.Team remain the property of Imran IT Solutions (IITS).",
  },
  {
    id: "service-availability",
    title: "Service Availability",
    content:
      "We strive to provide uninterrupted service but do not guarantee continuous availability.",
  },
  {
    id: "changes-to-terms",
    title: "Changes to Terms",
    content:
      "We may update these Terms of Service periodically. Continued use of the platform constitutes acceptance of any updates.",
  },
];

export default function TermsOfServicePage() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      <SmoothScroll />
      <Navbar />

      {/* Hero */}
      <section className="bg-gradient-to-br from-white via-slate-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-20 lg:py-24 text-center">

          <div className="inline-flex items-center gap-2 rounded-full bg-blue-100 px-4 py-2 text-xs font-bold tracking-wide text-blue-600">
            <FileText size={16} />
            LEGAL & AGREEMENTS
          </div>

          <h1 className="mt-7 text-5xl sm:text-6xl font-extrabold tracking-tight">
            Terms of <span className="text-blue-600">Service.</span>
          </h1>

          <p className="mt-6 text-lg text-slate-600 max-w-2xl mx-auto leading-8">
            Understand the terms and conditions that govern
            your use of iLinq.Team.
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

              <nav aria-label="Terms of service contents" className="space-y-2">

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
                Questions about our terms?
              </h3>

              <p className="mt-3 text-sm leading-6 text-slate-300">
                Contact our team for assistance with questions about our Terms of Service.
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
            Have a question about our terms?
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
