import type { BusinessProfile } from "@prisma/client";

import {
  Briefcase,
  Building2,
  MapPin,
  Phone,
  Mail,
  Globe,
  UserPlus,
  ArrowUpRight,
  Link2,
  MessageCircle,
} from "lucide-react";

interface Props {
  profile: BusinessProfile;
  fullName: string;
}

function safeUrl(value?: string | null) {
  if (!value?.trim()) return null;

  try {
    const raw = value.trim();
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

export default function CorporateTemplate({
  profile,
  fullName,
}: Props) {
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
    {
      label: "WhatsApp",
      url: profile.whatsapp?.replace(/\D/g, "")
        ? `https://wa.me/${profile.whatsapp.replace(/\D/g, "").replace(/^00/, "")}`
        : null,
    },
  ].filter((item) => item.url);

  const phones = [
    { label: "Primary Phone", value: profile.primaryPhone },
    { label: "Secondary Phone", value: profile.secondaryPhone },
    { label: "Office Phone", value: profile.officePhone },
  ].filter((item) => item.value);

  return (
    <div className="min-h-screen bg-slate-100 px-4 py-8 text-slate-900 sm:px-6 md:py-12">

      <article className="mx-auto max-w-3xl overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl">

        {/* Corporate banner */}

        <div className="relative h-52 overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-blue-700 sm:h-64">

          {profile.backgroundImage && (
            <img
              src={profile.backgroundImage}
              alt="Company background"
              className="absolute inset-0 h-full w-full object-cover"
            />
          )}

          <div className="absolute inset-0 bg-slate-950/25" />

          <div className="absolute -right-20 -top-32 h-96 w-96 rounded-full border border-white/10" />
          <div className="absolute -bottom-48 right-16 h-96 w-96 rounded-full border border-white/10" />

          <div className="relative flex items-center justify-between gap-4 p-6 sm:p-8">

            <div className="flex items-center gap-3 text-white">

              {profile.companyLogo ? (
                <img
                  src={profile.companyLogo}
                  alt={profile.companyName}
                  className="h-14 w-14 rounded-xl bg-white object-contain p-2"
                />
              ) : (
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/20 bg-white/10">
                  <Building2 size={24} />
                </div>
              )}

              <div>
                <p className="text-xs uppercase tracking-widest text-blue-200">
                  Professional Identity
                </p>

                <p className="mt-1 text-lg font-semibold">
                  {profile.companyName}
                </p>
              </div>
            </div>

          </div>
        </div>

        {/* Professional identity */}

        <div className="relative px-6 pb-8 sm:px-10">

          <div className="-mt-16 mb-5 flex h-32 w-32 items-center justify-center overflow-hidden rounded-3xl border-[5px] border-white bg-blue-100 text-4xl font-bold text-blue-700 shadow-lg">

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

          <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-blue-600">
            Professional Business Card
          </p>

          <h1 className="break-words text-3xl font-bold tracking-tight sm:text-4xl">
            {name}
          </h1>

          <p className="mt-2 text-sm font-medium text-blue-600">
            @{profile.slug}
          </p>

          <div className="mt-5 space-y-3 text-sm text-slate-600">

            <div className="flex items-center gap-3">
              <Briefcase size={18} className="text-blue-600" />
              {profile.jobTitle}
            </div>

            <div className="flex items-center gap-3">
              <Building2 size={18} className="text-blue-600" />
              {profile.companyName}
            </div>

            {location && (
              <div className="flex items-center gap-3">
                <MapPin size={18} className="text-blue-600" />
                {location}
              </div>
            )}

          </div>

          {/* Primary actions */}

          <div className="mt-7 grid gap-3 sm:grid-cols-2">

            <a
              href={`/api/business-vcard/${profile.id}`}
              className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-4 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              <UserPlus size={19} />
              Save Contact
            </a>

            {profile.email && (
              <a
                href={`mailto:${profile.email}`}
                className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-4 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                <Mail size={19} />
                Contact Me
              </a>
            )}

          </div>

        </div>

        {/* About */}

        {profile.aboutMe && (
          <section className="border-t border-slate-100 px-6 py-7 sm:px-10">

            <h2 className="mb-4 text-lg font-bold">
              About Me
            </h2>

            <p className="whitespace-pre-wrap break-words text-sm leading-7 text-slate-600">
              {profile.aboutMe}
            </p>

          </section>
        )}

        {/* Contact information */}

        <section className="border-t border-slate-100 px-6 py-7 sm:px-10">

          <h2 className="mb-5 text-lg font-bold">
            Contact Information
          </h2>

          <div className="space-y-3">

            {phones.map((phone) => (
              <a
                key={phone.label}
                href={`tel:${phone.value}`}
                className="flex items-center gap-4 rounded-xl border border-slate-200 p-4 transition hover:border-blue-200 hover:bg-blue-50"
              >
                <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                  <Phone size={19} />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-xs text-slate-500">
                    {phone.label}
                  </p>
                  <p className="mt-1 break-words text-sm font-semibold">
                    {phone.value}
                    {phone.label === "Office Phone" && profile.extension
                      ? ` · Ext. ${profile.extension}`
                      : ""}
                  </p>
                </div>

                <ArrowUpRight size={17} className="shrink-0 text-slate-400" />

              </a>
            ))}

            {profile.email && (
              <a
                href={`mailto:${profile.email}`}
                className="flex items-center gap-4 rounded-xl border border-slate-200 p-4 hover:bg-blue-50"
              >
                <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                  <Mail size={19} />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-xs text-slate-500">Email Address</p>
                  <p className="mt-1 break-all text-sm font-semibold">
                    {profile.email}
                  </p>
                </div>

                <ArrowUpRight size={17} className="shrink-0 text-slate-400" />
              </a>
            )}

            {website && (
              <a
                href={website}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 rounded-xl border border-slate-200 p-4 hover:bg-blue-50"
              >
                <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                  <Globe size={19} />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-xs text-slate-500">Website</p>
                  <p className="mt-1 break-all text-sm font-semibold">
                    {profile.website}
                  </p>
                </div>

                <ArrowUpRight size={17} className="shrink-0 text-slate-400" />
              </a>
            )}

            {profile.address && (
              <div className="flex items-center gap-4 rounded-xl border border-slate-200 p-4">

                <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                  <MapPin size={19} />
                </div>

                <div className="min-w-0">
                  <p className="text-xs text-slate-500">Business Address</p>
                  <p className="mt-1 break-words text-sm font-semibold">
                    {profile.address}
                  </p>
                </div>

              </div>
            )}

          </div>

        </section>

        {/* Social platforms */}

        {socials.length > 0 && (
          <section className="border-t border-slate-100 px-6 py-7 sm:px-10">

            <h2 className="mb-5 text-lg font-bold">
              Connect With Me
            </h2>

            <div className="grid gap-3 sm:grid-cols-2">

              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.url!}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-xl border border-slate-200 p-4 text-sm font-semibold hover:border-blue-200 hover:bg-blue-50"
                >
                  {social.label === "WhatsApp" ? (
                    <MessageCircle size={19} className="text-emerald-600" />
                  ) : (
                    <Link2 size={19} className="text-blue-600" />
                  )}

                  <span className="flex-1">
                    {social.label}
                  </span>

                  <ArrowUpRight size={16} className="text-slate-400" />
                </a>
              ))}

            </div>

          </section>
        )}

        <footer className="border-t border-slate-200 bg-slate-50 px-6 py-7 text-center">

          <p className="text-xs text-slate-400">
            Powered by
          </p>

          <a
            href="https://ilinq.team"
            className="mt-1 inline-block text-xl font-bold tracking-tight text-slate-900"
          >
            iLinq<span className="text-blue-600">.Team</span>
          </a>

          <p className="mt-2 text-xs text-slate-500">
            Smart Digital Business Cards
          </p>

        </footer>

      </article>
    </div>
  );
}
