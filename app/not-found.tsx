import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="bg-hero min-h-[60vh] flex items-center">
      <div className="mx-auto max-w-3xl px-5 sm:px-6 py-20 text-center">
        <p className="text-xs font-semibold tracking-[0.22em] uppercase text-gold/90">
          404
        </p>
        <h1 className="mt-4 font-[var(--font-display)] text-4xl sm:text-5xl tracking-tight">
          Page introuvable
        </h1>
        <p className="mt-4 text-muted">
          Cette page n’existe pas (ou a changé). Revenez à l’accueil.
        </p>
        <div className="mt-8 flex items-center justify-center">
          <Button href="/">Retour à l’accueil</Button>
        </div>
        <p className="mt-6 text-xs text-muted">
          <Link className="hover:text-foreground transition" href="/contact">
            Contact
          </Link>{" "}
          •{" "}
          <Link className="hover:text-foreground transition" href="/reservation">
            Réservation
          </Link>
        </p>
      </div>
    </div>
  );
}

