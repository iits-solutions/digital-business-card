import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import ImageUploader from "@/app/components/ImageUploader";
async function updateProfessionalProfile(
  formData: FormData
) {
  "use server";

  const id = String(formData.get("id") || "");
  const userId = await getCurrentUserId();

  const existing = await prisma.businessProfile.findFirst({
    where: { id, userId },
  });

  if (!existing) {
    throw new Error("Profile not found or access denied");
  }

  await prisma.businessProfile.update({
    where: { id, userId },
    data: {
      firstName: String(formData.get("firstName")),
      middleName:
        String(formData.get("middleName")) || null,
      lastName: String(formData.get("lastName")),

      companyName: String(
        formData.get("companyName")
      ),
      displayName:
  String(formData.get("displayName")) || null,

address:
  String(formData.get("address")) || null,

facebook:
  String(formData.get("facebook")) || null,

pinterest:
  String(formData.get("pinterest")) || null,

bluesky:
  String(formData.get("bluesky")) || null,

snapchat:
  String(formData.get("snapchat")) || null,

googleReviews:
  String(formData.get("googleReviews")) || null,

blogger:
  String(formData.get("blogger")) || null,
      jobTitle: String(formData.get("jobTitle")),

      city: String(formData.get("city")),

      country: String(
        formData.get("country")
      ),

      primaryPhone: String(
        formData.get("primaryPhone")
      ),

      secondaryPhone:
        String(formData.get("secondaryPhone")) ||
        null,

      officePhone:
        String(formData.get("officePhone")) ||
        null,

      extension:
        String(formData.get("extension")) ||
        null,

      email: String(formData.get("email")),

      website:
        String(formData.get("website")) || null,

      aboutMe:
        String(formData.get("aboutMe")) || null,

      linkedin:
        String(formData.get("linkedin")) || null,

      github:
        String(formData.get("github")) || null,

      instagram:
        String(formData.get("instagram")) || null,

      youtube:
        String(formData.get("youtube")) || null,

      whatsapp:
        String(formData.get("whatsapp")) || null,

      twitter:
        String(formData.get("twitter")) || null,
      profileImage: String(formData.get("profileImageUrl") || "") || existing.profileImage,

      companyLogo: String(formData.get("companyLogoUrl") || "") || existing.companyLogo,

      backgroundImage: String(formData.get("backgroundImageUrl") || "") || existing.backgroundImage,  
    },
  });

  redirect("/dashboard/business-profiles");
}
import Link from "next/link";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import type { ReactNode } from "react";
import {
  ArrowLeft,
  Eye,
  User,
  Briefcase,
  ContactRound,
  Image as ImageIcon,
  FileText,
  Globe,
  Save,
} from "lucide-react";

async function getCurrentUserId() {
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

  return user.id;
}


const inputClass =
  "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10";

function Field({
  name,
  label,
  value,
  type = "text",
  required = false,
}: {
  name: string;
  label: string;
  value?: string | null;
  type?: string;
  required?: boolean;
}) {
  return (
    <div className="space-y-2">
      <label htmlFor={name} className="block text-sm font-semibold text-slate-700">
        {label}
        {required && <span className="ml-1 text-blue-600">*</span>}
      </label>

      <input
        id={name}
        name={name}
        type={type}
        defaultValue={value ?? ""}
        placeholder={label}
        required={required}
        className={inputClass}
      />
    </div>
  );
}

function Panel({
  title,
  description,
  icon,
  children,
}: {
  title: string;
  description: string;
  icon: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
      <div className="mb-6 flex items-center gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
          {icon}
        </div>
        <div>
          <h2 className="text-lg font-bold text-slate-900">{title}</h2>
          <p className="mt-1 text-sm text-slate-500">{description}</p>
        </div>
      </div>

      {children}
    </section>
  );
}

