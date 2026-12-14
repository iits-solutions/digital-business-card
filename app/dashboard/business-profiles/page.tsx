import Link from "next/link";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import {
  Briefcase,
  Plus,
  Building2,
  MapPin,
  Eye,
  Pencil,
  LayoutTemplate,
  Share2,
  Globe,
  ArrowRight,
} from "lucide-react";

export default async function BusinessProfilesPage() {
  const session = await getServerSession(authOptions);

  if (!session?.user?.email) {
    redirect("/login");
  }

  const user = await prisma.user.findUnique({
    where: {
      email: session.user.email,
    },
    include: {
      businessProfiles: {
        orderBy: {
          createdAt: "desc",
        },
      },
    },
  });

  const profiles = user?.businessProfiles ?? [];
  const published = profiles.filter((p) => p.isPublished).length;
  const totalViews = profiles.reduce(
    (total, p) => total + p.profileViews,
    0
  );

  const basePath = "/dashboard/business-profiles";

  const actionClass =
    "inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-3 py-2.5 text-sm font-medium text-slate-700 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600";

  return (
    <div className="min-h-screen bg-slate-50 p-5 text-slate-900 md:p-8 lg:p-10">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            Professional Profiles
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Create and manage your professional identities.
          </p>
        </div>

        <Link
          href={`${basePath}/new`}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
        >
          <Plus size={18} />
          Create Professional Profile
        </Link>
      </div>

      <div className="relative mb-8 overflow-hidden rounded-3xl bg-gradient-to-br from-blue-600 to-blue-800 p-7 text-white md:p-9">
        <div className="absolute -right-12 -top-20 h-72 w-72 rounded-full border border-white/10" />
        <div className="absolute -bottom-32 right-16 h-80 w-80 rounded-full border border-white/10" />

        <div className="relative flex items-center justify-between gap-6">
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1.5 text-xs font-medium">
              <Briefcase size={14} />
              Your Professional Identity
            </span>

            <h2 className="mt-4 text-2xl font-bold md:text-3xl">
              One account. Multiple identities.
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-blue-100 md:text-base">
              Create dedicated digital business cards for your
              companies, professional roles and business ventures.
              Share the right identity with the right people.
            </p>

            <Link
              href={`${basePath}/new`}
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-blue-700 transition hover:bg-blue-50"
            >
              Create a Profile
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="hidden h-32 w-32 shrink-0 items-center justify-center rounded-3xl border border-white/20 bg-white/10 lg:flex">
            <Briefcase size={60} strokeWidth={1.3} />
          </div>
        </div>
      </div>

      <div className="mb-8 grid gap-4 sm:grid-cols-3">
        {[
          {
            label: "Total Profiles",
            value: profiles.length,
            icon: Briefcase,
            color: "bg-blue-50 text-blue-600",
          },
          {
            label: "Published Profiles",
            value: published,
            icon: Globe,
            color: "bg-emerald-50 text-emerald-600",
          },
          {
            label: "Total Profile Views",
            value: totalViews,
            icon: Eye,
            color: "bg-violet-50 text-violet-600",
          },
        ].map((stat) => (
          <div
            key={stat.label}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <div className="flex items-center gap-4">
              <div
                className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${stat.color}`}
              >
                <stat.icon size={22} />
              </div>

              <div>
                <p className="text-sm text-slate-500">
                  {stat.label}
                </p>
                <p className="mt-1 text-2xl font-bold">
                  {stat.value.toLocaleString("en-GB")}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mb-5">
        <h2 className="text-xl font-bold">
          Your Professional Profiles
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Manage, customize and share your digital business cards.
        </p>
      </div>

      {profiles.length > 0 ? (
        <div className="grid gap-5 xl:grid-cols-2">
          {profiles.map((profile) => {
            const initials =
              profile.companyName
                .trim()
                .split(/\s+/)
                .slice(0, 2)
                .map((word) => word.charAt(0))
                .join("")
                .toUpperCase() || "BP";

            const name =
              profile.displayName ||
              [
                profile.firstName,
                profile.middleName,
                profile.lastName,
              ]
                .filter(Boolean)
                .join(" ");

            const location = [
              profile.city,
              profile.country,
            ]
              .filter(Boolean)
              .join(", ");

            return (
              <article
                key={profile.id}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md"
              >
                <div className="h-20 bg-gradient-to-r from-blue-600 to-blue-400" />

                <div className="px-5 pb-5">
                  <div className="-mt-8 mb-4 flex items-end justify-between gap-3">
                    <div className="relative flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border-4 border-white bg-blue-100 text-xl font-bold text-blue-700 shadow-sm">
                      {initials}
                    </div>

                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        profile.isPublished
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {profile.isPublished
                        ? "Published"
                        : "Unpublished"}
                    </span>
                  </div>

                  <h3 className="break-words text-xl font-bold">
                    {profile.companyName}
                  </h3>

                  <p className="mt-1 break-words text-sm font-medium text-slate-700">
                    {name}
                  </p>

                  <p className="mt-1 break-words text-sm text-slate-500">
                    {profile.jobTitle}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs text-slate-500">
                    {location && (
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin size={15} />
                        {location}
                      </span>
                    )}

                    <span className="inline-flex items-center gap-1.5">
                      <Eye size={15} />
                      {profile.profileViews} views
                    </span>

                    <span className="inline-flex items-center gap-1.5">
                      <span
                        className={`h-2 w-2 rounded-full ${
                          profile.active
                            ? "bg-emerald-500"
                            : "bg-slate-400"
                        }`}
                      />
                      {profile.active ? "Active" : "Inactive"}
                    </span>
                  </div>

                  <div className="mt-5 grid grid-cols-2 gap-2 border-t border-slate-100 pt-5 sm:grid-cols-4">
                    <Link
                      href={`${basePath}/${profile.id}`}
                      className={actionClass}
                    >
                      <Pencil size={15} />
                      Edit
                    </Link>

                    <Link
                      href={`${basePath}/${profile.id}/view`}
                      className={actionClass}
                    >
                      <Eye size={16} />
                      View
                    </Link>

                    <Link
                      href={`${basePath}/${profile.id}/templates`}
                      className={actionClass}
                    >
                      <LayoutTemplate size={15} />
                      Template
                    </Link>

                    <Link
                      href={`${basePath}/${profile.id}/sharing`}
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-3 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700"
                    >
                      <Share2 size={15} />
                      Sharing
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="rounded-3xl border border-slate-200 bg-white px-6 py-16 text-center shadow-sm">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-blue-50 text-blue-600">
            <Building2 size={36} strokeWidth={1.5} />
          </div>

          <h3 className="mt-6 text-xl font-bold">
            No professional profiles yet
          </h3>

          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-slate-500">
            Create your first professional profile and build a
            dedicated digital business card for your company or
            professional role.
          </p>

          <Link
            href={`${basePath}/new`}
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            <Plus size={18} />
            Create Professional Profile
          </Link>
        </div>
      )}
    </div>
  );
}
