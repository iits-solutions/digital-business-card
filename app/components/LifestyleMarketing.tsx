import Link from "next/link";
import {
  ArrowRight,
  Handshake,
  Zap,
  Users,
  Smartphone,
  Laptop,
  Monitor,
  Globe,
  TabletSmartphone,
} from "lucide-react";

const benefits = [
  {
    icon: Handshake,
    title: "Make a lasting impression",
    description: "Introduce yourself with confidence and a professional digital identity.",
  },
  {
    icon: Zap,
    title: "Connect effortlessly",
    description: "Share your details with a tap, a scan or a simple link.",
  },
  {
    icon: Users,
    title: "Build meaningful relationships",
    description: "Keep your professional information accessible beyond the first meeting.",
  },
];

export default function LifestyleMarketing() {
  return (
    <section
      id="professional-networking"
      className="bg-white py-10 lg:py-16"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">

        <div className="mb-14 rounded-[2rem] bg-gradient-to-r from-slate-50 to-blue-50 px-6 py-6">
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-5">

            <div className="flex items-center gap-3">
              <TabletSmartphone
                size={34}
                className="text-blue-600"
              />
              <p className="text-lg font-bold text-slate-900">
                Connect across all your devices.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-4 text-sm font-semibold text-slate-700">

              <span className="flex items-center gap-2">
                <Smartphone size={24} className="text-slate-900" />
                Apple iOS
              </span>

              <span className="flex items-center gap-2">
                <Smartphone size={24} className="text-green-600" />
                Android
              </span>

              <span className="flex items-center gap-2">
                <Monitor size={24} className="text-blue-600" />
                Windows
              </span>

              <span className="flex items-center gap-2">
                <Laptop size={24} className="text-slate-700" />
                macOS
              </span>

              <span className="flex items-center gap-2">
                <Globe size={24} className="text-blue-600" />
                Web Browsers
              </span>

            </div>
          </div>
        </div>

        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">

          <div className="relative">
            <div className="overflow-hidden rounded-[2rem] bg-blue-50">
              <img
                src="/images/marketing/ilinq-lifestyle.webp"
                alt="Professional networking with iLinq digital business cards"
                width={655}
                height={433}
                loading="lazy"
                className="aspect-[5/4] w-full object-cover"
              />
            </div>

            <div className="absolute bottom-5 left-5 right-5 rounded-2xl border border-white/40 bg-white/95 p-5 shadow-xl sm:right-auto">
              <p className="text-xs font-bold uppercase tracking-widest text-blue-600">
                Networking, reimagined
              </p>

              <p className="mt-2 text-lg font-bold text-slate-900">
                Real people. Real connections.
              </p>
            </div>
          </div>

          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-blue-600">
              More than a business card
            </p>

            <h2 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight text-slate-900 lg:text-5xl">
              Every great opportunity begins with a
              <span className="text-blue-600"> connection.</span>
            </h2>

            <p className="mt-6 text-lg leading-relaxed text-slate-600">
              From your first introduction to your next big
              opportunity, make every interaction more meaningful
              with iLinq.Team.
            </p>

            <div className="mt-8 space-y-6">
              {benefits.map((benefit) => (
                <div
                  key={benefit.title}
                  className="flex items-start gap-4"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                    <benefit.icon size={23} strokeWidth={1.8} />
                  </div>

                  <div>
                    <h3 className="font-bold text-slate-900">
                      {benefit.title}
                    </h3>

                    <p className="mt-1 text-sm leading-relaxed text-slate-600">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <Link
              href="/signup"
              className="mt-9 inline-flex items-center gap-3 rounded-full bg-blue-600 px-7 py-4 font-semibold text-white transition hover:bg-blue-700"
            >
              Create Your Digital Card
              <ArrowRight size={19} />
            </Link>
          </div>

        </div>
      </div>
    </section>
  );
}
