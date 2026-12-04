import {
  Eye, QrCode, Nfc, Users, Activity
} from "lucide-react";

interface StatsCardProps {
  title: string;
  value: number;
  icon: string;
}

export default function StatsCard({
  title,
  value,
}: StatsCardProps) {
  const Icon =
    title === "Profile Views" ? Eye :
    title === "QR Scans" ? QrCode :
    title === "NFC Taps" ? Nfc :
    title === "Leads" ? Users : Activity;

  return (
    <div className="min-w-0 bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
      <div className="flex items-center justify-between gap-2 mb-4">
        <h3 className="text-sm font-medium text-slate-500">
          {title}
        </h3>
        <div className="shrink-0 w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
          <Icon size={20} strokeWidth={1.8} />
        </div>
      </div>
      <h2 className="text-3xl font-bold tracking-tight text-slate-900">
        {value.toLocaleString()}
      </h2>
    </div>
  );
}
