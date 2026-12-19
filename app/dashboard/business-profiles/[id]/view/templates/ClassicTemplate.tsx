import type { BusinessProfile } from "@prisma/client";

import {
  Phone,
  Mail,
  Globe,
  MapPin,
  UserPlus,
  ArrowUpRight,
  MessageCircle,
  Link2,
  Building2,
} from "lucide-react";

interface Props {
  profile: BusinessProfile;
  fullName: string;
}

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

export default function ClassicTemplate({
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
    {
      label: "WhatsApp",
      url: whatsapp ? `https://wa.me/${whatsapp}` : null,
    },
  ].filter((item) => item.url);

  const phones = [
    { label: "Primary Phone", value: profile.primaryPhone },
    { label: "Secondary Phone", value: profile.secondaryPhone },
    { label: "Office Phone", value: profile.officePhone },
  ].filter((item) => item.value?.trim());

  const website = safeUrl(profile.website);

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-slate-100 px-4 py-10 text-slate-900 sm:px-6">

      <article className="mx-auto max-w-lg overflow-hidden rounded-[32px] border border-blue-100 bg-white shadow-xl">

        {/* Banner */}

        <div className="relative h-48 overflow-hidden bg-gradient-to-br from-blue-700 via-blue-600 to-cyan-400">

          {profile.backgroundImage && (
            <img
              src={profile.backgroundImage}
              alt="Profile background"
              className="absolute inset-0 h-full w-full object-cover"
            />
          )}

          <div className="absolute inset-0 bg-blue-950/10" />

          <div className="absolute -left-20 -top-32 h-80 w-80 rounded-full border border-white/20" />

          <div className="absolute -bottom-40 -right-16 h-96 w-96 rounded-full border border-white/20" />

          <div className="relative flex items-center justify-between gap-4 p-6">

            <span className="text-lg font-bold tracking-tight text-white">
              iLinq<span className="text-blue-200">.Team</span>
            </span>

            {profile.companyLogo ? (
              <img
                src={profile.companyLogo}
                alt={profile.companyName}
                className="h-12 w-12 rounded-xl bg-white object-contain p-1.5 shadow"
              />
            ) : (
              <div className="rounded-xl border border-white/20 bg-white/15 p-3 text-white">
                <Building2 size={21} />
              </div>
            )}

          </div>
        </div>

        {/* Profile identity */}

        <div className="relative px-6 pb-8 text-center sm:px-8">

          <div className="mx-auto -mt-16 mb-5 flex h-32 w-32 items-center justify-center overflow-hidden rounded-full border-[5px] border-white bg-blue-100 text-4xl font-bold text-blue-700 shadow-lg">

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

          <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.25em] text-blue-600">
            Digital Business Card
          </p>

          <h1 className="break-words text-3xl font-bold tracking-tight">
            {name}
          </h1>

          <p className="mt-2 text-sm font-medium text-blue-600">
            @{profile.slug}
          </p>

          <p className="mt-4 text-base font-semibold text-slate-800">
            {profile.jobTitle}
          </p>

          <p className="mt-1 text-sm text-slate-500">
            {profile.companyName}
          </p>

          {location && (
            <p className="mt-4 flex items-center justify-center gap-1.5 text-xs text-slate-500">
              <MapPin size={15} className="text-blue-600" />
              {location}
            </p>
          )}

          {profile.aboutMe && (
            <p className="mt-6 whitespace-pre-wrap break-words text-sm leading-7 text-slate-600">
              {profile.aboutMe}
            </p>
          )}

          {/* Save contact */}

          <a
            href={`/api/business-profiles/${profile.id}/vcard`}
            className="mt-7 flex w-full items-center justify-center gap-2 rounded-full bg-blue-600 px-6 py-4 text-sm font-semibold text-white shadow-md transition hover:bg-blue-700"
          >
            <UserPlus size={19} />
            Save Contact
          </a>

          {/* Quick contact buttons */}

          <div className="mt-6 flex flex-wrap justify-center gap-5">

            {profile.primaryPhone && (
              <a
                href={`tel:${profile.primaryPhone}`}
                className="group flex flex-col items-center gap-2"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-50 text-blue-600 transition group-hover:bg-blue-100">
                  <Phone size={21} />
                </span>
                <span className="text-xs font-medium text-slate-600">
                  Call
                </span>
              </a>
            )}

            {profile.email && (
              <a
                href={`mailto:${profile.email}`}
                className="group flex flex-col items-center gap-2"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-50 text-blue-600 transition group-hover:bg-blue-100">
                  <Mail size={21} />
                </span>
                <span className="text-xs font-medium text-slate-600">
                  Email
                </span>
              </a>
            )}

            {whatsapp && (
              <a
                href={`https://wa.me/${whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col items-center gap-2"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 transition group-hover:bg-emerald-100">
                  <MessageCircle size={21} />
                </span>
                <span className="text-xs font-medium text-slate-600">
                  WhatsApp
                </span>
              </a>
            )}

            {website && (
              <a
                href={website}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col items-center gap-2"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-50 text-blue-600 transition group-hover:bg-blue-100">
                  <Globe size={21} />
                </span>
                <span className="text-xs font-medium text-slate-600">
                  Website
                </span>
              </a>
            )}

          </div>
        </div>

        {/* Contact information */}

        <section className="border-t border-slate-100 px-6 py-7 sm:px-8">

          <h2 className="mb-5 text-lg font-bold">
            Contact Information
          </h2>

          <div className="overflow-hidden rounded-2xl border border-slate-200">

            {phones.map((phone) => (
              <a
                key={phone.label}
                href={`tel:${phone.value}`}
                className="flex items-center gap-3 border-b border-slate-100 p-4 hover:bg-blue-50"
              >
                <Phone size={19} className="shrink-0 text-blue-600" />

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

                <ArrowUpRight size={16} className="shrink-0 text-slate-400" />
              </a>
            ))}

            {profile.email && (
              <a
                href={`mailto:${profile.email}`}
                className="flex items-center gap-3 border-b border-slate-100 p-4 hover:bg-blue-50"
              >
                <Mail size={19} className="shrink-0 text-blue-600" />

                <div className="min-w-0 flex-1">
                  <p className="text-xs text-slate-500">
                    Email Address
                  </p>

                  <p className="mt-1 break-all text-sm font-semibold">
                    {profile.email}
                  </p>
                </div>

                <ArrowUpRight size={16} className="shrink-0 text-slate-400" />
              </a>
            )}

            {website && (
              <a
                href={website}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 border-b border-slate-100 p-4 hover:bg-blue-50"
              >
                <Globe size={19} className="shrink-0 text-blue-600" />

                <div className="min-w-0 flex-1">
                  <p className="text-xs text-slate-500">
                    Website
                  </p>

                  <p className="mt-1 break-all text-sm font-semibold">
                    {profile.website}
                  </p>
                </div>

                <ArrowUpRight size={16} className="shrink-0 text-slate-400" />
              </a>
            )}

            {profile.address && (
              <div className="flex items-center gap-3 p-4">

                <MapPin size={19} className="shrink-0 text-blue-600" />

                <div className="min-w-0">
                  <p className="text-xs text-slate-500">
                    Business Address
                  </p>

                  <p className="mt-1 break-words text-sm font-semibold">
                    {profile.address}
                  </p>

                  <p className="mt-1 text-xs text-slate-500">
                    {location}
                  </p>
                </div>

              </div>
            )}

          </div>
        </section>

        {/* Social links */}

        {socials.length > 0 && (
          <section className="border-t border-slate-100 px-6 py-7 sm:px-8">

            <h2 className="mb-5 text-lg font-bold">
              Connect With Me
            </h2>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">

              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.url!}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-4 min-h-[56px] text-sm font-semibold transition hover:border-blue-200 hover:bg-blue-50"
                >
                  {social.label === "WhatsApp" ? (
                    <MessageCircle size={18} className="shrink-0 text-emerald-600" />
                  ) : (
                    <Link2 size={18} className="shrink-0 text-blue-600" />
                  )}

                  <span className="flex-1">
                    {social.label}
                  </span>

                  <ArrowUpRight size={15} className="shrink-0 text-slate-400" />
                </a>
              ))}

            </div>
          </section>
        )}

        {/* Branding */}

        <footer className="border-t border-slate-100 bg-blue-50/60 px-6 py-8 text-center">

          <p className="text-xs text-slate-400">
            Powered by
          </p>

          <a
            href="https://ilinq.team"
            className="mt-2 inline-block text-xl font-bold tracking-tight text-slate-900"
          >
            iLinq<span className="text-blue-600">.Team</span>
          </a>

          <p className="mt-2 text-xs text-slate-500">
            Your identity. Your connections.
          </p>

        </footer>

      </article>
    </div>
  );
}