export default async function ProfileEditor({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const userId = await getCurrentUserId();

  const profile = await prisma.businessProfile.findFirst({
    where: { id, userId },
  });

  if (!profile) {
    return (
      <div className="p-8 text-slate-900">
        <h1 className="text-2xl font-bold">Profile not found</h1>
        <Link
          href="/dashboard/business-profiles"
          className="mt-4 inline-flex text-sm font-semibold text-blue-600"
        >
          Back to Professional Profiles
        </Link>
      </div>
    );
  }

  const socials = [
    { name: "linkedin", label: "LinkedIn", value: profile.linkedin },
    { name: "github", label: "GitHub", value: profile.github },
    { name: "instagram", label: "Instagram", value: profile.instagram },
    { name: "facebook", label: "Facebook", value: profile.facebook },
    { name: "youtube", label: "YouTube", value: profile.youtube },
    { name: "twitter", label: "Twitter / X", value: profile.twitter },
    { name: "whatsapp", label: "WhatsApp", value: profile.whatsapp },
    { name: "pinterest", label: "Pinterest", value: profile.pinterest },
    { name: "bluesky", label: "Bluesky", value: profile.bluesky },
    { name: "snapchat", label: "Snapchat", value: profile.snapchat },
    { name: "googleReviews", label: "Google Reviews", value: profile.googleReviews },
    { name: "blogger", label: "Blogger", value: profile.blogger },
  ];

  return (
    <main className="min-h-screen bg-slate-50 p-5 text-slate-900 md:p-8 lg:p-10">
      <div className="mx-auto max-w-6xl">

        <Link
          href="/dashboard/business-profiles"
          className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-blue-600"
        >
          <ArrowLeft size={17} />
          Back to Professional Profiles
        </Link>

        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">
              Edit Professional Profile
            </h1>
            <p className="mt-2 text-sm text-slate-500">
              Manage and personalize your professional identity.
            </p>
          </div>

          <Link
            href={`/dashboard/business-profiles/${profile.id}/view`}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-blue-50 hover:text-blue-600"
          >
            <Eye size={18} />
            View Profile
          </Link>
        </div>

        <div className="relative mb-8 overflow-hidden rounded-3xl bg-gradient-to-br from-blue-600 to-blue-900 p-7 text-white md:p-9">
          <div className="absolute -right-16 -top-24 h-80 w-80 rounded-full border border-white/10" />
          <div className="absolute -bottom-40 right-24 h-80 w-80 rounded-full border border-white/10" />

          <div className="relative flex items-center justify-between gap-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-blue-200">
                Your Professional Identity
              </p>

              <h2 className="mt-3 text-2xl font-bold md:text-3xl">
                {profile.companyName}
              </h2>

              <p className="mt-2 text-sm text-blue-100">
                {profile.displayName || `${profile.firstName} ${profile.lastName}`}
                {" · "}
                {profile.jobTitle}
              </p>

              <p className="mt-4 text-sm text-blue-100">
                Keep your professional information current and make your digital card truly yours.
              </p>
            </div>

            <div className="hidden h-24 w-24 shrink-0 items-center justify-center rounded-3xl border border-white/20 bg-white/10 md:flex">
              <Briefcase size={44} strokeWidth={1.5} />
            </div>
          </div>
        </div>

        <form action={updateProfessionalProfile} className="space-y-6">

          <input type="hidden" name="id" value={profile.id} />

          <Panel
            title="Profile Branding"
            description="Personalize your card with professional images and company branding."
            icon={<ImageIcon size={23} />}
          >
            <div className="grid gap-5 md:grid-cols-3">
              <ImageUploader label="Profile Image" currentImage={profile.profileImage} />
              <ImageUploader label="Company Logo" currentImage={profile.companyLogo} />
              <ImageUploader label="Background Image" currentImage={profile.backgroundImage} />
            </div>
          </Panel>

          <Panel
            title="Personal Information"
            description="Manage how your name appears on your digital card."
            icon={<User size={23} />}
          >
            <div className="grid gap-5 md:grid-cols-2">
              <Field name="firstName" label="First Name" value={profile.firstName} required />
              <Field name="middleName" label="Middle Name" value={profile.middleName} />
              <Field name="lastName" label="Last Name" value={profile.lastName} required />
              <Field name="displayName" label="Display Name" value={profile.displayName} />
            </div>
          </Panel>

          <Panel
            title="Professional Information"
            description="Represent your company and professional role."
            icon={<Briefcase size={23} />}
          >
            <div className="grid gap-5 md:grid-cols-2">
              <Field name="companyName" label="Company Name" value={profile.companyName} required />
              <Field name="jobTitle" label="Job Title" value={profile.jobTitle} required />
              <Field name="city" label="City" value={profile.city} required />
              <Field name="country" label="Country" value={profile.country} required />
            </div>
          </Panel>

          <Panel
            title="Contact Information"
            description="Choose how your professional connections can reach you."
            icon={<ContactRound size={23} />}
          >
            <div className="grid gap-5 md:grid-cols-2">
              <Field name="primaryPhone" label="Primary Phone" value={profile.primaryPhone} type="tel" required />
              <Field name="secondaryPhone" label="Secondary Phone" value={profile.secondaryPhone} type="tel" />
              <Field name="officePhone" label="Office Phone" value={profile.officePhone} type="tel" />
              <Field name="extension" label="Extension" value={profile.extension} />
              <Field name="email" label="Email Address" value={profile.email} type="email" required />
              <Field name="website" label="Website" value={profile.website} />

              <div className="md:col-span-2">
                <Field name="address" label="Business Address" value={profile.address} />
              </div>
            </div>
          </Panel>

          <Panel
            title="About Me"
            description="Introduce yourself, your experience and your expertise."
            icon={<FileText size={23} />}
          >
            <label htmlFor="aboutMe" className="mb-2 block text-sm font-semibold text-slate-700">
              Professional Biography
            </label>

            <textarea
              id="aboutMe"
              name="aboutMe"
              defaultValue={profile.aboutMe ?? ""}
              rows={6}
              placeholder="Tell your professional story..."
              className={inputClass + " resize-y"}
            />
          </Panel>

          <Panel
            title="Social Links"
            description="Connect your professional networks and online platforms."
            icon={<Globe size={23} />}
          >
            <div className="grid gap-5 md:grid-cols-2">
              {socials.map((social) => (
                <Field
                  key={social.name}
                  name={social.name}
                  label={social.label}
                  value={social.value}
                />
              ))}
            </div>
          </Panel>

          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-sm text-slate-500">
              Save your changes to update your professional profile.
            </p>

            <div className="flex flex-wrap gap-3">
              <Link
                href="/dashboard/business-profiles"
                className="rounded-xl border border-slate-200 px-6 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50"
              >
                Cancel
              </Link>

              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-blue-700"
              >
                <Save size={18} />
                Save Changes
              </button>
            </div>
          </div>

        </form>
      </div>
    </main>
  );
}
