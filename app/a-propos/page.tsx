import Image from "next/image";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Card } from "@/components/ui/Card";

export const metadata = {
  title: "À propos",
  description:
    "Découvrez l’univers Milania : ambiance lounge premium, cuisine fusion et cocktails signature.",
};

export default function AboutPage() {
  return (
    <div className="bg-hero">
      <Section
        eyebrow="À propos"
        title="Milania, une atmosphère qui marque"
        description="Un lieu haut de gamme où la lumière, le son et les saveurs fusionnent pour créer une expérience unique."
      >
        <div className="grid gap-6 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <div className="relative aspect-[16/11] overflow-hidden rounded-3xl ring-1 ring-white/10">
              <Image
                src="https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1600&q=80"
                alt="Bar Milania"
                fill
                sizes="(min-width: 1024px) 560px, 100vw"
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-transparent" />
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <Card>
              <h3 className="font-[var(--font-display)] text-2xl tracking-tight">
                Lounge, chic, et nightlife
              </h3>
              <p className="mt-3 text-muted leading-relaxed">
                Chez Milania, chaque détail est pensé pour créer une sensation
                d’exception. Un service attentif, une carte raffinée, et une ambiance
                qui évolue au fil de la nuit.
              </p>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {[
                  { k: "Cuisine", v: "Fusion premium" },
                  { k: "Cocktails", v: "Signature & classiques" },
                  { k: "Ambiance", v: "DJ sets & lounge vibes" },
                  { k: "Dress code", v: "Chic recommandé" },
                ].map((x) => (
                  <div key={x.k} className="rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
                    <div className="text-xs tracking-[0.22em] uppercase text-gold/90">
                      {x.k}
                    </div>
                    <div className="mt-2 font-medium">{x.v}</div>
                  </div>
                ))}
              </div>
            </Card>
          </Reveal>
        </div>
      </Section>

      <Section
        eyebrow="Ambiance"
        title="Une signature visuelle"
        description="Noir profond, doré élégant, violet néon — une esthétique moderne, sobre et immersive."
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              title: "Lumières",
              desc: "Des lignes néon maîtrisées pour une atmosphère intense.",
            },
            {
              title: "Son",
              desc: "Une sélection musicale lounge, deep et festive.",
            },
            {
              title: "Service",
              desc: "Accueil premium, attention au détail, rythme fluide.",
            },
          ].map((f, idx) => (
            <Reveal key={f.title} delay={0.06 * idx}>
              <Card className="h-full">
                <div className="text-lg font-semibold">{f.title}</div>
                <p className="mt-2 text-sm text-muted leading-relaxed">{f.desc}</p>
              </Card>
            </Reveal>
          ))}
        </div>
      </Section>
    </div>
  );
}

