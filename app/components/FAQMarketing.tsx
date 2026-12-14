import Link from "next/link";
import {
  Plus,
  ArrowRight,
  MessageCircle,
} from "lucide-react";

const faqs = [
  {
    question: "How do I create my iLinq digital business card?",
    answer:
      "Create an account, complete your professional profile and your digital business card is ready to share.",
  },
  {
    question: "Is iLinq.Team free to use?",
    answer:
      "Yes! You can get started with our free plan. Premium memberships offer additional features and customization options.",
  },
  {
    question: "Does the recipient need to install an app?",
    answer:
      "No. Your digital business card opens directly in a web browser without requiring a dedicated app.",
  },
  {
    question: "How can I share my digital business card?",
    answer:
      "Share your card using NFC technology, a QR code or your personal profile link through email, messages and social media.",
  },
  {
    question: "How does an NFC business card work?",
    answer:
      "Simply tap your programmed NFC business card against a compatible smartphone to open your linked digital profile.",
  },
  {
    question: "Can I update my information after creating my card?",
    answer:
      "Yes. Update your contact details, professional information and social links directly from your dashboard without reprinting your card.",
  },
  {
    question: "Can I create multiple professional profiles?",
    answer:
      "Yes. iLinq supports multiple professional identities, depending on your membership plan.",
  },
  {
    question: "Can I track interactions with my digital card?",
    answer:
      "iLinq provides networking analytics, including profile views and tracked sharing interactions. Available features may depend on your membership.",
  },
];

export default function FAQMarketing() {
  return (
    <section
      id="faq"
      className="bg-gradient-to-b from-slate-50 to-blue-50 py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">

        <div className="mx-auto max-w-3xl text-center">

          <p className="text-sm font-bold uppercase tracking-widest text-blue-600">
            Here to help
          </p>

          <h2 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight text-slate-900 lg:text-6xl">
            Curious about iLinq?
            <span className="block text-blue-600">
              We've got you covered.
            </span>
          </h2>

          <p className="mt-6 text-lg leading-relaxed text-slate-600">
            Everything you need to know before making
            your next connection.
          </p>

        </div>

        <div className="mx-auto mt-14 grid max-w-6xl items-start gap-5 md:grid-cols-2">

          {[faqs.slice(0, 4), faqs.slice(4)].map(
            (column, columnIndex) => (
              <div
                key={columnIndex}
                className="space-y-5"
              >

                {column.map((faq) => (
                  <details
                    key={faq.question}
                    className="group overflow-hidden rounded-2xl border border-slate-200 bg-white transition-colors hover:border-blue-300 open:border-blue-300 open:shadow-sm"
                  >

                    <summary className="flex min-h-[100px] cursor-pointer list-none items-center justify-between gap-5 p-6 outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-600 [&::-webkit-details-marker]:hidden">

                      <span className="text-base font-bold leading-relaxed text-slate-900">
                        {faq.question}
                      </span>

                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition-colors group-open:bg-blue-600 group-open:text-white">

                        <Plus
                          size={22}
                          aria-hidden="true"
                          className="transition-transform duration-300 motion-reduce:transition-none group-open:rotate-45"
                        />

                      </span>

                    </summary>

                    <div className="border-t border-blue-100 bg-blue-50/40 px-6 py-6">

                      <p className="text-sm leading-relaxed text-slate-600">
                        {faq.answer}
                      </p>

                    </div>

                  </details>
                ))}

              </div>
            )
          )}

        </div>

        <div className="mx-auto mt-14 max-w-6xl border-t border-blue-100 pt-10 text-center">

          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-blue-600">
            <MessageCircle size={27} />
          </div>

          <h3 className="mt-5 text-2xl font-bold text-slate-900">
            Still have questions?
          </h3>

          <p className="mt-3 text-slate-600">
            We're here to help you get connected.
          </p>

          <Link
            href="/contact"
            className="mt-6 inline-flex items-center gap-3 rounded-full bg-blue-600 px-8 py-4 font-semibold text-white transition hover:bg-blue-700"
          >
            Contact Our Team
            <ArrowRight size={19} />
          </Link>

        </div>

      </div>
    </section>
  );
}
