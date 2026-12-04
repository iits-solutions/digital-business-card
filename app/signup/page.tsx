"use client";

import { useState } from "react";

import { useRouter } from "next/navigation";

import Image from "next/image";
import SmoothScroll from "../components/SmoothScroll";
import Link from "next/link";
import { ArrowLeft, CheckCircle2 } from "lucide-react";

export default function SignupPage() {

  const router = useRouter();

  const [formData, setFormData] = useState({

    fullName: "",
    username: "",
    email: "",
    password: "",
    confirmPassword: "",

  });

  const [loading, setLoading] =
    useState(false);
  const [message, setMessage] =
  useState("");

const [messageType, setMessageType] =
  useState<"success" | "error" | "">("");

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

  const handleSignup = async (
    e: React.FormEvent
  ) => {

    e.preventDefault();

    if (
  formData.password !==
  formData.confirmPassword
) {

  setMessage(
  "Passwords do not match"
);

setMessageType("error");

return;

}

  if (formData.password.length < 8) {
  setMessage(
  "Password must be at least 8 characters long"
);

setMessageType("error");

return;
  }

    try {

      setLoading(true);

      const response =
        await fetch("/api/signup", {

          method: "POST",

          headers: {
            "Content-Type":
              "application/json",
          },

          body: JSON.stringify({

            ...formData,

            username:
              formData.username.toLowerCase(),

          }),

        });

      const data =
        await response.json();

      if (!response.ok) {

        setMessage(
  data.error || "Signup failed"
);

setMessageType("error");

        return;

      }

      setMessage(
  "Account created successfully. Redirecting to login..."
);

setMessageType("success");  

      setTimeout(() => {
  router.push("/login");
}, 4000);

return;

    } catch (error) {

      console.log(error);

      setMessage(
  "Something went wrong"
);

setMessageType("error");

    } finally {

      setLoading(false);

    }

  };


  const inputClass =
    "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100";

  return (
    <main className="min-h-screen bg-white text-slate-900">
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
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-8 lg:gap-14 px-5 sm:px-8 lg:px-10 py-8 lg:py-12 items-stretch">

        {/* Left: Product presentation */}
        <section className="hidden lg:flex flex-col justify-center rounded-[2rem] bg-gradient-to-br from-blue-50 via-slate-50 to-blue-100 border border-blue-100 p-10 xl:p-12">

          <span className="self-start rounded-full bg-white border border-blue-100 px-4 py-2 text-xs font-bold tracking-widest text-blue-600">
            YOUR DIGITAL IDENTITY
          </span>

          <h2 className="mt-6 text-4xl xl:text-5xl font-extrabold tracking-tight leading-[1.12]">
            Your next great
            <br />
            connection
            <br />
            <span className="text-blue-600">
              starts here.
            </span>
          </h2>

          <p className="mt-5 text-base text-slate-600 leading-relaxed">
            Create your digital business card and share your
            professional identity with the world.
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
              "Your own digital business card",
              "Instant NFC and QR sharing",
              "Connect anywhere, on any device",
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

        {/* Right: Registration form */}
        <section className="flex items-center justify-center py-2 lg:py-4">

          <div className="w-full max-w-md">

            <div className="mb-7">
              <span className="text-xs font-bold tracking-widest text-blue-600">
                GET STARTED
              </span>

              <h1 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight">
                Create your account
              </h1>

              <p className="mt-3 text-sm text-slate-500 leading-relaxed">
                Start building your digital identity today.
              </p>
            </div>

            <form onSubmit={handleSignup} className="space-y-4">

              {/* Full name */}
              <div>
                <label htmlFor="fullName" className="block mb-2 text-sm font-semibold text-slate-700">
                  Full name
                </label>

                <input
                  id="fullName"
                  type="text"
                  name="fullName"
                  placeholder="Enter your full name"
                  autoComplete="name"
                  value={formData.fullName}
                  onChange={handleChange}
                  required
                  className={inputClass}
                />
              </div>

              {/* Username */}
              <div>
                <label htmlFor="username" className="block mb-2 text-sm font-semibold text-slate-700">
                  Username
                </label>

                <input
                  id="username"
                  type="text"
                  name="username"
                  placeholder="Choose your username"
                  autoComplete="username"
                  autoCapitalize="none"
                  spellCheck={false}
                  value={formData.username}
                  onChange={handleChange}
                  required
                  className={inputClass}
                />
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" className="block mb-2 text-sm font-semibold text-slate-700">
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
                <label htmlFor="password" className="block mb-2 text-sm font-semibold text-slate-700">
                  Password
                </label>

                <div className="relative">
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="Create a password"
                    autoComplete="new-password"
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

                <p className="mt-2 text-xs text-slate-500">
                  Password must contain at least 8 characters.
                </p>
              </div>

              {/* Confirm password */}
              <div>
                <label htmlFor="confirmPassword" className="block mb-2 text-sm font-semibold text-slate-700">
                  Confirm password
                </label>

                <input
                  id="confirmPassword"
                  type={showPassword ? "text" : "password"}
                  name="confirmPassword"
                  placeholder="Confirm your password"
                  autoComplete="new-password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  required
                  className={inputClass}
                />
              </div>

              {/* Registration feedback */}
              {message && (
                <div
                  role={messageType === "error" ? "alert" : "status"}
                  className={
                    "rounded-xl border p-4 text-sm " +
                    (messageType === "success"
                      ? "bg-green-50 border-green-200 text-green-700"
                      : "bg-red-50 border-red-200 text-red-700")
                  }
                >
                  {message}
                </div>
              )}

              {/* Existing beta acknowledgment */}
              <div className="rounded-xl border border-blue-100 bg-blue-50 p-4">
                <label className="flex items-start gap-3 cursor-pointer">

                  <input
                    type="checkbox"
                    required
                    className="mt-1 h-4 w-4 shrink-0 accent-blue-600"
                  />

                  <div>
                    <p className="text-sm font-semibold text-slate-800">
                      Public Beta Acknowledgment
                    </p>

                    <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                      I acknowledge that iLinq.Team is currently operating
                      in a public beta environment and that features,
                      subscriptions, integrations and services may change
                      during development and testing.
                    </p>
                  </div>

                </label>
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-60 disabled:cursor-not-allowed px-6 py-4 text-sm font-semibold text-white shadow-lg shadow-blue-600/15 transition"
              >
                {loading ? "Creating Account..." : "Create Account"}
              </button>

              <p className="pt-3 text-center text-sm text-slate-500">
                Already have an account?{" "}
                <Link
                  href="/login"
                  className="font-semibold text-blue-600 hover:text-blue-700"
                >
                  Sign in
                </Link>
              </p>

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
