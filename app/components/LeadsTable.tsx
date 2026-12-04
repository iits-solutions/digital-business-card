"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Users,
  UserPlus,
  MessageCircle,
  CheckCircle,
  Search,
  Download,
  Trash2,
  Share2,
  Filter,
  ArrowRight
} from "lucide-react";

interface Lead {
  id: string;
  name: string;
  email: string | null;
  phone: string | null;
  company: string | null;
  status: string;
  createdAt: Date;
}

export default function LeadsTable({
  leads,
}: {
  leads: Lead[];
}) {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [loadingId, setLoadingId] = useState<string | null>(null);
  const [error, setError] = useState("");

  const normalize = (value: string) =>
    (value || "").trim().toLowerCase();

  const stats = [
    {
      label: "Total Leads",
      value: leads.length,
      icon: Users,
      color: "bg-blue-50 text-blue-600",
    },
    {
      label: "New Leads",
      value: leads.filter(
        (l) => normalize(l.status) === "new"
      ).length,
      icon: UserPlus,
      color: "bg-indigo-50 text-indigo-600",
    },
    {
      label: "Contacted Leads",
      value: leads.filter(
        (l) => normalize(l.status) === "contacted"
      ).length,
      icon: MessageCircle,
      color: "bg-amber-50 text-amber-600",
    },
    {
      label: "Completed Leads",
      value: leads.filter(
        (l) => normalize(l.status) === "completed"
      ).length,
      icon: CheckCircle,
      color: "bg-green-50 text-green-600",
    },
  ];

  const filteredLeads = useMemo(() => {
    const query = search.trim().toLowerCase();

    return leads.filter((lead) => {
      const matchesSearch = [
        lead.name,
        lead.email,
        lead.phone,
        lead.company,
      ].some((value) =>
        (value || "").toLowerCase().includes(query)
      );

      const matchesStatus =
        status === "All" ||
        normalize(lead.status) === normalize(status);

      return matchesSearch && matchesStatus;
    });
  }, [search, status, leads]);

  const deleteLead = async (id: string) => {
    if (!window.confirm(
      "Are you sure you want to delete this lead?"
    )) return;

    try {
      setError("");
      setLoadingId(id);

      const response = await fetch(`/api/leads/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Unable to delete lead.");
      }

      window.location.reload();
    } catch {
      setError("Unable to delete this lead. Please try again.");
    } finally {
      setLoadingId(null);
    }
  };

  const statusColor = (value: string) => {
    switch (normalize(value)) {
      case "new":
        return "bg-blue-50 text-blue-700";
      case "contacted":
        return "bg-amber-50 text-amber-700";
      case "completed":
        return "bg-green-50 text-green-700";
      default:
        return "bg-slate-100 text-slate-600";
    }
  };

  return (
    <div className="space-y-6">

      {/* Summary Cards */}

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <div className="flex items-center justify-between gap-3">
              <p className="text-sm font-medium text-slate-500">
                {stat.label}
              </p>

              <div className={`rounded-xl p-3 ${stat.color}`}>
                <stat.icon size={20} />
              </div>
            </div>

            <p className="text-3xl font-bold text-slate-900 mt-3">
              {stat.value}
            </p>
          </div>
        ))}
      </div>

      {/* Networking Banner */}

      <section className="rounded-2xl bg-gradient-to-r from-blue-700 to-blue-500 text-white p-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">

          <div className="flex items-center gap-4">
            <div className="rounded-2xl bg-white/15 p-4">
              <Users size={28} />
            </div>

            <div>
              <h2 className="text-xl font-bold">
                Grow your professional network
              </h2>

              <p className="text-sm text-blue-100 mt-2">
                Share your digital business card and turn new connections into opportunities.
              </p>
            </div>
          </div>

          <Link
            href="/dashboard/qr"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-white text-blue-700 px-5 py-3 text-sm font-semibold hover:bg-blue-50 transition"
          >
            <Share2 size={17} />
            Share Your Card
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* Leads Management */}

      <section className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden">

        <div className="p-6 border-b border-slate-100">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">

            <div>
              <h2 className="text-xl font-bold text-slate-900">
                All Leads
              </h2>

              <p className="text-sm text-slate-500 mt-1">
                Manage your captured contacts in one place.
              </p>
            </div>

            {leads.length > 0 ? (
              <a
                href="/api/leads/export"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold hover:bg-blue-50 transition"
              >
                <Download size={17} className="text-blue-600" />
                Export CSV
              </a>
            ) : (
              <button
                disabled
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-400 cursor-not-allowed"
              >
                <Download size={17} />
                Export CSV
              </button>
            )}
          </div>

          {/* Search and Filter */}

          <div className="flex flex-col md:flex-row gap-3">

            <div className="relative flex-1">
              <Search
                size={19}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                type="search"
                aria-label="Search leads"
                placeholder="Search name, email, phone or company..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-xl bg-slate-50 border border-slate-200 pl-12 pr-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4">

              <Filter size={17} className="text-slate-400" />

              <select
                aria-label="Filter by lead status"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="bg-transparent py-3 pr-4 text-sm text-slate-700 outline-none"
              >
                <option value="All">All Statuses</option>
                <option value="New">New</option>
                <option value="Contacted">Contacted</option>
                <option value="Completed">Completed</option>
              </select>
            </div>
          </div>

          {error && (
            <p role="alert" className="mt-4 text-sm text-red-600">
              {error}
            </p>
          )}
        </div>

        {/* Leads Table */}

        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] text-sm">

            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                {[
                  "Name",
                  "Email",
                  "Phone",
                  "Company",
                  "Date",
                  "Status",
                  "Action"
                ].map((heading) => (
                  <th
                    key={heading}
                    className="text-left px-5 py-4 font-semibold text-slate-600 whitespace-nowrap"
                  >
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">

              {filteredLeads.map((lead) => (
                <tr
                  key={lead.id}
                  className="hover:bg-slate-50 transition"
                >
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">

                      <div className="w-9 h-9 shrink-0 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
                        {(lead.name || "U")
                          .trim()
                          .split(/\s+/)
                          .filter(Boolean)
                          .slice(0, 2)
                          .map((part) => part[0])
                          .join("")
                          .toUpperCase()}
                      </div>

                      <span className="font-semibold text-slate-900">
                        {lead.name}
                      </span>
                    </div>
                  </td>

                  <td className="px-5 py-4 text-slate-600">
                    {lead.email || "—"}
                  </td>

                  <td className="px-5 py-4 text-slate-600 whitespace-nowrap">
                    {lead.phone || "—"}
                  </td>

                  <td className="px-5 py-4 text-slate-600">
                    {lead.company || "—"}
                  </td>

                  <td className="px-5 py-4 text-slate-500 whitespace-nowrap">
                    {new Date(lead.createdAt).toLocaleDateString("en-GB")}
                  </td>

                  <td className="px-5 py-4">
                    <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${statusColor(lead.status)}`}>
                      {lead.status || "Unknown"}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <button
                      onClick={() => deleteLead(lead.id)}
                      disabled={loadingId !== null}
                      title="Delete lead"
                      aria-label={`Delete ${lead.name}`}
                      className="inline-flex items-center gap-2 rounded-lg p-2 text-red-600 hover:bg-red-50 disabled:opacity-50 transition"
                    >
                      <Trash2 size={17} />
                      {loadingId === lead.id ? "Deleting..." : ""}
                    </button>
                  </td>
                </tr>
              ))}

            </tbody>
          </table>
        </div>

        {/* Empty State */}

        {filteredLeads.length === 0 && (
          <div className="flex flex-col items-center justify-center text-center px-6 py-16">

            <div className="rounded-2xl bg-blue-50 text-blue-600 p-5 mb-5">
              {leads.length === 0
                ? <Users size={36} />
                : <Search size={36} />}
            </div>

            <h3 className="text-lg font-bold text-slate-900">
              {leads.length === 0
                ? "No leads yet"
                : "No matching leads"}
            </h3>

            <p className="text-sm text-slate-500 max-w-sm mt-3 leading-relaxed">
              {leads.length === 0
                ? "Your new connections will appear here. Start sharing your digital business card to grow your network."
                : "Try a different search or change your status filter."}
            </p>

            {leads.length === 0 ? (
              <Link
                href="/dashboard/qr"
                className="inline-flex items-center gap-2 mt-6 rounded-xl bg-blue-600 text-white px-5 py-3 text-sm font-semibold hover:bg-blue-700 transition"
              >
                <Share2 size={17} />
                Share Your Card
              </Link>
            ) : (
              <button
                onClick={() => {
                  setSearch("");
                  setStatus("All");
                }}
                className="mt-6 rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-blue-600 hover:bg-blue-50"
              >
                Clear Filters
              </button>
            )}
          </div>
        )}

        {/* Table Footer */}

        <div className="border-t border-slate-100 px-6 py-4 text-xs text-slate-500">
          Showing {filteredLeads.length} of {leads.length} leads
        </div>

      </section>
    </div>
  );
}
