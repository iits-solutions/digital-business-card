import Link from "next/link";
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import CopyLinkButton from "@/app/components/sharing/CopyLinkButton";
import ActivateNFCButton from "@/app/components/sharing/ActivateNFCButton";
import {
  ArrowLeft,
  ArrowUpRight,
  Nfc,
  Smartphone,
  CreditCard,
  Building2,
  MapPin,
  ShieldCheck,
  Info,
  Globe,
  Eye,
} from "lucide-react";

export default async function BusinessProfileNFCPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const session = await getServerSession(authOptions);

  if (!session?.user?.email) redirect("/login");

  const { id } = await params;

  const user = await prisma.user.findUnique({
    where: { email: session.user.email },
    include: { nfcCards: true },
  });

  if (!user) redirect("/login");

  const profile = await prisma.businessProfile.findFirst({
    where: { id, userId: user.id },
  });

  if (!profile) {
    return (
      <div className="p-10 text-slate-900">
        <h1 className="text-xl font-bold">Profile not found</h1>
        <Link
          href="/dashboard/business-profiles"
          className="mt-4 inline-block text-blue-600"
        >
          Back to Professional Profiles
        </Link>
      </div>
    );
  }

  const now = new Date();

  const assignedCards = user.nfcCards.filter(
    (card) => card.activeBusinessProfileId === profile.id
  );

  const eligibleCards = user.nfcCards.filter(
    (card) =>
      card.status === "ACTIVE" &&
      (!card.expiresAt || card.expiresAt > now)
  );

  const activeCards = assignedCards.filter(
    (card) =>
      card.status === "ACTIVE" &&
      (!card.expiresAt || card.expiresAt > now)
  );

  const canActivate =
    eligibleCards.length === 1 &&
    eligibleCards[0].activeBusinessProfileId !== profile.id;

  const fullName =
    profile.displayName ||
    [profile.firstName, profile.middleName, profile.lastName]
      .filter(Boolean)
      .join(" ");

  const publicUrl =
    `https://www.ilinq.team/p/${encodeURIComponent(profile.slug)}`;

  const base = `/dashboard/business-profiles/${profile.id}`;

  const formatDate = (date: Date | null) =>
    date
      ? date.toLocaleDateString("en-GB")
      : "Not recorded";

  const panel =
    "rounded-2xl border border-slate-200 bg-white p-6 shadow-sm";

  const secondaryButton =
    "inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50";

  return (
    <main className="min-h-screen bg-slate-50 p-5 text-slate-900 md:p-8 lg:p-10">
      <div className="mx-auto max-w-7xl">

        <Link
          href={`${base}/sharing`}
          className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-blue-600"
        >
          <ArrowLeft size={16} />
          Back to Sharing Center
        </Link>

        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">
              Professional NFC
            </h1>
            <p className="mt-2 text-sm text-slate-500">
              Manage NFC connectivity for your professional identity.
            </p>
          </div>

          <Link href={`${base}/view`} className={secondaryButton}>
            <Eye size={16} />
            Preview My Card
          </Link>
        </div>

        <section className="relative mb-8 overflow-hidden rounded-3xl bg-gradient-to-br from-blue-700 to-blue-600 p-8 text-white lg:p-10">

          <div className="pointer-events-none absolute -right-20 -top-28 h-80 w-80 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -bottom-32 right-20 h-96 w-96 rounded-full border border-white/10" />

          <div className="relative grid items-center gap-8 md:grid-cols-2">
            <div>
              <div className="mb-5 inline-flex rounded-2xl bg-white/15 p-4">
                <Nfc size={28} />
              </div>

              <p className="text-xs font-semibold uppercase tracking-widest text-blue-200">
                Contactless networking
              </p>

              <h2 className="mt-3 text-3xl font-bold leading-tight lg:text-4xl">
                One tap.
                <br />
                A lasting connection.
              </h2>

              <p className="mt-4 max-w-lg text-sm leading-7 text-blue-100">
                Connect your NFC card to your professional
                identity and share your business information
                with compatible smartphones.
              </p>
            </div>

            <div className="mx-auto w-full max-w-sm rounded-3xl border border-white/20 bg-slate-950 p-7 shadow-2xl">
              <div className="flex items-center justify-between">
                <span className="text-lg font-bold">
                  iLinq<span className="text-blue-400">.Team</span>
                </span>
                <Nfc size={28} className="text-blue-400" />
              </div>

              <div className="mt-10">
                <p className="text-xs uppercase tracking-widest text-slate-400">
                  Professional identity
                </p>
                <p className="mt-2 text-xl font-bold">{fullName}</p>
                <p className="mt-1 text-sm text-slate-400">
                  {profile.companyName}
                </p>
              </div>

              <div className="mt-6 flex items-center gap-2 text-xs text-blue-300">
                <CreditCard size={16} />
                NFC digital business card
              </div>
            </div>
          </div>
        </section>

        <div className="mb-8 grid gap-4 sm:grid-cols-3">
          {[
            {
              label: "Assigned Cards",
              value: assignedCards.length,
            },
            {
              label: "Active Assignments",
              value: activeCards.length,
            },
            {
              label: "Eligible NFC Cards",
              value: eligibleCards.length,
            },
          ].map((item) => (
            <div key={item.label} className={panel}>
              <p className="text-sm text-slate-500">{item.label}</p>
              <p className="mt-2 text-3xl font-bold text-blue-600">
                {item.value}
              </p>
            </div>
          ))}
        </div>

        <div className="grid items-start gap-6 lg:grid-cols-2">

          <section className={panel}>
            <div className="mb-5 inline-flex rounded-xl bg-blue-50 p-3 text-blue-600">
              <CreditCard size={22} />
            </div>

            <h2 className="text-xl font-bold">NFC Card Information</h2>

            <p className="mt-2 text-sm text-slate-500">
              Cards currently assigned to this professional profile.
            </p>

            {assignedCards.length === 0 ? (
              <div className="mt-6 rounded-xl bg-slate-50 p-6 text-center">
                <CreditCard
                  size={32}
                  className="mx-auto mb-3 text-slate-400"
                />
                <p className="font-semibold">No NFC card assigned</p>
                <p className="mt-2 text-sm text-slate-500">
                  Activate an eligible NFC card to connect this profile.
                </p>
              </div>
            ) : (
              <div className="mt-6 space-y-4">
                {assignedCards.map((card, index) => {
                  const expired =
                    !!card.expiresAt && card.expiresAt <= now;

                  const rows = [
                    ["Assignment", "Assigned"],
                    ["Card status", expired ? "EXPIRED" : card.status],
                    ["Card type", card.type],
                    ["Membership", card.plan],
                    ["Billing cycle", card.billingCycle],
                    ["Expiry date", card.expiresAt
                      ? formatDate(card.expiresAt)
                      : "No expiry recorded"],
                    ["Last used", formatDate(card.lastUsedAt)],
                  ];

                  return (
                    <div
                      key={card.id}
                      className="overflow-hidden rounded-xl border border-slate-200"
                    >
                      <div className="bg-slate-50 px-4 py-3 text-sm font-semibold">
                        NFC Card {index + 1}
                      </div>

                      {rows.map(([label, value]) => (
                        <div
                          key={label}
                          className="flex items-center justify-between gap-4 border-t border-slate-100 px-4 py-3 text-sm"
                        >
                          <span className="text-slate-500">{label}</span>
                          <span className="text-right font-semibold">
                            {value}
                          </span>
                        </div>
                      ))}
                    </div>
                  );
                })}
              </div>
            )}

            <div className="mt-6">
              {canActivate ? (
                <>
                  <p className="mb-4 text-sm leading-6 text-amber-700">
                    Activating this profile will change the
                    professional profile associated with your
                    eligible NFC card.
                  </p>
                  <ActivateNFCButton profileId={profile.id} />
                </>
              ) : activeCards.length > 0 ? (
                <div className="flex items-center gap-2 rounded-xl bg-emerald-50 p-4 text-sm font-semibold text-emerald-700">
                  <ShieldCheck size={20} />
                  This profile has an active NFC assignment.
                </div>
              ) : (
                <div className="rounded-xl bg-slate-50 p-4 text-sm text-slate-600">
                  {eligibleCards.length > 1
                    ? "Multiple eligible NFC cards found. Individual card selection is required."
                    : "No eligible active NFC card is available."}
                </div>
              )}
            </div>
          </section>

          <div className="space-y-6">

            <section className={panel}>
              <div className="mb-5 inline-flex rounded-xl bg-blue-50 p-3 text-blue-600">
                <Globe size={22} />
              </div>

              <h2 className="text-xl font-bold">
                Connected Professional Identity
              </h2>

              <div className="mt-5 rounded-xl bg-slate-50 p-4">
                <p className="font-bold">{fullName}</p>
                <p className="mt-1 text-sm text-slate-500">
                  {profile.jobTitle}
                </p>

                <p className="mt-3 flex items-center gap-2 text-sm text-slate-600">
                  <Building2 size={16} className="text-blue-600" />
                  {profile.companyName}
                </p>

                <p className="mt-2 flex items-center gap-2 text-sm text-slate-600">
                  <MapPin size={16} className="text-blue-600" />
                  {profile.city}, {profile.country}
                </p>
              </div>

              <p className="mb-2 mt-6 text-sm font-semibold">
                Public Profile Address
              </p>

              <div className="break-all rounded-xl bg-blue-50 p-4 text-sm text-blue-700">
                {publicUrl}
              </div>

              <div className="mt-4 flex flex-wrap gap-3">
                <a
                  href={`/p/${encodeURIComponent(profile.slug)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white hover:bg-blue-700"
                >
                  Open Public Profile
                  <ArrowUpRight size={16} />
                </a>

                <CopyLinkButton url={publicUrl} />
              </div>
            </section>

            <section className={panel}>
              <h2 className="text-xl font-bold">
                How to Use Your NFC Card
              </h2>

              <div className="mt-6 space-y-6">
                {[
                  {
                    icon: CreditCard,
                    title: "Connect your card",
                    description:
                      "Associate an eligible NFC card with this professional profile.",
                  },
                  {
                    icon: Smartphone,
                    title: "Tap a compatible smartphone",
                    description:
                      "Hold your correctly programmed NFC card near the phone's NFC reading area.",
                  },
                  {
                    icon: Globe,
                    title: "Open your digital identity",
                    description:
                      "Follow the notification to open your profile when the card is correctly configured.",
                  },
                ].map((item) => (
                  <div key={item.title} className="flex gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                      <item.icon size={21} />
                    </div>
                    <div>
                      <p className="text-sm font-semibold">{item.title}</p>
                      <p className="mt-1 text-sm leading-6 text-slate-500">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

          </div>
        </div>

        <div className="mt-8 flex gap-3 rounded-2xl border border-blue-100 bg-blue-50 p-5 text-blue-800">
          <Info size={20} className="mt-1 shrink-0" />

          <div>
            <p className="text-sm font-semibold">
              Your NFC card, your connected identity.
            </p>

            <p className="mt-2 text-sm leading-6">
              Profile activation changes the server-side card
              association. It does not physically program an NFC card.
              Verify the programmed destination before sharing.
            </p>

            {!profile.isPublished && (
              <p className="mt-2 text-sm text-amber-800">
                This profile is marked as unpublished.
                Do not treat this status as a privacy setting.
              </p>
            )}
          </div>
        </div>

      </div>
    </main>
  );
}
