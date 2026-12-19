import CopyLinkButton from "@/app/components/sharing/CopyLinkButton";
import ActivateNFCButton from "@/app/components/sharing/ActivateNFCButton";
import PrintQRButton from "@/app/components/sharing/PrintQRButton";
import DownloadQRButton from "@/app/components/sharing/DownloadQRButton";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import QRCode from "react-qr-code";
import {
  ArrowLeft,
  ArrowUpRight,
  Globe,
  QrCode,
  Nfc,
  ContactRound,
  Share2,
  Building2,
  MapPin,
  Mail,
  MessageCircle,
  Download,
  Info,
  Eye,
} from "lucide-react";

export default async function BusinessProfileSharingPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const session = await getServerSession(authOptions);

  if (!session?.user?.email) redirect("/login");

  const user = await prisma.user.findUnique({
    where: { email: session.user.email },
    select: { id: true },
  });

  if (!user) redirect("/login");

  const profile = await prisma.businessProfile.findFirst({
    where: { id, userId: user.id },
    include: {
      user: {
        include: { nfcCards: true },
      },
    },
  });

  if (!profile) {
    return (
      <div className="p-10 text-slate-900">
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
    [profile.firstName, profile.middleName, profile.lastName]
      .filter(Boolean)
      .join(" ");

  const initials =
    [profile.firstName, profile.lastName]
      .filter(Boolean)
      .map((name) => name[0])
      .join("")
      .toUpperCase() || "BP";

  const publicUrl =
    `https://www.ilinq.team/p/${encodeURIComponent(profile.slug)}`;

  const base = `/dashboard/business-profiles/${profile.id}`;

  const nfcCard = profile.user.nfcCards.find(
    (card) => card.activeBusinessProfileId === profile.id
  );

  const eligibleCards = profile.user.nfcCards.filter(
    (card) =>
      card.status === "ACTIVE" &&
      (!card.expiresAt || card.expiresAt > new Date())
  );

  const canActivate = eligibleCards.length === 1;

  const shareText = `Connect with ${fullName} at ${profile.companyName}: ${publicUrl}`;

  const panel =
    "flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm";

  const primary =
    "inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white hover:bg-blue-700";

  const secondary =
    "inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50";

  return (
    <main className="min-h-screen bg-slate-50 px-5 py-8 text-slate-900 lg:px-10">
      <div className="mx-auto max-w-7xl">

        <Link
          href="/dashboard/business-profiles"
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-blue-600"
        >
          <ArrowLeft size={16} />
          Back to Professional Profiles
        </Link>

        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">
              Digital Sharing Center
            </h1>
            <p className="mt-2 text-sm text-slate-500">
              Manage every way to share your professional identity.
            </p>
          </div>

          <Link href={`${base}/view`} className={secondary}>
            <Eye size={17} />
            Preview My Card
          </Link>
        </div>

        <section className="relative mb-8 overflow-hidden rounded-3xl bg-gradient-to-br from-blue-700 to-blue-600 p-8 text-white lg:p-10">

          <div className="pointer-events-none absolute -right-20 -top-24 h-80 w-80 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -bottom-48 right-12 h-96 w-96 rounded-full border border-white/10" />

          <div className="relative">
            <div className="mb-6 inline-flex rounded-2xl bg-white/15 p-3">
              <Share2 size={25} />
            </div>

            <p className="mb-2 text-xs font-bold uppercase tracking-widest text-blue-200">
              Your connected identity
            </p>

            <h2 className="text-3xl font-bold leading-tight lg:text-4xl">
              One identity.
              <br />
              Endless connections.
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-7 text-blue-100">
              Share your professional business card through a link,
              QR code, NFC card or directly with your contacts.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4 rounded-2xl border border-white/15 bg-white/10 p-5">

              {profile.profileImage ? (
                <img
                  src={profile.profileImage}
                  alt={fullName}
                  className="h-16 w-16 rounded-xl object-cover"
                />
              ) : (
                <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-white text-xl font-bold text-blue-700">
                  {initials}
                </div>
              )}

              <div className="min-w-0 flex-1">
                <h3 className="text-lg font-bold">{fullName}</h3>

                <p className="mt-1 flex items-center gap-2 text-sm text-blue-100">
                  <Building2 size={15} />
                  {profile.companyName}
                </p>

                <p className="mt-1 flex items-center gap-2 text-xs text-blue-100">
                  <MapPin size={14} />
                  {profile.city}, {profile.country}
                </p>
              </div>

              <span className="rounded-full bg-white/15 px-4 py-2 text-xs font-semibold">
                {profile.isPublished ? "Published" : "Unpublished"}
              </span>
            </div>
          </div>
        </section>

        {!profile.isPublished && (
          <div className="mb-8 flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
            <Info size={19} className="mt-0.5 shrink-0" />
            <div>
              <p className="font-semibold">
                This profile is marked as unpublished.
              </p>
              <p className="mt-1 leading-6">
                Public access is not currently restricted by this status.
                Do not treat it as a privacy setting.
              </p>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">

          <section className={panel}>
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <Globe size={23} />
            </div>

            <h2 className="text-xl font-bold">Public Profile</h2>
            <p className="mt-2 text-sm leading-6 text-slate-500">
              Your professional identity, accessible through a single link.
            </p>

            <div className="mt-6 rounded-xl border border-blue-100 bg-blue-50 p-4">
              <p className="mb-2 text-xs font-semibold text-blue-600">
                YOUR PROFILE ADDRESS
              </p>
              <p className="break-all text-sm font-medium text-blue-900">
                {publicUrl}
              </p>
            </div>

            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                href={`/p/${encodeURIComponent(profile.slug)}`}
                target="_blank"
                rel="noopener noreferrer"
                className={primary}
              >
                Open Profile
                <ArrowUpRight size={16} />
              </Link>

              <CopyLinkButton url={publicUrl} />
            </div>

            <div className="mt-6 border-t border-slate-100 pt-5">
              <p className="mb-3 text-sm font-semibold">
                Share directly
              </p>

              <div className="flex flex-wrap gap-3">
                <a
                  href={`https://wa.me/?text=${encodeURIComponent(shareText)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={secondary}
                >
                  <MessageCircle size={17} className="text-emerald-600" />
                  WhatsApp
                </a>

                <a
                  href={`mailto:?subject=${encodeURIComponent(fullName + " - Digital Business Card")}&body=${encodeURIComponent(shareText)}`}
                  className={secondary}
                >
                  <Mail size={17} className="text-blue-600" />
                  Email
                </a>
              </div>
            </div>
          </section>

          <section className={panel}>
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <QrCode size={23} />
            </div>

            <h2 className="text-xl font-bold">QR Sharing</h2>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              Let people discover your profile with a simple scan.
            </p>

            <div className="my-6 flex justify-center rounded-2xl bg-slate-50 p-6">
              <div
                id="profile-qr-code"
                className="inline-block rounded-xl bg-white p-5"
                style={{ backgroundColor: "#ffffff", padding: 20 }}
              >
                <QRCode value={publicUrl} size={180} />
              </div>
            </div>

            <div className="mt-auto flex flex-wrap gap-3">
              <DownloadQRButton
                elementId="profile-qr-code"
                fileName={`${profile.slug}-qr`}
              />

              <PrintQRButton elementId="profile-qr-code" />

              <Link href={`${base}/qr`} className={secondary}>
                View QR
                <ArrowUpRight size={15} />
              </Link>
            </div>
          </section>

          <section className={panel}>
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <Nfc size={23} />
            </div>

            <h2 className="text-xl font-bold">NFC Connectivity</h2>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              Connect your professional profile to a compatible NFC card.
            </p>

            <div className="my-6 divide-y divide-slate-100 rounded-xl border border-slate-200 px-4 text-sm">
              <div className="flex justify-between gap-3 py-4">
                <span className="text-slate-500">Assignment</span>
                <span className="font-semibold">
                  {nfcCard ? "Assigned" : "Not assigned"}
                </span>
              </div>

              <div className="flex justify-between gap-3 py-4">
                <span className="text-slate-500">Card status</span>
                <span className="font-semibold">
                  {nfcCard?.status || "Not assigned"}
                </span>
              </div>

              <div className="flex justify-between gap-3 py-4">
                <span className="text-slate-500">Card type</span>
                <span className="font-semibold">
                  {nfcCard?.type || "Not assigned"}
                </span>
              </div>
            </div>

            <div className="mt-auto flex flex-wrap gap-3">
              {!nfcCard && canActivate && (
                <ActivateNFCButton profileId={profile.id} />
              )}

              <Link href={`${base}/nfc`} className={secondary}>
                NFC Details
                <ArrowUpRight size={15} />
              </Link>
            </div>

            {!nfcCard && !canActivate && (
              <p className="mt-4 text-xs leading-5 text-slate-500">
                {eligibleCards.length === 0
                  ? "No eligible active NFC card is available."
                  : "Multiple NFC cards are available. Card selection is required before activation."}
              </p>
            )}
          </section>

          <section className={panel}>
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <ContactRound size={23} />
            </div>

            <h2 className="text-xl font-bold">Contact Sharing</h2>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              Download your professional contact details in a
              standard vCard format.
            </p>

            <div className="my-6 divide-y divide-slate-100 rounded-xl border border-slate-200 px-4 text-sm">
              <div className="flex justify-between gap-3 py-4">
                <span className="text-slate-500">Contact format</span>
                <span className="font-semibold">VCF / vCard</span>
              </div>

              <div className="flex justify-between gap-3 py-4">
                <span className="text-slate-500">Contact name</span>
                <span className="text-right font-semibold">{fullName}</span>
              </div>

              <div className="flex justify-between gap-3 py-4">
                <span className="text-slate-500">Profile photo</span>
                <span className="font-semibold">
                  {profile.profileImage ? "Available" : "Not uploaded"}
                </span>
              </div>
            </div>

            <div className="mt-auto">
              <a
                href={`/api/business-vcard/${profile.id}`}
                className={primary}
              >
                <Download size={17} />
                Download Contact
              </a>
            </div>
          </section>
        </div>

        <div className="mt-8 flex items-start gap-3 rounded-2xl border border-blue-100 bg-blue-50 p-5">
          <Info size={20} className="shrink-0 text-blue-600" />

          <div>
            <p className="text-sm font-semibold text-blue-900">
              Connect wherever opportunity takes you.
            </p>

            <p className="mt-1 text-sm leading-6 text-blue-700">
              Your QR code and public link use the same profile address.
              Verify the live profile before distributing them.
            </p>
          </div>
        </div>

      </div>
    </main>
  );
}
