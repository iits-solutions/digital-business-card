"use client";

import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import {
  UserRound,
  Camera,
  BriefcaseBusiness,
  Globe,
  ContactRound,
  Code2,
  Camera as InstagramIcon,
  PlayCircle,
  MessageCircle,
  AtSign,
  Eye,
  Save,
  LoaderCircle,
} from "lucide-react";

import { supabase } from "@/lib/supabase";

export default function ProfilePage() {

  const [profile, setProfile] = useState<any>({
    fullName: "",
    username: "",
    company: "",
    jobTitle: "",
    phone: "",
    bio: "",
    image: "",
    linkedin: "",
    github: "",
    twitter: "",
    instagram: "",
    youtube: "",
    whatsapp: "",
  });

  const [loading, setLoading] =
    useState(false);

    const fileInputRef =
  useRef<HTMLInputElement>(null);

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

          company:
            data.company || "",

          jobTitle:
            data.jobTitle || "",

          phone:
            data.phone || "",

          bio:
            data.bio || "",

          image:
            data.image || "",

          linkedin:
            data.linkedin || "",

          github:
            data.github || "",

          twitter:
            data.twitter || "",

          instagram:
            data.instagram || "",

          youtube:
            data.youtube || "",

          whatsapp:
            data.whatsapp || "",

        });

      } catch (error) {

        console.log(error);

      }

    };

    fetchProfile();

  }, []);

  const handleSave = async () => {

    try {

      setLoading(true);

      const response =
        await fetch("/api/profile", {

          method: "PUT",

          headers: {
            "Content-Type":
              "application/json",
          },

          body: JSON.stringify(profile),

        });



      const data =
        await response.json();

      if (data.success) {

        alert("Profile updated");

      } else {

        alert("Something went wrong");

      }

    } catch (error) {

      console.log(error);

      alert("Error saving profile");

    } finally {

      setLoading(false);

    }

  };

