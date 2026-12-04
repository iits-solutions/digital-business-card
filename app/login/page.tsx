"use client";

import { useState } from "react";

import { signIn } from "next-auth/react";

import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import SmoothScroll from "../components/SmoothScroll";
import { ArrowLeft, CheckCircle2 } from "lucide-react";

export default function LoginPage() {

  const router = useRouter();

  const [formData, setFormData] = useState({
  email: "",
  password: "",
});

const [loading, setLoading] =
  useState(false);

const [showPassword, setShowPassword] =
  useState(false);

const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {

    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value,
    });

  };

  const handleLogin = async (
    e: React.FormEvent
  ) => {

    e.preventDefault();

    try {

      setLoading(true);

      const result =
        await signIn("credentials", {

          email:
            formData.email,

          password:
            formData.password,

          redirect: false,

        });

      if (result?.error) {

        alert("Invalid credentials");

        return;

      }

      router.push("/dashboard");

    } catch (error) {

      console.log(error);

      alert("Something went wrong");

    } finally {

      setLoading(false);

    }

  };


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
            YOUR DIGITAL IDENTITY
          </span>

          <h2 className="mt-6 text-4xl xl:text-5xl font-extrabold tracking-tight leading-[1.12]">
            Great connections
            <br />
            <span className="text-blue-600">
              start with you.
            </span>
          </h2>

          <p className="mt-5 text-base text-slate-600 leading-relaxed">
            Manage your digital identity, share your profile
            and grow your professional network.
          </p>

          <div className="relative w-full aspect-[4/3] mt-6 overflow-hidden rounded-2xl border border-white bg-white shadow-lg">
            <Image
              src="/images/showcase/cross-platform.png"
              alt="iLinq.Team cross-platform digital identity concept"
              fill
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-contain"
            />
          </div>

          <div className="mt-7 space-y-4">
            {[
              "Manage your digital profile",
              "Share instantly with NFC and QR",
              "Stay connected everywhere",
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

        {/* Right: Login form */}
        <section className="flex items-center justify-center py-10 lg:py-4">

          <div className="w-full max-w-md">

            <div className="mb-8">

              <span className="text-xs font-bold tracking-widest text-blue-600">
                WELCOME BACK
              </span>

              <h1 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight">
                Sign in to your account
              </h1>

              <p className="mt-3 text-sm text-slate-500 leading-relaxed">
                Your digital identity is waiting for you.
              </p>

            </div>

            <form onSubmit={handleLogin} className="space-y-5">

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="block mb-2 text-sm font-semibold text-slate-700"
                >
                  Email address
                </label>

                <input
                  id="email"
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  autoComplete="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className={inputClass}
                />
              </div>

              {/* Password */}
              <div>
                <label
                  htmlFor="password"
                  className="block mb-2 text-sm font-semibold text-slate-700"
                >
                  Password
                </label>

                <div className="relative">

                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    value={formData.password}
                    onChange={handleChange}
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

              {/* Forgot password */}
              <div className="flex justify-end">
                <Link
                  href="/forgot-password"
                  className="text-sm font-medium text-blue-600 hover:text-blue-700 transition"
                >
                  Forgot password?
                </Link>
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-60 disabled:cursor-not-allowed px-6 py-4 text-sm font-semibold text-white shadow-lg shadow-blue-600/15 transition"
              >
                {loading ? "Signing in..." : "Sign In"}
              </button>

              <div className="relative py-3">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-slate-200" />
                </div>

                <div className="relative flex justify-center">
                  <span className="bg-white px-4 text-xs text-slate-400">
                    New to iLinq.Team?
                  </span>
                </div>
              </div>

              <Link
                href="/signup"
                className="block w-full rounded-xl border border-slate-200 bg-white px-6 py-4 text-center text-sm font-semibold text-slate-700 hover:border-blue-500 hover:text-blue-600 hover:bg-blue-50 transition"
              >
                Create an Account
              </Link>

            </form>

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
