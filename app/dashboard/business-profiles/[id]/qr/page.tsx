import Link from "next/link";
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import QRCode from "react-qr-code";

import {
  ArrowLeft,
  ArrowUpRight,
  QrCode,
  Building2,
  MapPin,
  Smartphone,
  Printer,
  Globe,
  Eye,
  Info,
} from "lucide-react";

import CopyLinkButton from "@/app/components/sharing/CopyLinkButton";
import DownloadQRButton from "@/app/components/sharing/DownloadQRButton";
import PrintQRButton from "@/app/components/sharing/PrintQRButton";

export default async function BusinessProfileQRPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const session = await getServerSession(authOptions);

  if (!session?.user?.email) {
    redirect("/login");
  }

  const user = await prisma.user.findUnique({
    where: { email: session.user.email },
    select: { id: true },
  });

  if (!user) {
    redirect("/login");
  }

  const profile = await prisma.businessProfile.findFirst({
    where: {
      id,
      userId: user.id,
    },
  });

  if (!profile) {
    return (
      <div className="p-8 text-slate-900">
        <h1 className="text-xl font-bold">
          Professional profile not found
        </h1>
        <Link
          href="/dashboard/business-profiles"
          className="mt-4 inline-block text-blue-600"
        >
          Back to Professional Profiles
        </Link>
      </div>
    );
  }

  const fullName =
    profile.displayName ||
    [
      profile.firstName,
      profile.middleName,
      profile.lastName,
    ]
      .filter(Boolean)
      .join(" ");

  const initials =
    `${profile.firstName?.[0] || ""}${profile.lastName?.[0] || ""}`
      .toUpperCase() || "BP";

  const base = `/dashboard/business-profiles/${profile.id}`;

  const publicUrl =
    `https://www.ilinq.team/p/${profile.slug}`;

  const qrId = "professional-qr-code";

  return (
    <main className="min-h-screen bg-slate-50 px-5 py-8 text-slate-900 md:px-8 lg:px-10">
      <div className="mx-auto max-w-7xl">

        <Link
          href={`${base}/sharing`}
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-blue-600"
        >
          <ArrowLeft size={16} />
          Back to Sharing Center
        </Link>

        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">
              Professional QR Code
            </h1>

            <p className="mt-2 text-sm text-slate-500">
              Your professional identity, just one scan away.
            </p>
          </div>

          <Link
            href={`${base}/view`}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold hover:bg-slate-50"
          >
            <Eye size={17} />
            Preview My Card
          </Link>
        </div>

        <div className="grid items-start gap-6 xl:grid-cols-2">

          {/* QR CARD */}

          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">

            <div className="mb-6 flex items-center gap-3">
              <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                <QrCode size={24} />
              </div>

              <div>
                <h2 className="text-lg font-bold">
                  Your Professional QR
                </h2>
                <p className="text-sm text-slate-500">
                  Scan to connect with your business profile.
                </p>
              </div>
            </div>

            <div className="mb-8 flex items-center gap-4 rounded-2xl bg-slate-50 p-4">

              {profile.profileImage ? (
                <img
                  src={profile.profileImage}
                  alt={fullName}
                  className="h-14 w-14 rounded-xl object-cover"
                />
              ) : (
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-lg font-bold text-blue-700">
                  {initials}
                </div>
              )}

              <div className="min-w-0">
                <p className="font-bold">
                  {fullName}
                </p>
                <p className="mt-1 text-sm text-blue-600">
                  {profile.companyName}
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  {profile.jobTitle}
                </p>
              </div>

            </div>

            <div className="flex justify-center">

              <div className="w-full max-w-[340px] rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm">

                <p className="text-xl font-bold tracking-tight">
                  iLinq<span className="text-blue-600">.Team</span>
                </p>

                <p className="mt-2 text-xs font-semibold uppercase tracking-widest text-slate-400">
                  Professional Identity
                </p>

                <div
                  id={qrId}
                  className="mx-auto my-5 w-full max-w-[272px]"
                  style={{
                    backgroundColor: "#ffffff",
                    padding: "24px",
                  }}
                >
                  <QRCode
                    value={publicUrl}
                    size={224}
                    level="M"
                    style={{
                      display: "block",
                      width: "100%",
                      height: "auto",
                    }}
                  />
                </div>

                <p className="font-bold">
                  {fullName}
                </p>

                <p className="mt-1 text-sm text-slate-500">
                  {profile.companyName}
                </p>

                <p className="mt-4 text-xs text-slate-400">
                  Scan to connect with me
                </p>

              </div>
            </div>

            <div className="mt-8 flex flex-wrap justify-center gap-3">

              <DownloadQRButton
                elementId={qrId}
                fileName={`${profile.slug}-qr-code`}
              />

              <PrintQRButton elementId={qrId} />

            </div>

            <p className="mt-4 text-center text-xs text-slate-400">
              Download or print your QR code.
            </p>

          </section>

          {/* RIGHT COLUMN */}

          <div className="space-y-6">

            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">

              <div className="mb-6 flex items-center gap-3">

                <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                  <Globe size={24} />
                </div>

                <div>
                  <h2 className="text-lg font-bold">
                    Share Your Professional Identity
                  </h2>

                  <p className="text-sm text-slate-500">
                    One link. Endless opportunities.
                  </p>
                </div>

              </div>

              <p className="mb-2 text-sm font-semibold">
                Public Profile Address
              </p>

              <div className="break-all rounded-xl border border-blue-100 bg-blue-50 p-4 text-sm text-blue-700">
                {publicUrl}
              </div>

              <div className="mt-4 flex flex-wrap gap-3">

                <a
                  href={`/p/${encodeURIComponent(profile.slug)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white hover:bg-blue-700"
                >
                  Open Public Profile
                  <ArrowUpRight size={16} />
                </a>

                <CopyLinkButton url={publicUrl} />

              </div>

              <div className="mt-6 space-y-4 border-t border-slate-100 pt-6">

                <div className="flex items-center gap-3 text-sm text-slate-600">
                  <Building2 size={18} className="text-blue-600" />
                  {profile.companyName}
                </div>

                <div className="flex items-center gap-3 text-sm text-slate-600">
                  <MapPin size={18} className="text-blue-600" />
                  {[profile.city, profile.country]
                    .filter(Boolean)
                    .join(", ")}
                </div>

              </div>

            </section>

            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">

              <h2 className="text-lg font-bold">
                Ways to Use Your QR Code
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Make every introduction count.
              </p>

              <div className="mt-6 space-y-6">

                {[
                  {
                    icon: Smartphone,
                    title: "Share in person",
                    text: "Let people scan your QR code directly from your phone.",
                  },
                  {
                    icon: Printer,
                    title: "Print your QR code",
                    text: "Add it to business cards, brochures, posters and exhibition displays.",
                  },
                  {
                    icon: Globe,
                    title: "Share online",
                    text: "Include your professional QR code in presentations, websites and email signatures.",
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="flex items-start gap-4"
                  >
                    <div className="shrink-0 rounded-xl bg-blue-50 p-3 text-blue-600">
                      <item.icon size={20} />
                    </div>

                    <div>
                      <p className="text-sm font-semibold">
                        {item.title}
                      </p>

                      <p className="mt-1 text-sm leading-6 text-slate-500">
                        {item.text}
                      </p>
                    </div>
                  </div>
                ))}

              </div>

            </section>

            <div className="flex items-start gap-3 rounded-2xl border border-blue-100 bg-blue-50 p-5">

              <Info
                size={20}
                className="mt-0.5 shrink-0 text-blue-600"
              />

              <div>
                <p className="text-sm font-semibold text-blue-900">
                  Your QR code, your professional identity.
                </p>

                <p className="mt-1 text-sm leading-6 text-blue-700">
                  This QR code opens your professional profile
                  directly. Verify the live profile before
                  printing or distributing your QR code.
                </p>

                {!profile.isPublished && (
                  <p className="mt-3 text-sm font-medium text-amber-800">
                    This profile is marked as unpublished.
                    Do not treat this status as a privacy setting.
                  </p>
                )}

              </div>

            </div>

          </div>

        </div>

      </div>
    </main>
  );
}
