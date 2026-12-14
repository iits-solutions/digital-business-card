"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CreditCard,
  CalendarDays,
  Clock,
  Check,
  Ticket,
  ShieldCheck,
  Info,
  Building2,
  Briefcase,
} from "lucide-react";
import { useSession } from "next-auth/react";

export default function ManageSubscriptionPage() {
const { data: session } = useSession();
const [couponCode, setCouponCode] = useState("");
const [couponMessage, setCouponMessage] = useState("");
const [couponLoading, setCouponLoading] = useState(false);
const [couponResult, setCouponResult] = useState<any>(null);
const [activationLoading, setActivationLoading] = useState(false);
const [activationMessage, setActivationMessage] = useState("");

const [subscription, setSubscription] =
  useState<any>(null);

const [subscriptionLoading, setSubscriptionLoading] =
  useState(true);

  const plan =
    (session?.user as any)?.plan || "FREE";

    useEffect(() => {
  async function loadSubscription() {
    try {
      const response = await fetch(
        "/api/subscription"
      );

      const data = await response.json();

      if (response.ok) {
        setSubscription(data);
      }
    } catch (error) {
      console.error(
        "Unable to load subscription:",
        error
      );
    } finally {
      setSubscriptionLoading(false);
    }
  }

  loadSubscription();
}, []);

    async function applyCoupon() {
  if (!couponCode.trim()) {
    setCouponMessage("Please enter a coupon code.");
    setCouponResult(null);
    return;
  }

  setCouponLoading(true);
  setCouponMessage("");
  setCouponResult(null);
  setActivationMessage("");

  try {
    const response = await fetch("/api/validate-coupon", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        code: couponCode.trim(),
      }),
    });

    const data = await response.json();

    if (!response.ok || !data.valid) {
      setCouponMessage(
        data.message || "Invalid coupon code."
      );
      return;
    }

    setCouponResult(data);

    setCouponMessage(
      data.isFreeSubscription
        ? "Coupon applied successfully. Your subscription is free."
        : "Coupon applied successfully."
    );
  } catch (error) {
    console.error(error);

    setCouponMessage(
      "Unable to validate coupon. Please try again."
    );
  } finally {
    setCouponLoading(false);
  }
}

