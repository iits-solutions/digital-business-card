"use client";

import Link from "next/link";

import { usePathname } from "next/navigation";

import { signOut } from "next-auth/react";

import { useEffect, useState } from "react";

import {
  LayoutDashboard,
  User,
  Briefcase,
  QrCode,
  Users,
  LogOut,
  Shield,
  Nfc,
  CircleHelp,
  Lock,
} from "lucide-react";

interface SidebarProps {
  onNavigate?: () => void;
  nfcLocked?: boolean;
}

export default function Sidebar({
  onNavigate,
  nfcLocked = true,
}: SidebarProps) {

  const pathname = usePathname();
  const [imageFailed, setImageFailed] = useState(false);

  const [profile, setProfile] = useState({

    fullName: "",
    username: "",
    image: "",
    role: "USER",

  });

  useEffect(() => {

    const fetchProfile = async () => {

      try {

        const response =
          await fetch("/api/profile");

        const data =
          await response.json();

        setProfile({

  fullName:
    data.fullName || "",

  username:
    data.username || "",

  image:
    data.image || "",

  role:
    data.role || "USER",

});

      } catch (error) {

        console.log(error);

      }

    };

    fetchProfile();

  }, []);

  const navItems = [
  {
    name: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    name: "My Profile",
    href: "/dashboard/profile",
    icon: User,
  },
  {
    name: "Business Profiles",
    href: "/dashboard/business-profiles",
    icon: Briefcase,
  },
  {
    name: "QR & NFC",
    href: "/dashboard/qr",
    icon: QrCode,
  },
  {
    name: "NFC Tools",
    href: nfcLocked
      ? "/manage-subscription"
      : "/dashboard/nfc",
    icon: nfcLocked ? Lock : Nfc,
  },
  {
    name: "Leads",
    href: "/dashboard/leads",
    icon: Users,
  },
];

  return (

    <aside className="w-full lg:w-64 h-dvh bg-white border-r border-slate-200 px-5 py-7 flex flex-col justify-between overflow-y-auto">

      <div>

        <Link href="/dashboard" onClick={onNavigate}
          className="block text-2xl font-extrabold tracking-tight text-slate-900 mb-10">
          iLinq<span className="text-blue-600">.Team</span>
        </Link>

        {/* User */}
        <div className="mb-8 rounded-2xl border border-slate-200 bg-slate-50 p-4">

          <div className="w-14 h-14 rounded-full overflow-hidden bg-blue-100 border border-blue-200 mb-3">

            <div className="relative w-full h-full flex items-center justify-center text-blue-700 font-bold text-xl">
              <span>
                {(profile.fullName || "User")
                  .trim()
                  .split(/\s+/)
                  .filter(Boolean)
                  .slice(0, 2)
                  .map((part) => part[0])
                  .join("")
                  .toUpperCase()}
              </span>

              {profile.image && !imageFailed && (
                <img
                  src={profile.image}
                  alt="Profile"
                  onError={() => setImageFailed(true)}
                  className="absolute inset-0 w-full h-full object-cover"
                />
              )}
            </div>

          </div>

          <h2 className="text-slate-900 text-sm font-bold break-words">

            {profile.fullName || "User"}

          </h2>

          <p className="text-slate-500 text-xs mt-1">

            @{profile.username || "username"}

          </p>

        </div>

        {/* Navigation */}
        <p className="px-3 mb-3 text-[11px] font-bold uppercase tracking-widest text-slate-400">
          Workspace
        </p>
        <nav className="space-y-1.5">

          {navItems.map((item) => (

            <Link
              key={item.name}
              href={item.href}
              onClick={onNavigate}
              className={`flex items-center px-4 py-3 rounded-xl transition-all duration-300 font-medium ${
                (pathname === item.href ||
                  (item.href !== "/dashboard" &&
                   pathname.startsWith(item.href + "/")))
                  ? "bg-blue-50 text-blue-700 font-semibold"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
              }`}
            >

              <div className="flex items-center gap-3">
  <item.icon size={20} />
  <span>{item.name}</span>
</div>

            </Link>

          ))}
{profile.role ===
  "SUPER_ADMIN" && (

  <>
    <div className="border-t border-slate-200 my-6" />

    <Link
      href="/admin"
      className="flex items-center gap-3 px-4 py-3 rounded-xl bg-red-50 hover:bg-red-100 text-red-700 font-semibold transition"
    >
      <Shield size={20} /> Super Admin
    </Link>
  </>

)}

        </nav>

      </div>

      {/* Support and Logout */}
      <div className="mt-8 space-y-3">
        <Link
          href="/support"
          onClick={onNavigate}
          className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-600 hover:bg-blue-50 hover:text-blue-600 transition text-sm font-medium"
        >
          <CircleHelp size={20} />
          Help &amp; Support
        </Link>
      <button
       onClick={() => {
  onNavigate?.();

  signOut({
    callbackUrl: "/login",
  });
}}
        className="w-full flex items-center justify-center gap-3 border border-slate-200 hover:bg-red-50 hover:text-red-600 text-slate-600 px-5 py-3 rounded-xl font-semibold transition"
      >

        <LogOut size={18} /> Sign Out

      </button>

      </div>
    </aside>
  );
}