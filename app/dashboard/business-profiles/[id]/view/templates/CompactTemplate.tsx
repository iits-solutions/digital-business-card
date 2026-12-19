"use client";

import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import type { BusinessProfile } from "@prisma/client";

import {
  Phone,
  Mail,
  Globe,
  MessageCircle,
  UserPlus,
  ArrowLeftRight,
  ArrowUpRight,
  Building2,
  MapPin,
  Link2,
  CheckCircle,
  X,
} from "lucide-react";

type Props = {
  profile: BusinessProfile;
  fullName: string;
  preview?: boolean;
};

function safeUrl(value?: string | null) {
  if (!value?.trim()) return null;

  try {
    const raw = value.trim();

    if (
      /^[a-z][a-z0-9+.-]*:/i.test(raw) &&
      !/^https?:\/\//i.test(raw)
    ) {
      return null;
    }

    const url = new URL(
      /^https?:\/\//i.test(raw)
        ? raw
        : `https://${raw}`
    );

    return ["http:", "https:"].includes(url.protocol)
      ? url.href
      : null;
  } catch {
    return null;
  }
}

export default function CompactTemplate({
  profile,
  fullName,
  preview = false,
}: Props) {

  const [showExchange, setShowExchange] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const [visitorName, setVisitorName] = useState("");
  const [visitorCompany, setVisitorCompany] = useState("");
  const [visitorEmail, setVisitorEmail] = useState("");
  const [visitorPhone, setVisitorPhone] = useState("");
  const [visitorMessage, setVisitorMessage] = useState("");

  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const exchangeDialog = useRef<HTMLDialogElement>(null);
  const successDialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (preview) return;

    timerRef.current = setTimeout(() => {
      setShowExchange(true);
    }, 8000);

    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, [preview]);

  useEffect(() => {
    const dialog = exchangeDialog.current;

    if (!dialog) return;

    if (showExchange && !dialog.open) {
      dialog.showModal();
    } else if (!showExchange && dialog.open) {
      dialog.close();
    }
  }, [showExchange]);

  useEffect(() => {
    const dialog = successDialog.current;

    if (!dialog) return;

    if (showSuccess && !dialog.open) {
      dialog.showModal();
    } else if (!showSuccess && dialog.open) {
      dialog.close();
    }

    if (!showSuccess) return;

    const timer = setTimeout(() => {
      setShowSuccess(false);
    }, 5000);

    return () => clearTimeout(timer);
  }, [showSuccess]);

  function openExchange() {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }

    setError("");
    setShowExchange(true);
  }

  async function submitLead(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (submitting) return;

    setError("");

    if (preview) {
      setError("This is a dashboard preview. No visitor information will be submitted.");
      return;
    }

    if (!visitorName.trim()) {
      setError("Please enter your name.");
      return;
    }

    setSubmitting(true);

    try {
      const response = await fetch("/api/leads/exchange", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          businessProfileId: profile.id,
          name: visitorName.trim(),
          company: visitorCompany.trim(),
          email: visitorEmail.trim(),
          phone: visitorPhone.trim(),
          message: visitorMessage.trim(),
        }),
      });

      if (!response.ok) {
        throw new Error("Unable to exchange information.");
      }

      setShowExchange(false);
      setShowSuccess(true);

      setVisitorName("");
      setVisitorCompany("");
      setVisitorEmail("");
      setVisitorPhone("");
      setVisitorMessage("");

    } catch {
      setError("Unable to send your information. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  const name = profile.displayName || fullName;

  const initials = name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();

  const location = [profile.city, profile.country]
    .filter(Boolean)
    .join(", ");

  const website = safeUrl(profile.website);

  const whatsapp = profile.whatsapp
    ?.replace(/\D/g, "")
    .replace(/^00/, "");

  const socials = [
    { label: "LinkedIn", url: safeUrl(profile.linkedin) },
    { label: "GitHub", url: safeUrl(profile.github) },
    { label: "Instagram", url: safeUrl(profile.instagram) },
    { label: "Facebook", url: safeUrl(profile.facebook) },
    { label: "YouTube", url: safeUrl(profile.youtube) },
    { label: "Twitter / X", url: safeUrl(profile.twitter) },
    { label: "Pinterest", url: safeUrl(profile.pinterest) },
    { label: "Bluesky", url: safeUrl(profile.bluesky) },
    { label: "Snapchat", url: safeUrl(profile.snapchat) },
    { label: "Google Reviews", url: safeUrl(profile.googleReviews) },
    { label: "Blogger", url: safeUrl(profile.blogger) },
  ].filter((item) => item.url);

  const contacts = [
    {
      label: "Call",
      value: profile.primaryPhone,
      href: profile.primaryPhone
        ? `tel:${profile.primaryPhone}`
        : null,
      icon: Phone,
    },
    {
      label: "Email",
      value: profile.email,
      href: profile.email
        ? `mailto:${profile.email}`
        : null,
      icon: Mail,
    },
    {
      label: "WhatsApp",
      value: profile.whatsapp,
      href: whatsapp
        ? `https://wa.me/${whatsapp}`
        : null,
      icon: MessageCircle,
    },
    {
      label: "Website",
      value: profile.website,
      href: website,
      icon: Globe,
    },
  ].filter((item) => item.href);

  const additionalPhones = [
    {
      label: "Secondary Phone",
      value: profile.secondaryPhone,
    },
    {
      label: "Office Phone",
      value: profile.officePhone,
    },
  ].filter((item) => item.value?.trim());

  const inputClass =
    "mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

  return (
    <div className="min-h-screen bg-slate-100 px-4 py-10 text-slate-900">

      <article className="mx-auto w-full max-w-[420px] overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-xl">

        {/* Dark identity panel */}

        <div className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 p-6 text-white">

          {profile.backgroundImage && (
            <img
              src={profile.backgroundImage}
              alt="Profile background"
              className="absolute inset-0 h-full w-full object-cover"
            />
          )}

          <div className="absolute inset-0 bg-slate-950/65" />

          <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full border border-white/10" />

          <div className="relative">

            <div className="mb-8 flex items-center justify-between gap-3">

              <span className="text-base font-bold">
                iLinq<span className="text-blue-400">.Team</span>
              </span>

              <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[10px] font-medium tracking-widest text-blue-100">
                DIGITAL ID
              </span>

            </div>

            <div className="flex items-center gap-4">

              <div className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-2xl border-2 border-white/30 bg-blue-600 text-3xl font-bold shadow-lg">

                {profile.profileImage ? (
                  <img
                    src={profile.profileImage}
                    alt={name}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  initials || "P"
                )}

              </div>

              <div className="min-w-0">

                <h1 className="break-words text-2xl font-bold leading-tight">
                  {name}
                </h1>

                <p className="mt-2 break-words text-sm text-blue-300">
                  @{profile.slug}
                </p>

                <p className="mt-2 break-words text-sm text-slate-200">
                  {profile.jobTitle}
                </p>

              </div>

            </div>

            <div className="mt-6 flex items-center gap-3 rounded-2xl border border-white/10 bg-white/10 p-3">

              {profile.companyLogo ? (
                <img
                  src={profile.companyLogo}
                  alt={profile.companyName}
                  className="h-11 w-11 shrink-0 rounded-xl bg-white object-contain p-1.5"
                />
              ) : (
                <div className="rounded-xl bg-white/10 p-3 text-blue-300">
                  <Building2 size={20} />
                </div>
              )}

              <div className="min-w-0">
                <p className="break-words text-sm font-semibold">
                  {profile.companyName}
                </p>

                {location && (
                  <p className="mt-1 flex items-center gap-1 text-xs text-slate-300">
                    <MapPin size={12} />
                    {location}
                  </p>
                )}
              </div>

            </div>

          </div>
        </div>

        {/* Primary actions */}

        <div className="space-y-3 p-6">

          <a
            href={`/api/business-vcard/${profile.id}`}
            className="flex min-h-[50px] items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white hover:bg-blue-700"
          >
            <UserPlus size={19} />
            Save Contact
          </a>

          <button
            type="button"
            onClick={openExchange}
            className="flex min-h-[50px] w-full items-center justify-center gap-2 rounded-xl border border-blue-200 bg-blue-50 px-4 py-3 text-sm font-semibold text-blue-700 hover:bg-blue-100"
          >
            <ArrowLeftRight size={19} />
            Exchange Information
          </button>

          <p className="pt-1 text-center text-xs leading-5 text-slate-500">
            Make a connection and stay in touch.
          </p>

        </div>

        {/* Quick contact tiles */}

        {contacts.length > 0 && (
          <section className="border-t border-slate-100 px-6 py-6">

            <h2 className="mb-4 text-sm font-bold">
              Connect With Me
            </h2>

            <div className="grid grid-cols-2 gap-3">

              {contacts.map((item) => {
                const Icon = item.icon;
                const external = item.href?.startsWith("https://") ||
                  item.href?.startsWith("http://");

                return (
                  <a
                    key={item.label}
                    href={item.href!}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noopener noreferrer" : undefined}
                    className="flex min-h-[94px] flex-col items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-3 py-4 text-xs font-semibold hover:border-blue-200 hover:bg-blue-50"
                  >
                    <Icon
                      size={24}
                      className={
                        item.label === "WhatsApp"
                          ? "text-emerald-600"
                          : "text-blue-600"
                      }
                    />

                    {item.label}
                  </a>
                );
              })}

            </div>

          </section>
        )}

        {profile.aboutMe && (
          <section className="border-t border-slate-100 px-6 py-6">
            <h2 className="mb-3 text-sm font-bold">
              About Me
            </h2>

            <p className="whitespace-pre-wrap break-words text-sm leading-6 text-slate-600">
              {profile.aboutMe}
            </p>
          </section>
        )}

        {/* Contact details */}

        <section className="border-t border-slate-100 px-6 py-6">

          <h2 className="mb-4 text-sm font-bold">
            Contact Details
          </h2>

          <div className="space-y-4">

            {contacts.map((item) => (
              <div key={item.label}>
                <p className="text-xs text-slate-500">
                  {item.label === "Call" ? "Primary Phone" : item.label}
                </p>

                <a
                  href={item.href!}
                  target={item.href?.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="mt-1 block break-all text-sm font-semibold text-slate-800 hover:text-blue-600"
                >
                  {item.value}
                </a>
              </div>
            ))}

            {additionalPhones.map((item) => (
              <div key={item.label}>
                <p className="text-xs text-slate-500">
                  {item.label}
                </p>

                <a
                  href={`tel:${item.value}`}
                  className="mt-1 block break-words text-sm font-semibold hover:text-blue-600"
                >
                  {item.value}
                  {item.label === "Office Phone" && profile.extension
                    ? ` · Ext. ${profile.extension}`
                    : ""}
                </a>
              </div>
            ))}

            {profile.address && (
              <div>
                <p className="text-xs text-slate-500">
                  Business Address
                </p>

                <p className="mt-1 break-words text-sm font-semibold">
                  {profile.address}
                </p>
              </div>
            )}

          </div>
        </section>

        {/* Social platforms */}

        {socials.length > 0 && (
          <section className="border-t border-slate-100 px-6 py-6">

            <h2 className="mb-4 text-sm font-bold">
              Social Profiles
            </h2>

            <div className="grid grid-cols-2 gap-3">

              {socials.map((item) => (
                <a
                  key={item.label}
                  href={item.url!}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[54px] items-center gap-2 rounded-xl border border-slate-200 px-3 py-3 text-xs font-semibold hover:bg-blue-50"
                >
                  <Link2 size={16} className="shrink-0 text-blue-600" />

                  <span className="min-w-0 flex-1 break-words">
                    {item.label}
                  </span>

                  <ArrowUpRight size={13} className="shrink-0 text-slate-400" />
                </a>
              ))}

            </div>
          </section>
        )}

        <footer className="bg-slate-950 px-6 py-7 text-center text-white">

          <p className="text-xs text-slate-400">
            Powered by
          </p>

          <a
            href="https://ilinq.team"
            className="mt-2 inline-block text-xl font-bold"
          >
            iLinq<span className="text-blue-400">.Team</span>
          </a>

          <p className="mt-2 text-xs text-slate-400">
            Connect smarter. Stay connected.
          </p>

        </footer>

      </article>

      {/* Exchange information dialog */}

      <dialog
        ref={exchangeDialog}
        aria-labelledby="exchange-title"
        onCancel={(event) => {
          event.preventDefault();
          if (!submitting) setShowExchange(false);
        }}
        className="fixed inset-0 m-auto max-h-[90dvh] w-[calc(100%-32px)] max-w-md overflow-y-auto rounded-3xl border-0 bg-white p-0 text-slate-900 shadow-2xl backdrop:bg-slate-950/65 backdrop:backdrop-blur-sm"
      >

        <div className="relative bg-slate-950 p-6 text-white">

          <button
            type="button"
            aria-label="Close exchange form"
            disabled={submitting}
            onClick={() => setShowExchange(false)}
            className="absolute right-4 top-4 rounded-full bg-white/10 p-2 hover:bg-white/20 disabled:opacity-50"
          >
            <X size={19} />
          </button>

          <div className="mb-4 inline-flex rounded-2xl bg-blue-600 p-3">
            <ArrowLeftRight size={24} />
          </div>

          <h2 id="exchange-title" className="text-2xl font-bold">
            Exchange Information
          </h2>

          <p className="mt-2 text-sm leading-6 text-slate-300">
            Share your contact details with {name}.
          </p>

        </div>

        <form onSubmit={submitLead} className="space-y-4 p-6">

          {preview && (
            <div className="rounded-xl border border-blue-100 bg-blue-50 p-3 text-xs leading-5 text-blue-700">
              Preview mode — no information will be saved.
            </div>
          )}

          <label className="block text-sm font-semibold">
            Full Name
            <input
              type="text"
              required
              autoComplete="name"
              value={visitorName}
              onChange={(e) => setVisitorName(e.target.value)}
              placeholder="Enter your full name"
              className={inputClass}
            />
          </label>

          <label className="block text-sm font-semibold">
            Company
            <input
              type="text"
              autoComplete="organization"
              value={visitorCompany}
              onChange={(e) => setVisitorCompany(e.target.value)}
              placeholder="Your company name"
              className={inputClass}
            />
          </label>

          <label className="block text-sm font-semibold">
            Email Address
            <input
              type="email"
              autoComplete="email"
              value={visitorEmail}
              onChange={(e) => setVisitorEmail(e.target.value)}
              placeholder="you@example.com"
              className={inputClass}
            />
          </label>

          <label className="block text-sm font-semibold">
            Phone Number
            <input
              type="tel"
              autoComplete="tel"
              value={visitorPhone}
              onChange={(e) => setVisitorPhone(e.target.value)}
              placeholder="Your phone number"
              className={inputClass}
            />
          </label>

          <label className="block text-sm font-semibold">
            Message
            <textarea
              rows={3}
              value={visitorMessage}
              onChange={(e) => setVisitorMessage(e.target.value)}
              placeholder="How may I help you?"
              className={`${inputClass} resize-y`}
            />
          </label>

          {error && (
            <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-700">
              {error}
            </p>
          )}

          <p className="text-xs leading-5 text-slate-500">
            By sending this form, you agree to share the information entered above with this professional.
          </p>

          <div className="grid grid-cols-2 gap-3">

            <button
              type="button"
              disabled={submitting}
              onClick={() => setShowExchange(false)}
              className="rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold hover:bg-slate-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={submitting || preview}
              className="rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
            >
              {submitting ? "Sending..." : "Send Information"}
            </button>

          </div>

        </form>

      </dialog>

      {/* Success dialog */}

      <dialog
        ref={successDialog}
        aria-labelledby="success-title"
        onCancel={(event) => {
          event.preventDefault();
          setShowSuccess(false);
        }}
        className="fixed inset-0 m-auto w-[calc(100%-32px)] max-w-sm rounded-3xl border-0 bg-white p-8 text-center text-slate-900 shadow-2xl backdrop:bg-slate-950/65"
      >

        <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
          <CheckCircle size={40} />
        </div>

        <h2 id="success-title" className="text-2xl font-bold">
          Thank You!
        </h2>

        <p className="mt-3 text-sm leading-6 text-slate-600">
          Your information has been shared successfully with {profile.companyName}.
        </p>

        <button
          type="button"
          onClick={() => setShowSuccess(false)}
          className="mt-6 w-full rounded-xl bg-blue-600 py-3 text-sm font-semibold text-white hover:bg-blue-700"
        >
          Done
        </button>

      </dialog>

    </div>
  );
}
