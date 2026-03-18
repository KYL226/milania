import Link from "next/link";
import { navLinks } from "@/components/site/navLinks";

export function Footer() {
  return (
    <footer className="border-t border-white/10">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 py-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3">
            <div className="font-[var(--font-display)] text-xl tracking-wide">
              <span className="gold-text">MILANIA</span>
            </div>
            <p className="text-sm text-muted leading-relaxed">
              Resto-bar-lounge haut de gamme. Cuisine fusion, cocktails signature et
              ambiance lounge & nightlife.
            </p>
          </div>

          <div className="space-y-3">
            <div className="text-xs font-semibold tracking-[0.22em] uppercase text-gold/90">
              Navigation
            </div>
            <ul className="space-y-2 text-sm">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link className="text-muted hover:text-foreground transition" href={l.href}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <div className="text-xs font-semibold tracking-[0.22em] uppercase text-gold/90">
              Horaires
            </div>
            <div className="text-sm text-muted space-y-2">
              <p>Mar–Jeu : 18:00 – 02:00</p>
              <p>Ven–Sam : 18:00 – 04:00</p>
              <p>Dim : 18:00 – 00:00</p>
            </div>
          </div>

          <div className="space-y-3">
            <div className="text-xs font-semibold tracking-[0.22em] uppercase text-gold/90">
              Contact
            </div>
            <div className="text-sm text-muted space-y-2">
              <p>📍 18 Avenue des Lumières, 75008 Paris</p>
              <p>☎️ +33 6 12 34 56 78</p>
              <p>✉️ contact@milania.example</p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-t border-white/10 pt-6">
          <p className="text-xs text-muted">
            © {new Date().getFullYear()} Milania. Tous droits réservés.
          </p>
          <p className="text-xs text-muted">
            Design luxe • Next.js • Tailwind • Motion
          </p>
        </div>
      </div>
    </footer>
  );
}

