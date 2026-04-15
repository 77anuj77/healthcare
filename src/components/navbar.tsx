import Link from "next/link";
import { HeartPulse, Siren } from "lucide-react";

const navLinks = [
  { href: "/symptom-checker", label: "Symptoms" },
  { href: "/booking", label: "Book" },
  { href: "/patient/dashboard", label: "Dashboard" },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-20 border-b border-sky-100 bg-white/95 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2 text-lg font-bold">
          <HeartPulse className="h-6 w-6 text-primary" />
          <span>HealthBridge</span>
        </Link>
        <nav aria-label="Primary" className="hidden gap-4 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-md px-3 py-2 text-sm font-medium text-foreground hover:bg-sky-50"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <Link
          href="/emergency"
          className="flex items-center gap-2 rounded-lg bg-danger px-3 py-2 text-sm font-semibold text-white"
        >
          <Siren className="h-4 w-4" />
          Emergency
        </Link>
      </div>
    </header>
  );
}
