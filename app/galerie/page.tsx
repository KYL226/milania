import Image from "next/image";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { gallery } from "@/data/gallery";

export const metadata = {
  title: "Galerie",
  description: "Découvrez l’ambiance Milania en images (placeholders Unsplash).",
};

export default function GalleryPage() {
  return (
    <div className="bg-hero">
      <Section
        eyebrow="Galerie"
        title="Ambiance & lifestyle"
        description="Une sélection d’images (placeholders) pour illustrer l’univers lounge premium."
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {gallery.map((g, idx) => (
            <Reveal key={g.src} delay={0.03 * idx}>
              <div className="group relative overflow-hidden rounded-3xl ring-1 ring-white/10 aspect-[4/5]">
                <Image
                  src={g.src}
                  alt={g.alt}
                  fill
                  sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition duration-500 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent opacity-85 group-hover:opacity-70 transition" />
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="glass rounded-2xl px-4 py-3">
                    <div className="text-sm font-medium">{g.alt}</div>
                    <div className="mt-1 text-xs text-muted tracking-[0.18em] uppercase">
                      MILANIA
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>
    </div>
  );
}

