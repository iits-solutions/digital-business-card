import {
  CreditCard,
  Pencil,
  Eye,
  Nfc,
  ArrowRight,
  Users,
  Lock,
} from "lucide-react";

import { getServerSession } from "next-auth";

import { redirect } from "next/navigation";

import { authOptions } from "@/lib/auth";

import { prisma } from "@/lib/prisma";

import StatsCard from "@/app/components/StatsCard";

import AnalyticsChart from "@/app/components/AnalyticsChart";

import ActivityFeed from "@/app/components/ActivityFeed";

export default async function DashboardPage() {

  const session =
    await getServerSession(authOptions);

  if (!session?.user?.email) {

    redirect("/login");

  }

  // Find user with analytics
  const user =
    await prisma.user.findUnique({

      where: {
        email: session.user.email,
      },

      include: {

  profile: true,

  analytics: true,

  nfcCards: true,

  leads: {

    orderBy: {
      createdAt: "desc",
    },

    take: 5,

  },

        activities: {

          orderBy: {
            createdAt: "desc",
          },

          take: 10,

        },

      },

    });

  const analytics =
    user?.analytics;

  // REAL Dynamic Chart Data
  const days = [
    "Sun",
    "Mon",
    "Tue",
    "Wed",
    "Thu",
    "Fri",
    "Sat",
  ];

  const leadsPerDay: Record<
    string,
    number
  > = {

    Sun: 0,
    Mon: 0,
    Tue: 0,
    Wed: 0,
    Thu: 0,
    Fri: 0,
    Sat: 0,

  };

  // Count leads by weekday
  user?.leads.forEach((lead) => {

    const day =
      days[
        new Date(
          lead.createdAt
        ).getDay()
      ];

    leadsPerDay[day]++;

  });

  // Real Chart Data
  const realChartData =
    days.map((day) => ({

      name: day,

      leads:
        leadsPerDay[day],

    }));

  // Fallback if no real data
  const hasRealData =
    realChartData.some(
      (item) => item.leads > 0
    );

  const chartData =
  hasRealData
    ? realChartData
    : [];

  const planName =
    user?.plan === "STARTER"
      ? "Professional"
      : user?.plan === "PRO"
      ? "BUSINESS"
      : user?.plan === "PREMIUM"
      ? "Enterprise"
      : user?.plan || "FREE";

  const nfcLocked = !user?.plan || user.plan === "FREE";

  const nfcHref = nfcLocked
    ? "/manage-subscription"
    : "/dashboard/nfc";

  return (

    <main className="min-h-screen bg-slate-50 text-slate-900 p-4 lg:p-8 xl:p-10">

      <div className="max-w-[1600px] mx-auto px-2 xl:px-6">

        {/* Header */}
        <div className="mb-7">
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">
            Dashboard
          </h1>
          <p className="text-slate-500 mt-2">
            Welcome back, {user?.profile?.fullName || "User"}
          </p>
          <p className="text-sm text-slate-500 mt-1">
            {session.user.email}
          </p>
        </div>

        {/* Membership Banner */}
        <section className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-blue-700 via-blue-600 to-blue-500 text-white p-6 md:p-8 mb-6 shadow-sm">

          <div className="absolute -right-16 -top-24 w-80 h-80 rounded-full border-[45px] border-white/5 pointer-events-none" />

          <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-6">

            <div className="flex items-center gap-5">
              <div className="hidden sm:flex w-16 h-16 rounded-2xl bg-white/15 border border-white/20 items-center justify-center">
                <CreditCard size={30} />
              </div>

              <div>
                <p className="text-sm font-medium text-blue-100">
                  Your Membership
                </p>

                <h2 className="text-3xl font-bold mt-1">
                  {planName} Plan
                </h2>

                <p className="text-sm text-blue-100 mt-2">
                  Manage your membership and explore your benefits.
                </p>
              </div>
            </div>

            <a
              href="/manage-subscription"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-white text-blue-700 px-5 py-3 text-sm font-semibold hover:bg-blue-50 transition shadow-sm"
            >
              Manage Subscription
              <ArrowRight size={17} />
            </a>

          </div>
        </section>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">

<StatsCard
  title="Profile Views"
  value={analytics?.profileViews || 0}
  icon="👀"
/>

<StatsCard
  title="QR Scans"
  value={analytics?.qrScans || 0}
  icon="📱"
/>

<StatsCard
  title="NFC Taps"
  value={analytics?.nfcTaps || 0}
  icon="📶"
/>

<StatsCard
  title="Leads"
  value={user?.leads.length || 0}
  icon="🤝"
/>

        </div>

        {/* Analytics and Quick Actions */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mt-6 items-stretch">

          <div className="xl:col-span-2 min-w-0">
            <AnalyticsChart data={chartData} />
          </div>

          <section className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">

            <h2 className="text-xl font-bold">
              Quick Actions
            </h2>

            <p className="text-sm text-slate-500 mt-1 mb-6">
              Everything you need, one click away.
            </p>

            <div className="space-y-3">

              {[
                {
                  title: "Edit Profile",
                  description: "Update your digital identity",
                  href: "/dashboard/profile",
                  icon: Pencil,
                },
                {
                  title: "View My Card",
                  description: "Preview your digital business card",
                  href: "/dashboard/view-profile",
                  icon: Eye,
                },
                {
                  title: "Open NFC Tools",
                  description: nfcLocked
                    ? "Upgrade to access NFC tools"
                    : "Manage your NFC cards",
                  href: nfcHref,
                  icon: nfcLocked ? Lock : Nfc,
                },
              ].map((action) => (
                <a
                  key={action.title}
                  href={action.href}
                  className="group flex items-center gap-3 rounded-xl border border-slate-200 p-4 hover:border-blue-200 hover:bg-blue-50 transition"
                >
                  <div className="w-11 h-11 shrink-0 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                    <action.icon size={21} />
                  </div>

                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-sm">
                      {action.title}
                    </p>
                    <p className="text-xs text-slate-500 mt-1">
                      {action.description}
                    </p>
                  </div>

                  <ArrowRight
                    size={17}
                    className="shrink-0 text-slate-400 group-hover:text-blue-600"
                  />
                </a>
              ))}

            </div>
          </section>

        </div>

        {/* Bottom Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mt-6 items-stretch">

          {/* Activity Feed */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">

            <h2 className="text-xl font-bold mb-5">

              Recent Activity

            </h2>

            <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2">

              <ActivityFeed
                activities={
                  user?.activities || []
                }
              />

            </div>

          </div>

          {/* Recent Leads */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">

            <div className="flex items-center justify-between gap-3 mb-5">
              <h2 className="text-xl font-bold">
                Recent Leads
              </h2>
              <a
                href="/dashboard/leads"
                className="text-sm font-semibold text-blue-600 hover:text-blue-700"
              >
                View All →
              </a>
            </div>

            <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2">

              {user?.leads.length ? (

                user.leads.map((lead) => (

                  <div
                    key={lead.id}
                    className="bg-slate-50 border border-slate-100 rounded-xl p-4"
                  >

                    <div className="flex items-center justify-between gap-4">

                      <div>

                        <p className="font-semibold">

                          {lead.name}

                        </p>

                        <p className="text-sm text-slate-500">

                          {lead.email || "No Email"}

                        </p>

                        <p className="text-sm text-slate-500 mt-1">

                          {lead.company || "No Company"}

                        </p>

                      </div>

                      <div className="text-sm text-slate-500">

                        {new Date(
                          lead.createdAt
                        ).toLocaleDateString()}

                      </div>

                    </div>

                  </div>

                ))

              ) : (

                <div className="min-h-[220px] flex flex-col items-center justify-center text-center px-4">
                  <div className="w-14 h-14 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mb-4">
                    <Users size={26} />
                  </div>
                  <h3 className="font-semibold text-slate-900">
                    No leads yet
                  </h3>
                  <p className="text-sm text-slate-500 mt-2">
                    Your new connections will appear here.
                  </p>
                  <a
                    href="/dashboard/qr"
                    className="mt-4 text-sm font-semibold text-blue-600 hover:text-blue-700"
                  >
                    Share your profile →
                  </a>
                </div>

              )}

            </div>

          </div>

        </div>

      </div>

    </main>
  );
}