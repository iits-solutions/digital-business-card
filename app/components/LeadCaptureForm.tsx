"use client";

import { useState } from "react";

export default function LeadCaptureForm({
  username,
  businessProfileId,
}: {
  username?: string;
  businessProfileId?: string;
})
{

  const [leadData, setLeadData] =
    useState({

      name: "",
      email: "",
      phone: "",
      company: "",

    });

  const [loading, setLoading] =
    useState(false);

  const [message, setMessage] =
    useState("");

  const handleLeadSubmit = async (
    e: React.FormEvent
  ) => {

    e.preventDefault();

    try {

      setLoading(true);

      setMessage("");

      const response =
        await fetch("/api/leads", {

          method: "POST",

          headers: {
            "Content-Type":
              "application/json",
          },

          body: JSON.stringify({

  username,
  businessProfileId,

  ...leadData,

}),

        });

      const data =
        await response.json();

      if (data.success) {

        setMessage(
          "✅ Information submitted successfully!"
        );

        setLeadData({

          name: "",
          email: "",
          phone: "",
          company: "",

        });

      } else {

        setMessage(
          "❌ Failed to submit"
        );

      }

    } catch (error) {

      console.log(error);

      setMessage(
        "❌ Something went wrong"
      );

    } finally {

      setLoading(false);

    }

  };

  
  return (
    <div className="rounded-2xl border border-blue-100 bg-blue-50/50 p-5 text-slate-900">

      <div className="mb-5">
        <p className="text-[10px] font-bold uppercase tracking-widest text-blue-600">
          Let's Connect
        </p>

        <h2 className="mt-2 text-xl font-bold">
          Share Your Contact
        </h2>

        <p className="mt-2 text-sm leading-relaxed text-slate-500">
          Great connections start with an introduction.
          Share your details to stay in touch.
        </p>
      </div>

      <form
        onSubmit={handleLeadSubmit}
        className="space-y-4"
      >

        {[
          {
            key: "name",
            label: "Full Name",
            placeholder: "Enter your full name",
            type: "text",
            autoComplete: "name",
            required: true,
          },
          {
            key: "email",
            label: "Email Address",
            placeholder: "you@example.com",
            type: "email",
            autoComplete: "email",
            required: true,
          },
          {
            key: "phone",
            label: "Phone Number",
            placeholder: "Enter your phone number",
            type: "tel",
            autoComplete: "tel",
            required: false,
          },
          {
            key: "company",
            label: "Company",
            placeholder: "Enter your company name",
            type: "text",
            autoComplete: "organization",
            required: false,
          },
        ].map((field) => (
          <label key={field.key} className="block">

            <span className="mb-2 block text-xs font-semibold text-slate-700">
              {field.label}
              {field.required && (
                <span className="ml-1 text-blue-600">*</span>
              )}
            </span>

            <input
              type={field.type}
              autoComplete={field.autoComplete}
              placeholder={field.placeholder}
              required={field.required}
              disabled={loading}
              value={leadData[field.key as keyof typeof leadData]}
              onChange={(e) =>
                setLeadData({
                  ...leadData,
                  [field.key]: e.target.value,
                })
              }
              className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:opacity-60"
            />

          </label>
        ))}

        <p className="text-xs leading-relaxed text-slate-500">
          Your submitted contact details will be shared
          with the owner of this digital card.
        </p>

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-xl bg-blue-600 px-4 py-3.5 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:opacity-50"
        >
          {loading ? "Submitting..." : "Share My Contact"}
        </button>

      </form>

      {message && (
        <div
          role="status"
          className="mt-4 rounded-xl border border-slate-200 bg-white p-3 text-sm text-slate-700"
        >
          {message}
        </div>
      )}

    </div>
  );
}
