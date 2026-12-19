import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";

import {
  ArrowLeft,
  ArrowRight,
  Eye,
  CheckCircle,
  LayoutTemplate,
  Building2,
  Smartphone,
  ContactRound,
  Phone,
  Mail,
  Globe,
  MessageCircle,
  Check,
  Info,
} from "lucide-react";

const templates = [
  {
    id: "professional-corporate",
    name: "Professional Corporate",
    category: "EXECUTIVE COLLECTION",
    description:
      "A refined corporate identity with a premium banner, company branding and a spacious professional layout.",
    features: [
      "Executive presentation",
      "Company logo and branding",
      "Detailed contact information",
    ],
    icon: Building2,
  },
  {
    id: "classic-business-card",
    name: "Classic Business Card",
    category: "SIGNATURE COLLECTION",
    description:
      "An elegant and personal digital business card with a centered photograph and effortless contact options.",
    features: [
      "Elegant centered layout",
      "Circular profile photograph",
      "Quick contact shortcuts",
    ],
    icon: ContactRound,
  },
  {
    id: "compact-mobile-card",
    name: "Compact Mobile Card",
    category: "MODERN COLLECTION",
    description:
      "A contemporary mobile-first identity designed for quick connections and exchanging contact information.",
    features: [
      "Compact mobile-first design",
      "Exchange Information form",
      "Interactive contact tiles",
    ],
    icon: Smartphone,
  },
];

async function getCurrentUserId() {
  const session = await getServerSession(authOptions);

  if (!session?.user?.email) {
    redirect("/login");
  }

  const user = await prisma.user.findUnique({
    where: {
      email: session.user.email,
    },
    select: {
      id: true,
    },
  });

  if (!user) {
    redirect("/login");
  }

  return user.id;
}

function TemplateArtwork({
  templateId,
}: {
  templateId: string;
}) {
  const corporate = templateId === "professional-corporate";
  const classic = templateId === "classic-business-card";

  return (
    <div
      aria-hidden="true"
      className="flex min-h-[420px] items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-slate-100 to-blue-50 p-5"
    >
      {corporate ? (
        <div className="w-full max-w-[260px] overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl">

          <div className="relative h-24 overflow-hidden bg-gradient-to-br from-slate-950 to-blue-800 p-3">

            <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full border border-white/10" />

            <div className="relative flex items-center gap-2 text-white">
              <Building2 size={15} />
              <span className="text-[8px] font-semibold">
                STUDIO & COMPANY
              </span>
            </div>

          </div>

          <div className="relative px-4 pb-4">

            <div className="-mt-7 mb-3 flex h-14 w-14 items-center justify-center rounded-xl border-4 border-white bg-blue-100 text-lg font-bold text-blue-700 shadow">
              AM
            </div>

            <p className="text-[7px] font-bold tracking-wider text-blue-600">
              PROFESSIONAL BUSINESS CARD
            </p>

            <p className="mt-1 text-lg font-bold text-slate-900">
              Alex Morgan
            </p>

            <p className="text-[10px] text-slate-500">
              Managing Director
            </p>

            <div className="mt-3 grid grid-cols-2 gap-2">

              <div className="rounded-md bg-blue-600 py-2 text-center text-[8px] font-semibold text-white">
                Save Contact
              </div>

              <div className="rounded-md border border-slate-200 py-2 text-center text-[8px] font-semibold text-slate-700">
                Contact Me
              </div>

            </div>

            <div className="mt-4 space-y-2">
              {[Phone, Mail, Globe].map((Icon, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 rounded-md border border-slate-100 p-2"
                >
                  <Icon size={11} className="text-blue-600" />

                  <div className="h-1.5 w-24 rounded-full bg-slate-200" />
                </div>
              ))}
            </div>

          </div>
        </div>

      ) : classic ? (

        <div className="w-full max-w-[205px] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl">

          <div className="h-20 bg-gradient-to-br from-blue-700 via-blue-600 to-blue-300 p-3 text-[10px] font-bold text-white">
            iLinq.Team
          </div>

          <div className="relative px-4 pb-5 text-center">

            <div className="mx-auto -mt-8 mb-3 flex h-16 w-16 items-center justify-center rounded-full border-4 border-white bg-blue-100 text-xl font-bold text-blue-700 shadow">
              AM
            </div>

            <p className="text-[7px] font-bold tracking-wider text-blue-600">
              DIGITAL BUSINESS CARD
            </p>

            <p className="mt-2 text-base font-bold text-slate-900">
              Alex Morgan
            </p>

            <p className="mt-1 text-[10px] text-slate-500">
              Creative Director
            </p>

            <div className="mt-4 rounded-full bg-blue-600 py-2.5 text-[9px] font-semibold text-white">
              Save Contact
            </div>

            <div className="mt-4 flex justify-center gap-3">
              {[Phone, Mail, MessageCircle, Globe].map((Icon, index) => (
                <div
                  key={index}
                  className="flex h-7 w-7 items-center justify-center rounded-full bg-blue-50 text-blue-600"
                >
                  <Icon size={13} />
                </div>
              ))}
            </div>

            <div className="mt-4 space-y-2 rounded-lg border border-slate-100 p-3">
              <div className="h-1.5 w-full rounded-full bg-slate-200" />
              <div className="h-1.5 w-3/4 rounded-full bg-slate-200" />
              <div className="h-1.5 w-5/6 rounded-full bg-slate-200" />
            </div>

          </div>
        </div>

      ) : (

        <div className="w-full max-w-[185px] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl">

          <div className="bg-gradient-to-br from-slate-950 to-blue-950 p-3 text-white">

            <div className="flex items-center justify-between">
              <span className="text-[9px] font-bold">
                iLinq.Team
              </span>

              <span className="rounded-full bg-white/10 px-2 py-1 text-[6px]">
                DIGITAL ID
              </span>
            </div>

            <div className="mt-5 flex items-center gap-2">

              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-blue-600 text-sm font-bold">
                AM
              </div>

              <div>
                <p className="text-[11px] font-bold">
                  Alex Morgan
                </p>

                <p className="mt-1 text-[8px] text-blue-200">
                  Entrepreneur
                </p>
              </div>

            </div>

            <div className="mt-3 flex items-center gap-2 rounded-lg bg-white/10 p-2">
              <Building2 size={12} />
              <span className="text-[8px]">
                Morgan Studio
              </span>
            </div>

          </div>

          <div className="space-y-2 p-3">

            <div className="rounded-md bg-blue-600 py-2 text-center text-[8px] font-semibold text-white">
              Save Contact
            </div>

            <div className="rounded-md border border-blue-100 bg-blue-50 py-2 text-center text-[8px] font-semibold text-blue-700">
              Exchange Information
            </div>

            <div className="grid grid-cols-2 gap-2 pt-2">

              {[Phone, Mail, MessageCircle, Globe].map((Icon, index) => (
                <div
                  key={index}
                  className="flex h-10 items-center justify-center rounded-lg border border-slate-100 bg-slate-50 text-blue-600"
                >
                  <Icon size={15} />
                </div>
              ))}

            </div>

          </div>

          <div className="bg-slate-950 py-3 text-center text-[8px] font-semibold text-white">
            Powered by iLinq.Team
          </div>

        </div>

      )}
    </div>
  );
}

