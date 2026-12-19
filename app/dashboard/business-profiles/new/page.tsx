import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  User,
  Briefcase,
  ContactRound,
  Link2,
  Info,
  Check,
} from "lucide-react";

import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
async function createBusinessProfile(formData: FormData) {
  "use server";

  const session =
  await getServerSession(authOptions);

if (!session?.user?.email) {
  redirect("/login");
}

const user =
  await prisma.user.findUnique({
    where: {
      email: session.user.email,
    },
  });

if (!user) {
  throw new Error("User not found");
}

  await prisma.businessProfile.create({
    data: {
      userId: user.id,
      firstName: String(formData.get("firstName")),
      lastName: String(formData.get("lastName")),

      companyName: String(formData.get("companyName")),
      jobTitle: String(formData.get("jobTitle")),

      primaryPhone: String(formData.get("primaryPhone")),
      email: String(formData.get("email")),

      city: String(formData.get("city")),
      country: String(formData.get("country")),

      slug: String(formData.get("slug")),

      
      },
  });
redirect("/dashboard/business-profiles");
}

const inputClass =
  "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10";

function Field({
  name,
  label,
  placeholder,
  type = "text",
}: {
  name: string;
  label: string;
  placeholder: string;
  type?: string;
}) {
  return (
    <div className="space-y-2">
      <label
        htmlFor={name}
        className="block text-sm font-semibold text-slate-700"
      >
        {label} <span className="text-blue-600">*</span>
      </label>
      <input
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        required
        className={inputClass}
      />
    </div>
  );
}

export default function NewBusinessProfilePage() {
  return (
    <main className="min-h-screen bg-slate-50 p-5 text-slate-900 md:p-8 lg:p-10">
      <div className="mx-auto max-w-6xl">

        <Link
          href="/dashboard/business-profiles"
          className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-blue-600"
        >
          <ArrowLeft size={17} />
          Back to Professional Profiles
        </Link>

        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight">
            Create Professional Profile
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Build a dedicated digital identity for your business or professional role.
          </p>
        </div>

        <div className="relative mb-8 overflow-hidden rounded-3xl bg-gradient-to-br from-blue-600 to-blue-900 p-7 text-white md:p-9">
          <div className="absolute -right-16 -top-24 h-80 w-80 rounded-full border border-white/10" />
          <div className="absolute -bottom-40 right-24 h-80 w-80 rounded-full border border-white/10" />

          <div className="relative flex items-center justify-between gap-6">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1.5 text-xs font-medium">
                <Briefcase size={14} />
                Your Professional Identity
              </span>

              <h2 className="mt-4 text-2xl font-bold md:text-3xl">
                Make every introduction count.
              </h2>

              <p className="mt-3 max-w-xl text-sm leading-7 text-blue-100">
                Create a professional profile that represents your business,
                your expertise and your personal brand.
              </p>
            </div>

            <div className="hidden h-24 w-24 shrink-0 items-center justify-center rounded-3xl border border-white/20 bg-white/10 md:flex">
              <ContactRound size={44} strokeWidth={1.5} />
            </div>
          </div>
        </div>

        <form action={createBusinessProfile} className="space-y-6">

          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
            <div className="mb-6 flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <User size={23} />
              </div>
              <div>
                <h2 className="text-lg font-bold">Personal Information</h2>
                <p className="mt-1 text-sm text-slate-500">
                  Tell us who this profile represents.
                </p>
              </div>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <Field name="firstName" label="First Name" placeholder="Enter first name" />
              <Field name="lastName" label="Last Name" placeholder="Enter last name" />
            </div>
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
            <div className="mb-6 flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <Briefcase size={23} />
              </div>
              <div>
                <h2 className="text-lg font-bold">Professional Information</h2>
                <p className="mt-1 text-sm text-slate-500">
                  Introduce your company and professional role.
                </p>
              </div>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <Field name="companyName" label="Company Name" placeholder="Enter company name" />
              <Field name="jobTitle" label="Job Title" placeholder="e.g. Managing Director" />
            </div>
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
            <div className="mb-6 flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <ContactRound size={23} />
              </div>
              <div>
                <h2 className="text-lg font-bold">Contact Information</h2>
                <p className="mt-1 text-sm text-slate-500">
                  Make it easy for people to connect with you.
                </p>
              </div>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <Field name="primaryPhone" label="Primary Phone" placeholder="+966 5X XXX XXXX" type="tel" />
              <Field name="email" label="Email Address" placeholder="name@company.com" type="email" />
              <Field name="city" label="City" placeholder="Enter city" />
              <Field name="country" label="Country" placeholder="Enter country" />
            </div>
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
            <div className="mb-6 flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <Link2 size={23} />
              </div>
              <div>
                <h2 className="text-lg font-bold">Digital Profile Address</h2>
                <p className="mt-1 text-sm text-slate-500">
                  Choose a unique identifier for your professional profile.
                </p>
              </div>
            </div>

            <Field
              name="slug"
              label="Profile Slug"
              placeholder="e.g. my-company"
            />

            <div className="mt-4 flex items-start gap-3 rounded-xl bg-blue-50 p-4 text-sm leading-6 text-blue-800">
              <Info size={19} className="mt-0.5 shrink-0" />
              Choose a short, memorable profile identifier.
              We recommend using lowercase letters, numbers and hyphens.
            </div>
          </section>

          <input type="hidden" name="active" value="true" />

          <div className="flex flex-col justify-between gap-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:flex-row sm:items-center">
            <div className="flex items-center gap-3 text-sm text-slate-500">
              <Check size={19} className="shrink-0 text-blue-600" />
              All fields marked with an asterisk are required.
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/dashboard/business-profiles"
                className="rounded-xl border border-slate-200 px-6 py-3 text-center text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
              >
                Cancel
              </Link>

              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
              >
                Save Professional Profile
                <ArrowRight size={17} />
              </button>
            </div>
          </div>

        </form>
      </div>
    </main>
  );
}