const handleImageUpload = async (
  event: React.ChangeEvent<HTMLInputElement>
) => {

  const file = event.target.files?.[0];

  if (!file) return;

  try {

    setLoading(true);

    const fileName =
      `${Date.now()}-${file.name}`;

    const { data: uploadData, error } =
  await supabase.storage
    .from("profiles")
    .upload(fileName, file, {
      cacheControl: "3600",
      upsert: true,
    });

console.log("UPLOAD DATA:", uploadData);
console.log("UPLOAD ERROR:", error);

    if (error) {

      console.error(error);

      alert("Image upload failed");

      return;
    }

    const { data } =
      supabase.storage
        .from("profiles")
        .getPublicUrl(fileName);

    setProfile((prev: any) => ({
      ...prev,
      image: data.publicUrl,
    }));

    alert(
      "Image uploaded successfully. Click Save Profile."
    );

  } catch (error) {

    console.error(error);

    alert("Upload failed");

  } finally {

    setLoading(false);

  }

};

  const [failedImage, setFailedImage] = useState("");

  const initials = (profile.fullName || "User")
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part: string) => part[0])
    .join("")
    .toUpperCase();

  const fieldClass =
    "w-full min-w-0 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition";

  const renderField = (
    key: string,
    label: string,
    placeholder = "",
    type = "text"
  ) => (
    <div>
      <label
        htmlFor={key}
        className="block text-sm font-semibold text-slate-700 mb-2"
      >
        {label}
      </label>
      <input
        id={key}
        type={type}
        value={profile[key] || ""}
        placeholder={placeholder}
        onChange={(e) =>
          setProfile((prev: any) => ({
            ...prev,
            [key]: e.target.value,
          }))
        }
        className={fieldClass}
      />
    </div>
  );

  const socialLinks = [
    {
      key: "linkedin",
      label: "LinkedIn",
      placeholder: "https://linkedin.com/in/...",
      icon: ContactRound,
    },
    {
      key: "github",
      label: "GitHub",
      placeholder: "https://github.com/...",
      icon: Code2,
    },
    {
      key: "twitter",
      label: "X / Twitter",
      placeholder: "https://x.com/...",
      icon: AtSign,
    },
    {
      key: "instagram",
      label: "Instagram",
      placeholder: "https://instagram.com/...",
      icon: InstagramIcon,
    },
    {
      key: "youtube",
      label: "YouTube",
      placeholder: "https://youtube.com/...",
      icon: PlayCircle,
    },
    {
      key: "whatsapp",
      label: "WhatsApp Number",
      placeholder: "+966 5X XXX XXXX",
      icon: MessageCircle,
    },
  ];

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 p-4 lg:p-8 xl:p-10">
      <div className="max-w-[1600px] mx-auto px-2 xl:px-6">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-7">
          <div>
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">
              My Profile
            </h1>
            <p className="text-sm text-slate-500 mt-2">
              Manage your personal information and digital business identity.
            </p>
          </div>

          <Link
            href="/dashboard/view-profile"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 hover:border-blue-200 hover:text-blue-600 transition"
          >
            <Eye size={18} />
            View My Card
          </Link>
        </div>

        <div className="space-y-6">

          {/* Profile Picture */}
          <section className="bg-white border border-slate-200 rounded-2xl p-6 md:p-8 shadow-sm">
            <h2 className="text-xl font-bold mb-1">
              Profile Picture
            </h2>
            <p className="text-sm text-slate-500 mb-6">
              Make a great first impression with your profile photo.
            </p>

            <div className="flex flex-col sm:flex-row sm:items-center gap-6">

              <div className="relative w-24 h-24 shrink-0 rounded-full bg-blue-100 border-4 border-blue-50 overflow-hidden flex items-center justify-center text-blue-700 text-3xl font-bold">
                <span>{initials}</span>

                {profile.image && failedImage !== profile.image && (
                  <img
                    src={profile.image}
                    alt="Profile picture"
                    onError={() => setFailedImage(profile.image)}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                )}
              </div>

              <div>
                <input
                  type="file"
                  accept="image/*"
                  ref={fileInputRef}
                  onChange={handleImageUpload}
                  className="hidden"
                />

                <button
                  type="button"
                  disabled={loading}
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl px-5 py-3 text-sm font-semibold transition disabled:opacity-50"
                >
                  <Camera size={18} />
                  Upload Image
                </button>

                <p className="text-xs text-slate-500 mt-3">
                  Choose a clear profile photo, then save your changes.
                </p>
              </div>
            </div>
          </section>

          {/* Personal Information */}
          <section className="bg-white border border-slate-200 rounded-2xl p-6 md:p-8 shadow-sm">

            <div className="flex items-center gap-3 mb-6">
              <div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                <UserRound size={22} />
              </div>
              <div>
                <h2 className="text-xl font-bold">
                  Personal Information
                </h2>
                <p className="text-sm text-slate-500 mt-1">
                  Your name and contact details.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {renderField("fullName", "Full Name", "Enter your full name")}
              {renderField("username", "Username", "Your unique username")}
              {renderField("phone", "Phone Number", "+966 5X XXX XXXX", "tel")}
            </div>

            <div className="mt-6">
              <label
                htmlFor="bio"
                className="block text-sm font-semibold text-slate-700 mb-2"
              >
                About Me
              </label>

              <textarea
                id="bio"
                rows={4}
                value={profile.bio}
                placeholder="Tell people a little about yourself..."
                onChange={(e) =>
                  setProfile((prev: any) => ({
                    ...prev,
                    bio: e.target.value,
                  }))
                }
                className={fieldClass + " resize-y"}
              />
            </div>

          </section>

          {/* Professional Information */}
          <section className="bg-white border border-slate-200 rounded-2xl p-6 md:p-8 shadow-sm">

            <div className="flex items-center gap-3 mb-6">
              <div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                <BriefcaseBusiness size={22} />
              </div>

              <div>
                <h2 className="text-xl font-bold">
                  Professional Information
                </h2>
                <p className="text-sm text-slate-500 mt-1">
                  Tell people where you work and what you do.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {renderField("company", "Company", "Company name")}
              {renderField("jobTitle", "Job Title", "Your professional title")}
            </div>

          </section>

          {/* Social Links */}
          <section className="bg-white border border-slate-200 rounded-2xl p-6 md:p-8 shadow-sm">

            <div className="flex items-center gap-3 mb-6">
              <div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                <Globe size={22} />
              </div>

              <div>
                <h2 className="text-xl font-bold">
                  Social Links
                </h2>
                <p className="text-sm text-slate-500 mt-1">
                  Connect your social media accounts to your digital card.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

              {socialLinks.map((social) => (
                <div key={social.key}>
                  <label
                    htmlFor={social.key}
                    className="block text-sm font-semibold text-slate-700 mb-2"
                  >
                    {social.label}
                  </label>

                  <div className="relative">
                    <social.icon
                      size={19}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                    />

                    <input
                      id={social.key}
                      type={social.key === "whatsapp" ? "tel" : "text"}
                      value={profile[social.key] || ""}
                      placeholder={social.placeholder}
                      onChange={(e) =>
                        setProfile((prev: any) => ({
                          ...prev,
                          [social.key]: e.target.value,
                        }))
                      }
                      className={fieldClass + " pl-12"}
                    />
                  </div>
                </div>
              ))}

            </div>
          </section>

          {/* Save Changes */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl bg-white border border-slate-200 p-5 shadow-sm">

            <div>
              <p className="text-sm font-semibold text-slate-900">
                Save your profile
              </p>
              <p className="text-xs text-slate-500 mt-1">
                Save your changes to update your digital business card.
              </p>
            </div>

            <button
              type="button"
              onClick={handleSave}
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-7 py-3 rounded-xl text-sm font-semibold transition disabled:opacity-50"
            >
              {loading ? (
                <LoaderCircle size={18} className="animate-spin" />
              ) : (
                <Save size={18} />
              )}

              {loading ? "Please wait..." : "Save Changes"}
            </button>

          </div>

        </div>
      </div>
    </main>
  );
}
