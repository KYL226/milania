import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Card } from "@/components/ui/Card";
import { menu } from "@/data/menu";

export const metadata = {
  title: "Menu",
  description: "Découvrez la carte Milania : plats fusion et cocktails signature.",
};

function ItemRow({
  name,
  description,
  price,
  tags,
}: {
  name: string;
  description: string;
  price: string;
  tags?: string[];
}) {
  return (
    <div className="flex items-start justify-between gap-5 py-4 border-b border-white/10 last:border-b-0">
      <div>
        <div className="flex items-center gap-2 flex-wrap">
          <div className="font-medium">{name}</div>
          {tags?.slice(0, 2).map((t) => (
            <span
              key={t}
              className="text-[10px] px-2 py-0.5 rounded-full bg-white/6 ring-1 ring-white/10 text-muted"
            >
              {t}
            </span>
          ))}
        </div>
        <div className="text-sm text-muted mt-1">{description}</div>
      </div>
      <div className="text-sm text-gold/90 whitespace-nowrap">{price}</div>
    </div>
  );
}

export default function MenuPage() {
  return (
    <div className="bg-hero">
      <Section
        eyebrow="Menu"
        title="Plats & cocktails"
        description="Une sélection fictive réaliste. La carte réelle peut évoluer selon la saison et l’inspiration du chef."
      >
        <div className="grid gap-6 lg:grid-cols-2">
          <Reveal>
            <Card>
              <div className="flex items-center justify-between">
                <h3 className="font-[var(--font-display)] text-2xl">Plats</h3>
                <span className="text-xs tracking-[0.22em] uppercase text-gold/90">
                  Fusion
                </span>
              </div>
              <div className="mt-4">
                {menu.plats.map((it) => (
                  <ItemRow key={it.name} {...it} />
                ))}
              </div>
            </Card>
          </Reveal>

          <Reveal delay={0.08}>
            <Card>
              <div className="flex items-center justify-between">
                <h3 className="font-[var(--font-display)] text-2xl">Cocktails</h3>
                <span className="text-xs tracking-[0.22em] uppercase text-gold/90">
                  Signature
                </span>
              </div>
              <div className="mt-4">
                {menu.cocktails.map((it) => (
                  <ItemRow key={it.name} {...it} />
                ))}
              </div>
              <div className="mt-6 text-xs text-muted">
                L’abus d’alcool est dangereux pour la santé. À consommer avec modération.
              </div>
            </Card>
          </Reveal>
        </div>
      </Section>
    </div>
  );
}