async function activateCoupon() {
  if (!couponResult?.isFreeSubscription) {
    setActivationMessage(
      "Please apply a valid free coupon first."
    );
    return;
  }

  setActivationLoading(true);
  setActivationMessage("");

  try {
    const response = await fetch(
      "/api/free-checkout",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          couponCode: couponCode.trim(),
        }),
      }
    );

    const data = await response.json();

    if (!response.ok || !data.success) {
      setActivationMessage(
        data.error ||
          "Subscription activation failed."
      );
      return;
    }

    setActivationMessage(
      "Subscription activated successfully!"
    );

    setCouponMessage(
      "Your subscription is now active."
    );

    setCouponResult(null);
    setCouponCode("");

    window.location.reload();

  } catch (error) {
    console.error(error);

    setActivationMessage(
      "Unable to activate subscription. Please try again."
    );
  } finally {
    setActivationLoading(false);
  }
}

  const currentPlan = subscription?.plan || plan;

  const planName =
    currentPlan === "STARTER" ? "Professional" :
    currentPlan === "PRO" || currentPlan === "BUSINESS" ? "Business" :
    currentPlan === "PREMIUM" || currentPlan === "ENTERPRISE" ? "Enterprise" :
    currentPlan === "FREE" ? "Free" : currentPlan;

  const durationLabels: Record<string, string> = {
    LIFETIME: "Lifetime",
    "1_MONTH": "1 Month",
    "3_MONTHS": "3 Months",
    "6_MONTHS": "6 Months",
    "12_MONTHS": "12 Months",
  };

  const duration =
    durationLabels[subscription?.subscriptionDuration] ||
    "Subscription";

  const formatDate = (value?: string) =>
    value ? new Date(value).toLocaleDateString("en-GB") : "Not available";

  const plans = [
    {
      name: "Professional",
      price: "$4.99",
      description: "For professionals building stronger connections.",
      icon: CreditCard,
      features: [
        "NFC Support",
        "Analytics",
        "Custom Branding",
        "Priority Support",
      ],
    },
    {
      name: "Business",
      price: "$14.99",
      description: "Powerful networking for growing businesses.",
      icon: Briefcase,
      features: [
        "Team Management",
        "Multiple Profiles",
        "Advanced Analytics",
        "Premium Support",
      ],
    },
    {
      name: "Enterprise",
      price: "Custom Quote",
      description: "Tailored solutions for your organization.",
      icon: Building2,
      features: [
        "Team Dashboard",
        "Custom NFC Cards",
        "Dedicated Support",
        "Custom Integrations",
      ],
    },
  ];

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-5 md:px-10">
          <Link
            href="/dashboard"
            className="text-xl font-extrabold tracking-tight"
          >
            iLinq<span className="text-blue-600">.Team</span>
          </Link>

          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            <ArrowLeft size={16} />
            Back to Dashboard
          </Link>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-5 py-8 md:px-10 md:py-10">

        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight">
            Manage Subscription
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Manage your membership, redeem coupons and explore subscription options.
          </p>
        </div>

        {/* Current Subscription */}

        <section className="relative mb-8 overflow-hidden rounded-3xl bg-gradient-to-br from-blue-600 to-blue-800 p-6 text-white shadow-sm md:p-8">

          <div className="pointer-events-none absolute -right-20 -top-32 h-96 w-96 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -bottom-40 right-16 h-96 w-96 rounded-full border border-white/10" />

          <div className="relative">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/15">
                <CreditCard size={28} />
              </div>

              <div>
                <p className="text-sm text-blue-100">
                  Your Current Subscription
                </p>

                <h2 className="mt-1 text-3xl font-bold">
                  {subscriptionLoading
                    ? "Loading..."
                    : `${planName} Plan`}
                </h2>
              </div>

              {!subscriptionLoading && subscription?.status && (
                <span className="ml-auto inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-2 text-xs font-semibold">
                  <span className={`h-2 w-2 rounded-full ${
                    subscription.status === "ACTIVE"
                      ? "bg-emerald-300"
                      : "bg-amber-300"
                  }`} />
                  {subscription.status}
                </span>
              )}
            </div>

            {!subscriptionLoading && subscription && (
              <div className="mt-8 grid gap-3 sm:grid-cols-3">

                <div className="rounded-2xl border border-white/15 bg-white/10 p-5">
                  <CalendarDays size={20} className="mb-3 text-blue-100" />
                  <p className="text-xs text-blue-100">
                    Subscription Started
                  </p>
                  <p className="mt-2 text-lg font-semibold">
                    {formatDate(subscription.subscriptionStartedAt)}
                  </p>
                </div>

                <div className="rounded-2xl border border-white/15 bg-white/10 p-5">
                  <CalendarDays size={20} className="mb-3 text-blue-100" />
                  <p className="text-xs text-blue-100">
                    Expiry Date
                  </p>
                  <p className="mt-2 text-lg font-semibold">
                    {subscription.lifetimeAccess
                      ? "Never — Lifetime"
                      : formatDate(subscription.expiresAt)}
                  </p>
                </div>

                <div className="rounded-2xl border border-white/15 bg-white/10 p-5">
                  <Clock size={20} className="mb-3 text-blue-100" />
                  <p className="text-xs text-blue-100">
                    Subscription Duration
                  </p>
                  <p className="mt-2 text-lg font-semibold">
                    {duration}
                  </p>
                </div>

              </div>
            )}

            {!subscriptionLoading && !subscription && (
              <p className="mt-5 text-sm text-blue-100">
                Subscription details are currently unavailable.
              </p>
            )}
          </div>
        </section>

        {/* Coupon */}

        <section className="mb-10 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">

          <div className="mb-6 flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <Ticket size={24} />
            </div>

            <div>
              <h2 className="text-xl font-bold">
                Have a Coupon?
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Redeem your coupon to unlock a subscription offer.
              </p>
            </div>
          </div>

          <label
            htmlFor="coupon-code"
            className="mb-2 block text-sm font-semibold text-slate-700"
          >
            Coupon Code
          </label>

          <div className="flex flex-col gap-3 sm:flex-row">

            <input
              id="coupon-code"
              type="text"
              placeholder="Enter your coupon code"
              value={couponCode}
              autoComplete="off"
              disabled={couponLoading || activationLoading}
              onChange={(e) => {
                setCouponCode(e.target.value.toUpperCase());
                setCouponResult(null);
                setCouponMessage("");
                setActivationMessage("");
              }}
              className="min-w-0 flex-1 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />

            <button
              onClick={applyCoupon}
              disabled={couponLoading || activationLoading}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {couponLoading ? "Checking..." : "Apply Coupon"}
              <ArrowRight size={16} />
            </button>
          </div>

          {couponMessage && (
            <div
              role="status"
              className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700"
            >
              {couponMessage}
            </div>
          )}

          {couponResult && (
            <div className="mt-5 rounded-2xl border border-emerald-200 bg-emerald-50 p-5">

              <h3 className="flex items-center gap-2 text-lg font-bold text-emerald-800">
                <ShieldCheck size={22} />
                Coupon Applied Successfully
              </h3>

              <div className="mt-5 grid gap-3 sm:grid-cols-3">

                <div className="rounded-xl bg-white p-4">
                  <p className="text-xs text-slate-500">
                    Original Price
                  </p>
                  <p className="mt-2 text-xl font-bold">
                    ${Number(couponResult.originalPrice).toFixed(2)}
                  </p>
                </div>

                <div className="rounded-xl bg-white p-4">
                  <p className="text-xs text-slate-500">
                    Discount
                  </p>
                  <p className="mt-2 text-xl font-bold text-emerald-700">
                    ${Number(couponResult.discount).toFixed(2)}
                  </p>
                </div>

                <div className="rounded-xl bg-white p-4">
                  <p className="text-xs text-slate-500">
                    Final Price
                  </p>
                  <p className="mt-2 text-xl font-bold text-emerald-700">
                    {Number(couponResult.finalPrice) === 0
                      ? "FREE"
                      : `$${Number(couponResult.finalPrice).toFixed(2)}`}
                  </p>
                </div>

              </div>

              {couponResult.isFreeSubscription && (
                <button
                  onClick={activateCoupon}
                  disabled={activationLoading || couponLoading}
                  className="mt-5 w-full rounded-xl bg-emerald-600 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {activationLoading
                    ? "Activating..."
                    : "Activate Subscription"}
                </button>
              )}
            </div>
          )}

          {activationMessage && (
            <div
              role="status"
              className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700"
            >
              {activationMessage}
            </div>
          )}

        </section>

        {/* Subscription Plans */}

        <div className="mb-6">
          <h2 className="text-2xl font-bold tracking-tight">
            Explore Subscription Plans
          </h2>
          <p className="mt-2 text-sm text-slate-500">
            Find the right membership for your professional needs.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">

          {plans.map((item) => {
            const isCurrent =
              !subscriptionLoading &&
              !!subscription &&
              planName === item.name;

            return (
              <article
                key={item.name}
                className={`relative flex flex-col rounded-3xl border bg-white p-6 shadow-sm ${
                  isCurrent
                    ? "border-blue-500 ring-1 ring-blue-500"
                    : "border-slate-200"
                }`}
              >
                <div className="mb-5 flex items-center justify-between gap-2">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                    <item.icon size={24} />
                  </div>

                  {isCurrent && (
                    <span className="rounded-full bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700">
                      Current Plan
                    </span>
                  )}
                </div>

                <h3 className="text-2xl font-bold">
                  {item.name}
                </h3>

                <p className="mt-2 min-h-12 text-sm leading-relaxed text-slate-500">
                  {item.description}
                </p>

                <div className="mt-5 flex min-h-12 flex-wrap items-baseline gap-1">
                  <span className={`font-extrabold tracking-tight ${
                    item.name === "Enterprise"
                      ? "text-2xl"
                      : "text-4xl"
                  }`}>
                    {item.price}
                  </span>

                  {item.name !== "Enterprise" && (
                    <span className="text-sm text-slate-500">
                      / month
                    </span>
                  )}
                </div>

                <div className="my-6 border-t border-slate-200" />

                <ul className="flex-1 space-y-4">
                  {item.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-center gap-3 text-sm text-slate-700"
                    >
                      <Check
                        size={17}
                        className="shrink-0 text-blue-600"
                      />
                      {feature}
                    </li>
                  ))}
                </ul>

                <div className="mt-8">

                  {item.name === "Enterprise" ? (
                    <Link
                      href="/contact"
                      className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
                    >
                      Contact Sales
                      <ArrowRight size={16} />
                    </Link>
                  ) : (
                    <button
                      disabled
                      className={`w-full cursor-not-allowed rounded-xl px-4 py-3 text-sm font-semibold ${
                        isCurrent
                          ? "bg-blue-50 text-blue-700"
                          : "bg-slate-100 text-slate-500"
                      }`}
                    >
                      {isCurrent ? "Your Current Plan" : "Coming Soon"}
                    </button>
                  )}

                </div>
              </article>
            );
          })}

        </div>

        {/* Public Beta Notice */}

        <section className="mt-8 flex items-start gap-4 rounded-2xl border border-amber-200 bg-amber-50 p-6">

          <Info
            size={23}
            className="mt-0.5 shrink-0 text-amber-600"
          />

          <div>
            <h3 className="font-bold text-amber-900">
              Public Beta Notice
            </h3>

            <p className="mt-2 text-sm leading-relaxed text-amber-800">
              iLinq.Team is currently operating in Public Beta.
              Professional and Business subscriptions will be activated
              once payment processing is finalized. Enterprise solutions
              are available immediately through direct consultation.
            </p>
          </div>

        </section>

        <footer className="mt-10 border-t border-slate-200 py-6 text-center text-xs text-slate-500">
          iLinq.Team — Your professional identity. Connected everywhere.
        </footer>

      </div>
    </main>
  );
}
