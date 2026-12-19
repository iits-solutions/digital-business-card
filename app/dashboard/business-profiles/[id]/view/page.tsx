import CompactTemplate from "./templates/CompactTemplate";
import { templates } from "./templates";
import CorporateTemplate from "./templates/CorporateTemplate";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import Link from "next/link";

import {
  ArrowLeft,
  Pencil,
  LayoutTemplate,
  Share2,
} from "lucide-react";

export default async function ProfessionalProfileView({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ template?: string }>;
}) {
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

  const { id } = await params;
  const { template } = await searchParams;

  const profile = await prisma.businessProfile.findFirst({
    where: {
      id,
      userId: user.id,
    },
  });

  if (!profile) {
    return (
      <div className="p-8 text-slate-900">
        <h1 className="text-2xl font-bold">
          Professional Profile not found
        </h1>

        <Link
          href="/dashboard/business-profiles"
          className="mt-4 inline-block text-sm font-semibold text-blue-600"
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

  const selectedTemplate = template || profile.templateId;

  const Template = Object.prototype.hasOwnProperty.call(
    templates,
    selectedTemplate
  )
    ? templates[selectedTemplate as keyof typeof templates]
    : CorporateTemplate;

  const base = `/dashboard/business-profiles/${profile.id}`;

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">

      <div className="border-b border-slate-200 bg-white px-5 py-6 md:px-10">

        <Link
          href="/dashboard/business-profiles"
          className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-blue-600"
        >
          <ArrowLeft size={17} />
          Back to Professional Profiles
        </Link>

        <div className="flex flex-wrap items-center justify-between gap-5">

          <div>
            <h1 className="text-2xl font-bold tracking-tight md:text-3xl">
              Professional Card Preview
            </h1>

            <p className="mt-2 text-sm text-slate-500">
              Preview your professional digital business card.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">

            <Link
              href={base}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold hover:bg-slate-50"
            >
              <Pencil size={16} />
              Edit Profile
            </Link>

            <Link
              href={`${base}/templates`}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold hover:bg-slate-50"
            >
              <LayoutTemplate size={16} />
              Templates
            </Link>

            <Link
              href={`${base}/sharing`}
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white hover:bg-blue-700"
            >
              <Share2 size={16} />
              Sharing
            </Link>

          </div>
        </div>
      </div>

      {selectedTemplate === "compact-mobile-card" ? (
        <CompactTemplate
          profile={profile}
          fullName={fullName}
          preview
        />
      ) : (
        <Template
          profile={profile}
          fullName={fullName}
        />
      )}

    </main>
  );
}
