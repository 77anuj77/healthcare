import Link from "next/link";
import { CalendarClock, ClipboardList, Siren, Stethoscope } from "lucide-react";
import { Card } from "@/components/ui/card";

export default function Home() {
  const quickActions = [
    {
      href: "/symptom-checker",
      label: "Check Symptoms",
      description: "Start a quick health check",
      icon: ClipboardList,
    },
    {
      href: "/booking",
      label: "Book Consultation",
      description: "Choose doctor and time",
      icon: CalendarClock,
    },
    {
      href: "/emergency",
      label: "Emergency Help",
      description: "Fast SOS and safety steps",
      icon: Siren,
    },
    {
      href: "/patient/auth",
      label: "Patient Login",
      description: "See records and reminders",
      icon: Stethoscope,
    },
  ];

  return (
    <div className="space-y-6">
      <Card className="bg-gradient-to-r from-sky-50 to-teal-50">
        <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-primary">
          Rural-first telehealth
        </p>
        <h1 className="text-3xl font-bold sm:text-4xl">HealthBridge</h1>
        <p className="mt-2 max-w-2xl text-base text-muted">
          Quick support for symptoms, doctor guidance, and emergency help with
          clear steps and low data use.
        </p>
      </Card>

      <section
        aria-label="Quick actions"
        className="grid grid-cols-1 gap-4 sm:grid-cols-2"
      >
        {quickActions.map((action) => (
          <Link key={action.href} href={action.href}>
            <Card className="h-full transition hover:-translate-y-0.5 hover:shadow-md">
              <div className="flex items-start gap-4">
                <div className="rounded-xl bg-sky-100 p-3">
                  <action.icon className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h2 className="text-lg font-semibold">{action.label}</h2>
                  <p className="text-sm text-muted">{action.description}</p>
                </div>
              </div>
            </Card>
          </Link>
        ))}
      </section>
    </div>
  );
}
