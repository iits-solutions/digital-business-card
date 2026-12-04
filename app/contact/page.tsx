"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "../components/Navbar";
import SmoothScroll from "../components/SmoothScroll";
import {
  Mail,
  MapPin,
  Clock,
  Send,
  ArrowRight,
  CheckCircle,
  MessageSquare,
} from "lucide-react";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (loading) return;

    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          subject,
          message,
        }),
      });

      if (!response.ok) {
        throw new Error();
      }

      setSuccess("Message sent successfully!");
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
    } catch {
      setError("Failed to send message. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-4 text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100";

  return (
    <main className="min-h-screen bg-white text-slate-900">
      <SmoothScroll />
      <Navbar />

      {/* Hero */}
      <section className="bg-gradient-to-br from-white via-slate-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-20 lg:py-24 text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-blue-100 px-4 py-2 text-xs font-bold tracking-wider text-blue-700">
            <MessageSquare size={15} />
            LET'S CONNECT
          </span>

          <h1 className="mt-7 text-5xl sm:text-6xl font-extrabold tracking-tight leading-tight">
            Great connections
            <span className="block text-blue-600">
              start here.
            </span>
          </h1>

          <p className="mt-6 max-w-2xl mx-auto text-lg leading-8 text-slate-600">
            Have a question about iLinq.Team, our digital business
            cards or business solutions? We'd love to hear from you.
          </p>
        </div>
      </section>

      {/* Contact information and form */}
      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-16 lg:py-24">
        <div className="grid lg:grid-cols-[0.85fr_1.15fr] gap-10 lg:gap-16 items-start">

          {/* Contact information */}
          <div>
            <p className="text-xs font-bold tracking-widest text-blue-600">
              GET IN TOUCH
            </p>

            <h2 className="mt-4 text-3xl sm:text-4xl font-bold tracking-tight">
              We're here to help.
            </h2>

            <p className="mt-4 text-slate-600 leading-7">
              Whether you're an individual professional or a growing
              organization, our team is here to help you explore
              the right networking solution.
            </p>

            <div className="mt-8 space-y-4">

              <div className="flex items-start gap-4 rounded-2xl border border-slate-200 p-6">
                <div className="shrink-0 rounded-xl bg-blue-50 p-3 text-blue-600">
                  <Mail size={24} />
                </div>
                <div className="min-w-0">
                  <h3 className="font-bold text-lg">
                    Email Us
                  </h3>
                  <a
                    href="mailto:support@ilinq.team"
                    className="mt-1 block break-all text-blue-600 hover:underline"
                  >
                    support@ilinq.team
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-2xl border border-slate-200 p-6">
                <div className="shrink-0 rounded-xl bg-blue-50 p-3 text-blue-600">
                  <MapPin size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-lg">
                    Our Location
                  </h3>
                  <p className="mt-1 text-slate-600">
                    Sialkot, Punjab, Pakistan
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-2xl border border-slate-200 p-6">
                <div className="shrink-0 rounded-xl bg-blue-50 p-3 text-blue-600">
                  <Clock size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-lg">
                    Response Time
                  </h3>
                  <p className="mt-1 text-slate-600">
                    Usually within 24–48 hours
                  </p>
                </div>
              </div>

            </div>

            <div className="mt-8 rounded-3xl bg-slate-900 p-8 text-white">
              <h3 className="text-xl font-bold">
                Looking for business solutions?
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-300">
                Explore professional networking, team profiles,
                custom NFC cards and enterprise solutions.
              </p>

              <Link
                href="/pricing"
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-blue-300 hover:text-white"
              >
                Explore our plans
                <ArrowRight size={17} />
              </Link>
            </div>
          </div>

          {/* Contact form */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-10 shadow-xl shadow-slate-200/50">

            <div className="mb-8">
              <h2 className="text-3xl font-bold tracking-tight">
                Send us a message.
              </h2>

              <p className="mt-3 text-slate-600">
                Fill in the details below and we'll get back to you.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">

              <div className="grid sm:grid-cols-2 gap-5">

                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block text-sm font-semibold"
                  >
                    Full Name
                  </label>

                  <input
                    id="contact-name"
                    type="text"
                    autoComplete="name"
                    placeholder="Your full name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    className={inputClass}
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block text-sm font-semibold"
                  >
                    Email Address
                  </label>

                  <input
                    id="contact-email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className={inputClass}
                  />
                </div>

              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-2 block text-sm font-semibold"
                >
                  Subject
                </label>

                <input
                  id="contact-subject"
                  type="text"
                  placeholder="How can we help?"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  required
                  className={inputClass}
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-2 block text-sm font-semibold"
                >
                  Your Message
                </label>

                <textarea
                  id="contact-message"
                  placeholder="Tell us more about your inquiry..."
                  rows={7}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                  className={`${inputClass} resize-y`}
                />
              </div>

              {success && (
                <div
                  role="status"
                  className="flex items-center gap-3 rounded-xl border border-green-200 bg-green-50 p-4 text-green-700"
                >
                  <CheckCircle size={20} />
                  {success}
                </div>
              )}

              {error && (
                <div
                  role="alert"
                  className="rounded-xl border border-red-200 bg-red-50 p-4 text-red-700"
                >
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-3 rounded-xl bg-blue-600 px-8 py-4 font-semibold text-white transition hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? "Sending..." : "Send Message"}
                <Send size={19} />
              </button>

              <p className="text-center text-xs leading-6 text-slate-500">
                Learn how we handle your information in our{" "}
                <Link
                  href="/privacy-policy"
                  className="text-blue-600 hover:underline"
                >
                  Privacy Policy
                </Link>.
              </p>

            </form>
          </div>
        </div>
      </section>

      {/* Support section */}
      <section className="bg-blue-600 px-6 py-16 text-center text-white">
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
          Need a little extra help?
        </h2>

        <p className="mt-4 text-blue-100">
          Visit our support page for further assistance.
        </p>

        <Link
          href="/support"
          className="mt-7 inline-flex items-center gap-2 rounded-xl bg-white px-7 py-4 font-semibold text-blue-600 hover:bg-blue-50 transition"
        >
          Visit Support
          <ArrowRight size={19} />
        </Link>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 text-slate-400">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-14">

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">

            <div>
              <Link href="/" className="text-2xl font-bold text-white">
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
