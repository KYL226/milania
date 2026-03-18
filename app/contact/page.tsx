import Link from "next/link";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Card } from "@/components/ui/Card";
import { site } from "@/data/site";
import { Button } from "@/components/ui/Button";

export const metadata = {
  title: "Contact",
  description: "Contactez Milania et trouvez-nous sur la carte.",
};

export default function ContactPage() {
  const whatsappHref = `https://wa.me/${site.whatsapp.replace(/\D/g, "")}`;

  return (
    <div className="bg-hero">
      <Section
        eyebrow="Contact"
        title="On vous attend chez Milania"
        description="Adresse, téléphone, WhatsApp et carte — tout est ici."
      >
        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <Reveal>
            <Card>
              <div className="space-y-4">
                <div>
                  <div className="text-xs font-semibold tracking-[0.22em] uppercase text-gold/90">
                    Adresse
                  </div>
                  <div className="mt-2 text-sm text-muted">{site.address}</div>
                </div>
                <div>
                  <div className="text-xs font-semibold tracking-[0.22em] uppercase text-gold/90">
                    Téléphone
                  </div>
                  <div className="mt-2 text-sm">
                    <Link className="text-foreground hover:text-gold/90 transition" href={`tel:${site.phone}`}>
                      {site.phone}
                    </Link>
                  </div>
                </div>
                <div>
                  <div className="text-xs font-semibold tracking-[0.22em] uppercase text-gold/90">
                    Email
                  </div>
                  <div className="mt-2 text-sm">
                    <Link className="text-foreground hover:text-gold/90 transition" href={`mailto:${site.email}`}>
                      {site.email}
                    </Link>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-3">
                <Button href={whatsappHref} target="_blank" rel="noreferrer">
                  WhatsApp — Réserver
                </Button>
                <Button href="/reservation" variant="ghost">
                  Formulaire de réservation
                </Button>
              </div>

              <div className="mt-6 text-xs text-muted">
                Carte intégrée via Google Maps (placeholder). Remplace l’URL par ta position exacte.
              </div>
            </Card>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="overflow-hidden rounded-3xl ring-1 ring-white/10">
              <iframe
                src={site.mapsEmbedUrl}
                width="100%"
                height="520"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="block"
                title="Carte Milania"
              />
            </div>
          </Reveal>
        </div>
      </Section>
    </div>
  );
}

