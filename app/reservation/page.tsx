import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { ReservationForm } from "@/components/forms/ReservationForm";
import { Card } from "@/components/ui/Card";

export const metadata = {
  title: "Réservation",
  description: "Réservez votre table chez Milania (formulaire de démo).",
};

export default function ReservationPage() {
  return (
    <div className="bg-hero">
      <Section
        eyebrow="Réservation"
        title="Réservez votre table"
        description="Un service premium, une ambiance lounge, une expérience sur-mesure. Envoyez votre demande en quelques secondes."
      >
        <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-start">
          <Reveal>
            <ReservationForm />
          </Reveal>

          <Reveal delay={0.08}>
            <Card>
              <div className="text-xs font-semibold tracking-[0.22em] uppercase text-gold/90">
                Infos
              </div>
              <div className="mt-4 space-y-3 text-sm text-muted">
                <p>
                  <span className="text-foreground font-medium">Horaires</span>
                  <br />
                  Mar–Jeu : 18:00 – 02:00
                  <br />
                  Ven–Sam : 18:00 – 04:00
                  <br />
                  Dim : 18:00 – 00:00
                </p>
                <p>
                  <span className="text-foreground font-medium">Conseil</span>
                  <br />
                  Pour les grandes tables (8+), privilégiez WhatsApp pour une confirmation
                  rapide.
                </p>
                <p>
                  <span className="text-foreground font-medium">Dress code</span>
                  <br />
                  Chic recommandé.
                </p>
              </div>
            </Card>
          </Reveal>
        </div>
      </Section>
    </div>
  );
}

