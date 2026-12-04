"use client";

import QRCode from "react-qr-code";
import * as htmlToImage from "html-to-image";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";

import {
  QrCode,
  Download,
  Copy,
  Share2,
  ExternalLink,
  Smartphone,
  Printer,
  Mail,
  LoaderCircle,
  CheckCircle,
  Eye,
} from "lucide-react";

export default function QRPage() {
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [imageFailed, setImageFailed] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [message, setMessage] = useState("");

  const qrRef = useRef<HTMLDivElement>(null);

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
          className="inline-block mt-4 text-blue-600"
        >
          Return to My Profile
        </Link>
      </main>
    );
  }

  const username = encodeURIComponent(profile.username);

  const profileUrl =
    `https://ilinq.team/${username}`;

  const qrUrl =
    `https://ilinq.team/qr/${username}`;

  const initials = (profile.fullName || "User")
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part: string) => part[0])
    .join("")
    .toUpperCase();

  async function downloadQR() {
    if (!qrRef.current || downloading) return;

    setDownloading(true);
    setMessage("");

    try {
      const dataUrl = await htmlToImage.toPng(
        qrRef.current,
        {
          pixelRatio: 3,
          backgroundColor: "#ffffff",
        }
      );

      const link = document.createElement("a");

      link.download = `${profile.username}-qr.png`;
      link.href = dataUrl;
      link.click();

      setMessage("QR code image prepared for download.");
    } catch (error) {
      console.error(error);
      setMessage("Unable to download QR code. Please try again.");
    } finally {
      setDownloading(false);
    }
  }

  async function copyLink(url: string) {
    try {
      await navigator.clipboard.writeText(url);
      setMessage("Link copied to clipboard.");
    } catch {
      setMessage("Please select and copy the displayed link manually.");
    }
  }

  async function shareCard() {
    try {
      if (navigator.share) {
        await navigator.share({
          title: profile.fullName,
          text: "Connect with me on iLinq.Team",
          url: profileUrl,
        });
      } else {
        await copyLink(profileUrl);
      }
    } catch (error) {
      if (
        error instanceof Error &&
        error.name === "AbortError"
      ) return;

      await copyLink(profileUrl);
    }
  }

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 p-4 lg:p-8 xl:p-10">

      <div className="max-w-[1600px] mx-auto px-2 xl:px-6">

        {/* Header */}

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">

          <div>
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">
              QR &amp; NFC
            </h1>

            <p className="text-sm text-slate-500 mt-2">
              Connect instantly. Share your digital business card anywhere.
            </p>
          </div>

          <Link
            href="/dashboard/view-profile"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold hover:text-blue-600 transition"
          >
            <Eye size={18} />
            View My Card
          </Link>

        </div>

        {/* Main Panels */}

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 items-start">

          {/* QR Panel */}

          <section className="rounded-2xl border border-slate-200 bg-white p-6 md:p-8 shadow-sm">

            <div className="flex items-center gap-3 mb-7">

              <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                <QrCode size={24} />
              </div>

              <div>
                <h2 className="text-xl font-bold">
                  My QR Code
                </h2>

                <p className="text-sm text-slate-500 mt-1">
                  Scan to open your digital card.
                </p>
              </div>

            </div>

            {/* Profile */}

            <div className="flex items-center gap-4 rounded-2xl bg-slate-50 border border-slate-100 p-4">

              <div className="relative w-16 h-16 shrink-0 rounded-full overflow-hidden bg-blue-100 text-blue-700 flex items-center justify-center text-xl font-bold">

                <span>{initials}</span>

                {profile.image && !imageFailed && (
                  <img
                    src={profile.image}
                    alt="Profile"
                    onError={() => setImageFailed(true)}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                )}

              </div>

              <div className="min-w-0">
                <h3 className="font-bold break-words">
                  {profile.fullName}
                </h3>

                <p className="text-sm text-blue-600 mt-1">
                  @{profile.username}
                </p>
              </div>

            </div>

            {/* Downloadable QR Artwork */}

            <div className="flex justify-center my-8">

              <div
                ref={qrRef}
                className="w-full max-w-[330px] rounded-2xl bg-white border border-slate-200 p-6 text-center"
              >

                <p className="text-xl font-extrabold mb-5">
                  iLinq<span className="text-blue-600">.Team</span>
                </p>

                <div className="bg-white p-4">

                  <QRCode
                    value={qrUrl}
                    size={256}
                    level="M"
                    bgColor="#ffffff"
                    fgColor="#000000"
                    style={{
                      width: "100%",
                      height: "auto",
                      maxWidth: "256px",
                      display: "block",
                      margin: "0 auto",
                    }}
                  />

                </div>

                <p className="font-bold mt-5 break-words">
                  {profile.fullName}
                </p>

                <p className="text-xs text-slate-500 mt-2">
                  Scan to connect with me
                </p>

              </div>

            </div>

            <button
              type="button"
              onClick={downloadQR}
              disabled={downloading}
              className="w-full flex items-center justify-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white px-5 py-4 text-sm font-semibold transition"
            >
              {downloading ? (
                <LoaderCircle size={19} className="animate-spin" />
              ) : (
                <Download size={19} />
              )}

              {downloading ? "Preparing QR..." : "Download QR Code"}
            </button>

            <p className="text-xs text-center text-slate-400 mt-3">
              High-resolution PNG image
            </p>

          </section>

          {/* Sharing Panel */}

          <div className="space-y-6">

            <section className="rounded-2xl border border-slate-200 bg-white p-6 md:p-8 shadow-sm">

              <div className="flex items-center gap-3 mb-7">

                <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                  <Share2 size={24} />
                </div>

                <div>
                  <h2 className="text-xl font-bold">
                    Share Your Digital Card
                  </h2>

                  <p className="text-sm text-slate-500 mt-1">
                    Your digital identity, always within reach.
                  </p>
                </div>

              </div>

              <label className="text-sm font-semibold">
                Public Profile Link
              </label>

              <div className="flex items-center gap-2 rounded-xl bg-slate-50 border border-slate-200 p-3 mt-2">

                <p className="flex-1 min-w-0 text-sm text-slate-600 break-all select-all">
                  {profileUrl}
                </p>

                <button
                  type="button"
                  onClick={() => copyLink(profileUrl)}
                  aria-label="Copy public profile link"
                  className="shrink-0 p-2 rounded-lg bg-white border border-slate-200 text-blue-600 hover:bg-blue-50"
                >
                  <Copy size={18} />
                </button>

              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-5">

                <button
                  type="button"
                  onClick={shareCard}
                  className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white px-4 py-3 text-sm font-semibold transition"
                >
                  <Share2 size={18} />
                  Share Card
                </button>

                <a
                  href={profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 hover:bg-blue-50 px-4 py-3 text-sm font-semibold transition"
                >
                  <ExternalLink size={17} />
                  Open Public Card
                </a>

              </div>

              <div className="border-t border-slate-100 mt-7 pt-6">

                <label className="text-sm font-semibold">
                  QR Tracking Link
                </label>

                <div className="flex items-center gap-2 rounded-xl bg-slate-50 border border-slate-200 p-3 mt-2">

                  <p className="flex-1 min-w-0 text-sm text-slate-600 break-all select-all">
                    {qrUrl}
                  </p>

                  <button
                    type="button"
                    onClick={() => copyLink(qrUrl)}
                    aria-label="Copy QR tracking link"
                    className="shrink-0 p-2 rounded-lg bg-white border border-slate-200 text-blue-600 hover:bg-blue-50"
                  >
                    <Copy size={18} />
                  </button>

                </div>

                <div className="flex items-start gap-2 mt-4 text-blue-700 bg-blue-50 rounded-xl p-3">

                  <CheckCircle size={18} className="shrink-0 mt-0.5" />

                  <p className="text-xs leading-relaxed">
                    This QR code uses your tracking link so visits through it can be recorded in your dashboard analytics.
                  </p>

                </div>

              </div>

              {message && (
                <p
                  role="status"
                  className="mt-4 rounded-xl bg-slate-50 p-3 text-sm text-slate-700"
                >
                  {message}
                </p>
              )}

            </section>

            {/* Usage Guide */}

            <section className="rounded-2xl border border-slate-200 bg-white p-6 md:p-8 shadow-sm">

              <h2 className="text-lg font-bold">
                Ways to Share
              </h2>

              <p className="text-sm text-slate-500 mt-1 mb-6">
                Make every connection count.
              </p>

              <div className="space-y-5">

                {[
                  {
                    icon: Smartphone,
                    title: "Share in person",
                    description: "Let someone scan your QR code directly from your phone.",
                  },
                  {
                    icon: Printer,
                    title: "Print your QR code",
                    description: "Add it to business cards, brochures and promotional materials.",
                  },
                  {
                    icon: Mail,
                    title: "Share online",
                    description: "Include your digital card link in emails, messages and social profiles.",
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="flex items-start gap-4"
                  >

                    <div className="w-11 h-11 shrink-0 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                      <item.icon size={21} />
                    </div>

                    <div>
                      <p className="text-sm font-semibold">
                        {item.title}
                      </p>

                      <p className="text-sm text-slate-500 mt-1 leading-relaxed">
                        {item.description}
                      </p>
                    </div>

                  </div>
                ))}

              </div>

            </section>

          </div>

        </div>

      </div>

    </main>
  );
}
