import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { menu } from "@/data/menu";

export default function Home() {
  return (
    <div className="bg-hero">
      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 pt-14 sm:pt-20 pb-16 sm:pb-24">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <Reveal>
                <p className="text-xs font-semibold tracking-[0.22em] text-gold/90 uppercase">
                  RESTO • BAR • LOUNGE
                </p>
              </Reveal>
              <Reveal delay={0.06}>
                <h1 className="mt-4 font-[var(--font-display)] text-4xl sm:text-6xl tracking-tight">
                  L’élégance d’une nuit,
                  <span className="block gold-text"> la signature Milania</span>
                </h1>
              </Reveal>
              <Reveal delay={0.12}>
                <p className="mt-5 text-muted leading-relaxed text-base sm:text-lg max-w-xl">
                  Cuisine fusion, cocktails signature et ambiance lounge premium.
                  Découvrez un lieu haut de gamme pensé pour vos soirées.
                </p>
              </Reveal>
              <Reveal delay={0.18}>
                <div className="mt-8 flex flex-col sm:flex-row gap-3">
                  <Button href="/reservation">Réserver une table</Button>
                  <Button href="/menu" variant="ghost">
                    Voir le menu
                  </Button>
                </div>
              </Reveal>
              <Reveal delay={0.22}>
                <div className="mt-10 grid grid-cols-3 gap-3 max-w-lg">
                  <div className="glass rounded-2xl p-4">
                    <div className="text-sm font-semibold">Cuisine</div>
                    <div className="text-xs text-muted mt-1">Fusion & premium</div>
                  </div>
                  <div className="glass rounded-2xl p-4">
                    <div className="text-sm font-semibold">Cocktails</div>
                    <div className="text-xs text-muted mt-1">Signature & classics</div>
                  </div>
                  <div className="glass rounded-2xl p-4">
                    <div className="text-sm font-semibold">Ambiance</div>
                    <div className="text-xs text-muted mt-1">Lounge / nightlife</div>
                  </div>
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.08} className="relative">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl ring-1 ring-white/10">
                <Image
                  src="https://images.unsplash.com/photo-1528823872057-9c018a7aa49b?auto=format&fit=crop&w=1400&q=80"
                  alt="Ambiance Milania"
                  fill
                  sizes="(min-width: 1024px) 520px, 100vw"
                  priority
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/20 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 glass rounded-2xl p-4">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <div className="text-sm font-semibold">Soirées live</div>
                      <div className="text-xs text-muted mt-1">
                        DJ set • Lounge vibes • Premium service
                      </div>
                    </div>
                    <span className="text-xs font-semibold tracking-[0.22em] uppercase text-gold/90">
                      VIP
                    </span>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <Section
        eyebrow="L’expérience"
        title="Un lieu pensé pour séduire"
        description="Une atmosphère sombre et élégante, des touches dorées, une lumière néon maîtrisée — et une équipe attentive."
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              title: "Cuisine fusion",
              desc: "Textures, fraîcheur, et dressages modernes. Une carte qui surprend.",
            },
            {
              title: "Cocktails signature",
              desc: "Recettes originales, ingrédients premium, équilibre parfait.",
            },
            {
              title: "Ambiance lounge",
              desc: "DJ sets, lumières, et une vibe chic pour vos soirées.",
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

      <Section
        eyebrow="Sélection"
        title="À la carte ce soir"
        description="Un aperçu de notre menu. Découvrez plats et cocktails, soigneusement sélectionnés."
      >
        <div className="grid gap-4 lg:grid-cols-2">
          <Reveal>
            <Card>
              <div className="flex items-center justify-between">
                <h3 className="font-[var(--font-display)] text-xl">Plats</h3>
                <span className="text-xs tracking-[0.22em] uppercase text-gold/90">
                  Fusion
                </span>
              </div>
              <div className="mt-5 space-y-4">
                {menu.plats.slice(0, 4).map((it) => (
                  <div key={it.name} className="flex items-start justify-between gap-4">
                    <div>
                      <div className="font-medium">{it.name}</div>
                      <div className="text-sm text-muted">{it.description}</div>
                    </div>
                    <div className="text-sm text-gold/90 whitespace-nowrap">{it.price}</div>
                  </div>
                ))}
              </div>
              <div className="mt-6">
                <Button href="/menu" variant="ghost" size="sm">
                  Voir tout le menu
                </Button>
              </div>
            </Card>
          </Reveal>

          <Reveal delay={0.08}>
            <Card>
              <div className="flex items-center justify-between">
                <h3 className="font-[var(--font-display)] text-xl">Cocktails</h3>
                <span className="text-xs tracking-[0.22em] uppercase text-gold/90">
                  Signature
                </span>
              </div>
              <div className="mt-5 space-y-4">
                {menu.cocktails.slice(0, 4).map((it) => (
                  <div key={it.name} className="flex items-start justify-between gap-4">
                    <div>
                      <div className="font-medium">{it.name}</div>
                      <div className="text-sm text-muted">{it.description}</div>
                    </div>
                    <div className="text-sm text-gold/90 whitespace-nowrap">{it.price}</div>
                  </div>
                ))}
              </div>
              <div className="mt-6">
                <Button href="/reservation" size="sm">
                  Réserver maintenant
                </Button>
              </div>
            </Card>
          </Reveal>
        </div>
      </Section>
    </div>
  );
}
