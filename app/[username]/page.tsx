import PublicPersonalCard from "@/app/components/PublicPersonalCard";

import { prisma } from "@/lib/prisma";

import { notFound } from "next/navigation";



interface Props {

  params: Promise<{
    username: string;
  }>;

}

export default async function PublicProfilePage({
  params,
}: Props) {

  const { username } =
    await params;

  // Find profile
  const profile =
    await prisma.profile.findFirst({

      where: {

        username: {
          equals: username,
          mode: "insensitive",
        },

      },

    });

  // If profile not found
  if (!profile) {

    notFound();

  }

  // Increment Profile Views
  await prisma.analytics.upsert({

    where: {
      userId: profile.userId,
    },

    update: {

      profileViews: {
        increment: 1,
      },

    },

    create: {

      userId: profile.userId,

      profileViews: 1,

      qrScans: 0,

      nfcTaps: 0,

      leads: 0,

    },

  });

  // Create activity log
  await prisma.activity.create({

    data: {

      type: "PROFILE_VIEW",

      message:
        `${profile.fullName} profile viewed`,

      userId:
        profile.userId,

    },

  });

  
  return (
    <PublicPersonalCard
      profile={{
        username: profile.username,
        fullName: profile.fullName,
        image: profile.image,
        company: profile.company,
        jobTitle: profile.jobTitle,
        bio: profile.bio,
        phone: profile.phone,
        website: profile.website,
        linkedin: profile.linkedin,
        github: profile.github,
        twitter: profile.twitter,
        instagram: profile.instagram,
        youtube: profile.youtube,
        whatsapp: profile.whatsapp,
      }}
    />
  );
}
