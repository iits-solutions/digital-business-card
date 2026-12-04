"use client";

import { ChartNoAxesCombined } from "lucide-react";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

interface Props {
  data: {
    name: string;
    leads: number;
  }[];
}

export default function AnalyticsChart({
  data,
}: Props) {
  const hasData = data.length > 0;

  const totalLeads = data.reduce(
    (sum, day) => sum + day.leads,
    0
  );

  return (
    <div className="h-full rounded-2xl border border-slate-200 bg-white p-5 md:p-7 shadow-sm">

      {/* Header */}
      <div className="flex items-start justify-between mb-6">
        <div>
          <h2 className="text-xl font-bold text-slate-900">
            Leads Growth
          </h2>

          <p className="text-sm text-slate-500 mt-1">
            Weekly lead analytics
          </p>
        </div>

        <div className="rounded-full bg-blue-50 border border-blue-100 px-3 py-1 text-xs md:text-sm font-medium text-blue-700">
          This Week
        </div>
      </div>

      {!hasData ? (
        <div className="h-[240px] flex flex-col items-center justify-center text-center">
          <div className="w-16 h-16 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mb-4">
            <ChartNoAxesCombined size={32} strokeWidth={1.6} />
          </div>

          <h3 className="text-xl font-semibold text-slate-900">
            No analytics yet
          </h3>

          <p className="text-slate-500 mt-2">
            Share your profile to start collecting leads.
          </p>
        </div>
      ) : (
        <>
          <div className="w-full h-[290px] md:h-[380px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={data}
                margin={{
                  top: 10,
                  right: 10,
                  left: 0,
                  bottom: 0,
                }}
              >
                <CartesianGrid
                  stroke="#E2E8F0"
                  strokeDasharray="4 4"
                  vertical={false}
                />

                <XAxis
                  dataKey="name"
                  tickLine={false}
                  axisLine={false}
                  stroke="#64748B"
                />

                <YAxis
                  width={36}
                  allowDecimals={false}
                  domain={[0, "dataMax + 1"]}
                  tickLine={false}
                  axisLine={false}
                  stroke="#64748B"
                />

                <Tooltip
                  cursor={false}
                  
                />

                <Line
  type="monotone"
  dataKey="leads"
  stroke="#3B82F6"
  strokeWidth={4}
  dot={{
    r: 6,
    fill: "#fff",
    stroke: "#3B82F6",
    strokeWidth: 3,
  }}
  activeDot={{
    r: 8,
  }}
/>
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="mt-6 flex items-center justify-between border-t border-slate-200 pt-5">
            <div>
              <p className="text-sm text-slate-500">
                Total Leads
              </p>

              <p className="text-3xl font-bold text-slate-900">
                {totalLeads}
              </p>
            </div>

            <div className="rounded-2xl bg-green-500/10 border border-green-500/20 px-4 py-2 text-green-700 font-medium">
              Live Analytics
            </div>
          </div>
        </>
      )}
    </div>
  );
}