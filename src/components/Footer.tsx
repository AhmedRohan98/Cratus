import Link from "next/link";
import { cabinetSolutionLinks, contactEmail, footerLinks, offices } from "@/lib/data";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-steel-deep text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:grid-cols-2 lg:grid-cols-[1.2fr_0.8fr_0.8fr_1fr] lg:px-8">
        <div>
          <Logo size="md" />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/65">
            Cabinet manufacturers and enclosure experts for critical
            infrastructure: standard, armored, anti-theft, and how you envision.
          </p>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-soft">
            Explore
          </h3>
          <ul className="mt-4 space-y-2">
            {footerLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-white/70 transition hover:text-white"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-soft">
            Solutions
          </h3>
          <ul className="mt-4 space-y-2">
            {cabinetSolutionLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-sm text-white/70 transition hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-soft">
            Contact
          </h3>
          <a
            href={`mailto:${contactEmail}`}
            className="mt-4 block text-sm text-white/80 transition hover:text-white"
          >
            {contactEmail}
          </a>
          <ul className="mt-5 space-y-4">
            {offices.map((office) => (
              <li key={office.region} className="text-sm text-white/65">
                <p className="font-medium text-white/90">{office.region}</p>
                <p className="mt-1 leading-relaxed">{office.address}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-5 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between lg:px-8">
          <p>© 2026 Cratus. All rights reserved.</p>
          <p>Critical infrastructure protection worldwide.</p>
        </div>
      </div>
    </footer>
  );
}
