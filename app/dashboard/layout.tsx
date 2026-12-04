import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";

import DashboardShell from "./DashboardShell";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/login");
  }

  const membership = session.user?.email
    ? await prisma.user.findUnique({
        where: { email: session.user.email },
        select: { plan: true },
      })
    : null;

  const nfcLocked =
    !membership?.plan || membership.plan === "FREE";

  return (
    <DashboardShell nfcLocked={nfcLocked}>
      {children}
    </DashboardShell>
  );
}