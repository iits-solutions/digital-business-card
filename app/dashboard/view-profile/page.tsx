"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Mail,
  Phone,
  Pencil,
  ContactRound,
  Share2,
  QrCode,
  Globe,
  LoaderCircle,
} from "lucide-react";

import {
  FaLinkedin,
  FaGithub,
  FaInstagram,
  FaYoutube,
  FaWhatsapp,
  FaTwitter,
} from "react-icons/fa";

import QRCode from "react-qr-code";

function safeUrl(value: string) {
  try {
    const url = new URL(value);
    return ["http:", "https:"].includes(url.protocol)
      ? url.href
      : "";
  } catch {
    return "";
  }
}

export default function ViewProfilePage() {
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [failedImage, setFailedImage] = useState(false);
  const [showQR, setShowQR] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    async function fetchProfile() {
      try {
        const response = await fetch("/api/profile");

        if (!response.ok) {
          throw new Error("Unable to load profile");
        }

        setProfile(await response.json());
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }

    fetchProfile();
  }, []);

  if (loading) {
    return (
      <main className="min-h-screen bg-slate-50 flex items-center justify-center">
        <LoaderCircle
          size={30}
          className="animate-spin text-blue-600"
        />
      </main>
    );
  }

  if (!profile?.username) {
    return (
      <main className="min-h-screen bg-slate-50 p-10 text-slate-900">
        <h1 className="text-2xl font-bold">
          Profile unavailable
        </h1>

        <Link
          href="/dashboard/profile"
          className="text-blue-600 inline-block mt-4"
        >
          Return to My Profile
        </Link>
      </main>
    );
  }

  const initials = (profile.fullName || "User")
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part: string) => part[0])
    .join("")
    .toUpperCase();

  const username = encodeURIComponent(profile.username);

  const publicUrl =
    `https://ilinq.team/${username}`;

  const qrUrl =
    `https://ilinq.team/qr/${username}`;

  const whatsappNumber =
    String(profile.whatsapp || "").replace(/\D/g, "");

  const socialLinks = [
    {
      name: "LinkedIn",
      url: safeUrl(profile.linkedin),
      icon: FaLinkedin,
      color: "bg-blue-50 text-[#0077B5]",
    },
    {
      name: "GitHub",
      url: safeUrl(profile.github),
      icon: FaGithub,
      color: "bg-slate-100 text-slate-900",
    },
    {
      name: "X / Twitter",
      url: safeUrl(profile.twitter),
      icon: FaTwitter,
      color: "bg-sky-50 text-sky-500",
    },
    {
      name: "Instagram",
      url: safeUrl(profile.instagram),
      icon: FaInstagram,
      color: "bg-pink-50 text-pink-600",
    },
    {
      name: "YouTube",
      url: safeUrl(profile.youtube),
      icon: FaYoutube,
      color: "bg-red-50 text-red-600",
    },
    {
      name: "WhatsApp",
      url: whatsappNumber
        ? `https://wa.me/${whatsappNumber}`
        : "",
      icon: FaWhatsapp,
      color: "bg-green-50 text-green-600",
    },
  ].filter((social) => social.url);

  const contactLinks = [
    {
      label: "Email Address",
      value: profile.email,
      href: `mailto:${profile.email || ""}`,
      icon: Mail,
    },
    {
      label: "Phone Number",
      value: profile.phone,
      href: `tel:${String(profile.phone || "").replace(/[^\d+]/g, "")}`,
      icon: Phone,
    },
    {
      label: "Website",
      value: safeUrl(profile.website)
        ? profile.website
        : "",
      href: safeUrl(profile.website),
      icon: Globe,
    },
  ].filter((contact) => contact.value);

  async function shareCard() {
    setMessage("");

    try {
      if (navigator.share) {
        await navigator.share({
          title: profile.fullName,
          text: "Connect with me on iLinq.Team",
          url: publicUrl,
        });
      } else {
        await navigator.clipboard.writeText(publicUrl);
        setMessage("Card link copied to clipboard.");
      }
    } catch (error) {
      if (
        error instanceof Error &&
        error.name === "AbortError"
      ) {
        return;
      }

      setMessage("Copy your public card link below.");
    }
  }

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 p-4 lg:p-8 xl:p-10">

      <div className="max-w-[1600px] mx-auto px-2 xl:px-6">

        {/* Page Header */}

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">

          <div>

            <Link
              href="/dashboard/profile"
              className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-blue-600 mb-3"
            >
              <ArrowLeft size={16} />
              Back to My Profile
            </Link>

            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">
              My Digital Card
            </h1>

            <p className="text-sm text-slate-500 mt-2">
              Preview your digital identity.
            </p>

          </div>

          <Link
            href="/dashboard/profile"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold hover:text-blue-600 transition"
          >
            <Pencil size={17} />
            Edit Profile
          </Link>

        </div>

        {/* Digital Card */}

        <div className="max-w-[460px] mx-auto rounded-3xl bg-white border border-slate-200 shadow-lg overflow-hidden">

          {/* Cover */}

          <div className="relative h-40 overflow-hidden bg-gradient-to-br from-blue-800 via-blue-600 to-blue-500">

            <div className="absolute -right-20 -top-28 w-80 h-80 rounded-full border-[40px] border-white/10" />

            <div className="absolute -left-24 top-20 w-64 h-64 rounded-full border-[30px] border-white/5" />

            <div className="relative text-center pt-7 text-white font-bold text-xl tracking-tight">
              iLinq.Team
            </div>

          </div>

          {/* Profile Identity */}

          <div className="relative px-6 pb-7">

            <div className="relative -mt-16 mx-auto w-32 h-32 rounded-full border-[6px] border-white bg-blue-100 overflow-hidden flex items-center justify-center shadow-md text-blue-700 font-bold text-4xl">

              <span>{initials}</span>

              {profile.image && !failedImage && (
                <img
                  src={profile.image}
                  alt={profile.fullName || "Profile"}
                  onError={() => setFailedImage(true)}
                  className="absolute inset-0 w-full h-full object-cover"
                />
              )}

            </div>

            <div className="text-center mt-5">

              <h2 className="text-2xl font-extrabold break-words">
                {profile.fullName}
              </h2>

              <p className="text-sm text-blue-600 font-medium mt-2">
                @{profile.username}
              </p>

              {profile.jobTitle && (
                <p className="font-semibold text-slate-700 mt-3">
                  {profile.jobTitle}
                </p>
              )}

              {profile.company && (
                <p className="text-sm text-slate-500 mt-1">
                  {profile.company}
                </p>
              )}

              {profile.bio && (
                <p className="text-sm leading-relaxed text-slate-600 mt-4 whitespace-pre-wrap break-words">
                  {profile.bio}
                </p>
              )}

            </div>

            {/* Card Actions */}

            <div className="mt-7 space-y-3">

              <a
                href={`/api/vcard/${username}`}
                className="flex items-center justify-center gap-2 w-full bg-blue-600 hover:bg-blue-700 text-white rounded-xl px-5 py-4 font-semibold text-sm transition"
              >
                <ContactRound size={20} />
                Save Contact
              </a>

              <div className="grid grid-cols-2 gap-3">

                <button
                  type="button"
                  onClick={shareCard}
                  className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 hover:bg-blue-50 px-3 py-3 text-sm font-semibold transition"
                >
                  <Share2 size={18} className="text-blue-600" />
                  Share Card
                </button>

                <button
                  type="button"
                  aria-expanded={showQR}
                  onClick={() => setShowQR(!showQR)}
                  className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 hover:bg-blue-50 px-3 py-3 text-sm font-semibold transition"
                >
                  <QrCode size={18} className="text-blue-600" />
                  {showQR ? "Hide QR" : "QR Code"}
                </button>

              </div>

              {message && (
                <div
                  role="status"
                  className="rounded-xl bg-blue-50 p-3 text-sm text-blue-700"
                >
                  {message}
                  <p className="break-all mt-2 select-all">
                    {publicUrl}
                  </p>
                </div>
              )}

              {showQR && (
                <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center">

                  <div className="flex justify-center">
                    <div className="bg-white p-4">
                      <QRCode value={qrUrl} size={180} />
                    </div>
                  </div>

                  <p className="text-sm font-semibold mt-4">
                    Scan to connect with me
                  </p>

                  <p className="text-xs text-slate-500 mt-2 break-all">
                    {publicUrl}
                  </p>

                </div>
              )}

            </div>

            {/* Contact Information */}

            {contactLinks.length > 0 && (
              <section className="border-t border-slate-100 mt-7 pt-6">

                <h3 className="font-bold text-base mb-4">
                  Contact Information
                </h3>

                <div className="space-y-3">

                  {contactLinks.map((contact) => (
                    <a
                      key={contact.label}
                      href={contact.href}
                      target={
                        contact.label === "Website"
                          ? "_blank"
                          : undefined
                      }
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 rounded-xl border border-slate-200 p-3 hover:border-blue-200 hover:bg-blue-50 transition"
                    >

                      <div className="w-11 h-11 shrink-0 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                        <contact.icon size={20} />
                      </div>

                      <div className="flex-1 min-w-0">

                        <p className="text-xs text-slate-500">
                          {contact.label}
                        </p>

                        <p className="text-sm font-medium mt-1 break-all">
                          {contact.value}
                        </p>

                      </div>

                      <ArrowUpRight
                        size={16}
                        className="text-slate-400 shrink-0"
                      />

                    </a>
                  ))}

                </div>

              </section>
            )}

            {/* Social Links */}

            {socialLinks.length > 0 && (
              <section className="border-t border-slate-100 mt-7 pt-6">

                <h3 className="font-bold text-base mb-4">
                  Connect With Me
                </h3>

                <div className="space-y-3">

                  {socialLinks.map((social) => (
                    <a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 rounded-xl border border-slate-200 p-3 hover:border-blue-200 hover:bg-slate-50 transition"
                    >

                      <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${social.color}`}>
                        <social.icon size={21} />
                      </div>

                      <span className="flex-1 text-sm font-semibold">
                        {social.name}
                      </span>

                      <ArrowUpRight
                        size={17}
                        className="text-slate-400"
                      />

                    </a>
                  ))}

                </div>

              </section>
            )}

            {/* Branding */}

            <div className="border-t border-slate-100 mt-7 pt-6 text-center">

              <p className="text-xs text-slate-400">
                Powered by
              </p>

              <p className="text-lg font-extrabold mt-1">
                iLinq<span className="text-blue-600">.Team</span>
              </p>

            </div>

          </div>

        </div>

      </div>

    </main>
  );
}
