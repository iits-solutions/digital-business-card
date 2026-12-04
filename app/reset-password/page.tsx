"use client";

import { useEffect, useState } from "react";

import Image from "next/image";
import Link from "next/link";
import SmoothScroll from "../components/SmoothScroll";
import { ArrowLeft, CheckCircle2 } from "lucide-react";


export default function ResetPasswordPage() {

  const [token, setToken] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const [message, setMessage] =
    useState("");

  // Get token from URL safely
  useEffect(() => {

    const params =
      new URLSearchParams(
        window.location.search
      );

    const tokenFromUrl =
      params.get("token");

    if (tokenFromUrl) {

      setToken(
        tokenFromUrl
      );

    }

  }, []);

  const handleSubmit = async (
    e: React.FormEvent
  ) => {

    e.preventDefault();

    try {

      setLoading(true);

      setMessage("");

      const response =
        await fetch(
          "/api/reset-password",
          {

            method: "POST",

            headers: {
              "Content-Type":
                "application/json",
            },

            body: JSON.stringify({

              token,
              password,

            }),

          }
        );

      const data =
        await response.json();

      if (data.success) {

        setMessage(
          "✅ Password updated successfully"
        );

      } else {

        setMessage(
          data.error ||
          "Something went wrong"
        );

      }

    } catch (error) {

      console.log(error);

      setMessage(
        "Something went wrong"
      );

    } finally {

      setLoading(false);

    }

  };


  const [showPassword, setShowPassword] = useState(false);

  const inputClass =
    "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100";

  return (
    <main className="min-h-screen bg-white text-slate-900 flex flex-col">

      <SmoothScroll />

      {/* Header */}
      <header className="border-b border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 h-20 flex items-center justify-between">

          <Link href="/" className="text-3xl font-extrabold tracking-tight">
            iLinq<span className="text-blue-600">.Team</span>
          </Link>

          <Link
            href="/"
            className="flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-blue-600 transition"
          >
            <ArrowLeft size={17} />
            Back to Home
          </Link>

        </div>
      </header>

      {/* Two-column layout */}
      <div className="w-full max-w-7xl mx-auto flex-1 grid lg:grid-cols-2 gap-8 lg:gap-14 px-5 sm:px-8 lg:px-10 py-8 lg:py-12 items-stretch">

        {/* Left: Product presentation */}
        <section className="hidden lg:flex flex-col justify-center rounded-[2rem] bg-gradient-to-br from-blue-50 via-slate-50 to-blue-100 border border-blue-100 p-10 xl:p-12">

          <span className="self-start rounded-full bg-white border border-blue-100 px-4 py-2 text-xs font-bold tracking-widest text-blue-600">
            ACCOUNT RECOVERY
          </span>

          <h2 className="mt-6 text-4xl xl:text-5xl font-extrabold tracking-tight leading-[1.12]">
            Stay connected.
            <br />
            <span className="text-blue-600">
              Stay in control.
            </span>
          </h2>

          <p className="mt-5 text-base text-slate-600 leading-relaxed">
            Recover access to your account and continue building your digital identity.
          </p>

          <div className="relative w-full aspect-[4/3] mt-6 overflow-hidden rounded-2xl border border-white bg-white shadow-lg">
            <Image
              src="/images/showcase/digital-business-card.png"
              alt="iLinq.Team digital business card concept"
              fill
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-contain"
            />
          </div>

          <div className="mt-7 space-y-4">
            {[
              "Recover access to your account",
              "Protect your digital identity",
              "Get back to your professional network",
            ].map((benefit) => (
              <div
                key={benefit}
                className="flex items-center gap-3 text-sm font-medium text-slate-700"
              >
                <CheckCircle2
                  size={20}
                  className="shrink-0 text-blue-600"
                />
                {benefit}
              </div>
            ))}
          </div>

        </section>


        {/* Right: Reset password */}
        <section className="flex items-center justify-center py-10 lg:py-4">
          <div className="w-full max-w-md">

            <div className="mb-8">
              <span className="text-xs font-bold tracking-widest text-blue-600">
                ACCOUNT RECOVERY
              </span>

              <h1 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight">
                Reset your password
              </h1>

              <p className="mt-3 text-sm text-slate-500 leading-relaxed">
                Create a new password for your iLinq.Team account.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">

              <div>
                <label htmlFor="password" className="block mb-2 text-sm font-semibold text-slate-700">
                  New password
                </label>

                <div className="relative">
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="Enter your new password"
                    autoComplete="new-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className={inputClass + " pr-20"}
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-semibold text-blue-600 hover:text-blue-700"
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading || !token}
                className="w-full rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-60 disabled:cursor-not-allowed px-6 py-4 text-sm font-semibold text-white shadow-lg shadow-blue-600/15 transition"
              >
                {loading ? "Updating..." : "Update Password"}
              </button>

              {!token && (
                <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
                  Please open the password reset link from your email.
                  {" "}
                  <Link href="/forgot-password" className="font-semibold underline">
                    Request a new link
                  </Link>
                </div>
              )}

              {message && (
                <div role="status" className="rounded-xl border border-blue-100 bg-blue-50 p-4 text-sm text-slate-700 leading-relaxed">
                  {message}
                </div>
              )}

            </form>

            <div className="mt-7 border-t border-slate-200 pt-6">
              <Link
                href="/login"
                className="flex items-center justify-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700 transition"
              >
                <ArrowLeft size={17} />
                Back to Sign In
              </Link>
            </div>

          </div>
        </section>

      </div>

      {/* Footer */}
      <footer className="border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">

          <p>
            © {new Date().getFullYear()} iLinq.Team — All rights reserved.
          </p>

          <div className="flex items-center gap-6">

            <Link href="/privacy-policy" className="hover:text-blue-600">
              Privacy Policy
            </Link>

            <Link href="/terms-of-service" className="hover:text-blue-600">
              Terms of Service
            </Link>

          </div>

        </div>
      </footer>

    </main>
  );
}