export default async function TemplateGalleryPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {

  const { id } = await params;
  const userId = await getCurrentUserId();

  const profile = await prisma.businessProfile.findFirst({
    where: {
      id,
      userId,
    },
    select: {
      id: true,
      companyName: true,
      templateId: true,
    },
  });

  if (!profile) {
    return (
      <div className="min-h-screen bg-slate-50 p-8 text-slate-900">
        <h1 className="text-xl font-bold">
          Professional Profile not found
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

  async function applyTemplate(formData: FormData) {
    "use server";

    const currentUserId = await getCurrentUserId();

    const templateId = String(
      formData.get("templateId") || ""
    );

    if (!templates.some((item) => item.id === templateId)) {
      throw new Error("Invalid template selection.");
    }

    const result = await prisma.businessProfile.updateMany({
      where: {
        id,
        userId: currentUserId,
      },
      data: {
        templateId,
      },
    });

    if (result.count !== 1) {
      throw new Error("Profile not found or access denied.");
    }

    revalidatePath(
      `/dashboard/business-profiles/${id}/templates`
    );

    revalidatePath(
      `/dashboard/business-profiles/${id}/view`
    );

    revalidatePath("/dashboard/business-profiles");
  }

  const currentTemplate = templates.find(
    (item) => item.id === profile.templateId
  );

  return (
    <main className="min-h-screen bg-slate-50 px-5 py-8 text-slate-900 md:px-8 lg:px-10">

      <div className="mx-auto max-w-7xl">

        <Link
          href="/dashboard/business-profiles"
          className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-blue-600"
        >
          <ArrowLeft size={17} />
          Back to Professional Profiles
        </Link>

        <div className="mb-8">

          <h1 className="text-3xl font-bold tracking-tight">
            Template Gallery
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Choose the perfect digital identity for {profile.companyName}.
          </p>

        </div>

        {/* Gallery introduction */}

        <section className="relative mb-8 overflow-hidden rounded-3xl bg-gradient-to-br from-blue-700 to-blue-600 p-7 text-white md:p-10">

          <div className="absolute -right-20 -top-32 h-96 w-96 rounded-full border border-white/15" />

          <div className="absolute -bottom-40 right-20 h-96 w-96 rounded-full border border-white/10" />

          <div className="relative">

            <div className="mb-5 inline-flex rounded-2xl bg-white/15 p-3">
              <LayoutTemplate size={27} />
            </div>

            <p className="mb-3 text-xs font-semibold tracking-widest text-blue-200">
              THE ILINQ COLLECTION
            </p>

            <h2 className="max-w-xl text-3xl font-bold leading-tight md:text-4xl">
              Your identity.
              <br />
              Your signature style.
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-7 text-blue-100">
              Discover three carefully crafted designs. Preview each
              template with your own professional information before
              choosing the one that represents you best.
            </p>

            <div className="mt-6 inline-flex flex-wrap items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-sm">

              <CheckCircle size={18} />

              Current template:

              <strong>
                {currentTemplate?.name || "Custom selection"}
              </strong>

            </div>

          </div>

        </section>

        <div className="mb-5 flex items-center justify-between gap-4">

          <h2 className="text-xl font-bold">
            Explore Templates
          </h2>

          <span className="text-sm text-slate-500">
            3 available designs
          </span>

        </div>

        {/* Template collection */}

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">

          {templates.map((template) => {

            const selected =
              profile.templateId === template.id;

            const Icon = template.icon;

            return (
              <article
                key={template.id}
                className={`flex flex-col rounded-3xl border bg-white p-4 shadow-sm transition ${
                  selected
                    ? "border-blue-500 ring-2 ring-blue-100"
                    : "border-slate-200 hover:border-blue-200 hover:shadow-md"
                }`}
              >

                <div className="relative">

                  <TemplateArtwork templateId={template.id} />

                  {selected && (
                    <span className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-blue-600 px-3 py-1.5 text-[10px] font-semibold text-white shadow">

                      <Check size={13} />

                      Current Template

                    </span>
                  )}

                </div>

                <div className="flex flex-1 flex-col px-2 pb-2 pt-6">

                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                    <Icon size={22} />
                  </div>

                  <p className="text-[10px] font-bold tracking-widest text-blue-600">
                    {template.category}
                  </p>

                  <h3 className="mt-2 text-xl font-bold">
                    {template.name}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-slate-500">
                    {template.description}
                  </p>

                  <div className="my-6 space-y-3">

                    {template.features.map((feature) => (
                      <div
                        key={feature}
                        className="flex items-center gap-2 text-xs font-medium text-slate-600"
                      >
                        <CheckCircle
                          size={16}
                          className="shrink-0 text-blue-600"
                        />

                        {feature}
                      </div>
                    ))}

                  </div>

                  <div className="mt-auto grid grid-cols-2 gap-3 border-t border-slate-100 pt-5">

                    <Link
                      href={`/dashboard/business-profiles/${id}/view?template=${template.id}`}
                      className="flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-slate-200 px-3 py-3 text-xs font-semibold text-slate-700 hover:border-blue-200 hover:bg-blue-50"
                    >
                      <Eye size={16} />
                      View
                    </Link>

                    {selected ? (

                      <div className="flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-blue-50 px-3 py-3 text-xs font-semibold text-blue-700">

                        <CheckCircle size={16} />

                        Selected

                      </div>

                    ) : (

                      <form action={applyTemplate}>

                        <input
                          type="hidden"
                          name="templateId"
                          value={template.id}
                        />

                        <button
                          type="submit"
                          className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-3 py-3 text-xs font-semibold text-white hover:bg-blue-700"
                        >
                          Apply
                          <ArrowRight size={15} />
                        </button>

                      </form>

                    )}

                  </div>

                </div>

              </article>
            );
          })}

        </div>

        <div className="mt-8 flex items-start gap-3 rounded-2xl border border-blue-100 bg-blue-50 p-5">

          <Info
            size={21}
            className="mt-0.5 shrink-0 text-blue-600"
          />

          <div>

            <p className="text-sm font-semibold text-blue-900">
              Change your style, not your information.
            </p>

            <p className="mt-1 text-sm leading-6 text-blue-700">
              Switching templates changes the appearance of your
              digital business card without changing your saved
              contact information or profile address.
              Viewing a template does not apply it.
            </p>

          </div>

        </div>

      </div>

    </main>
  );
}
