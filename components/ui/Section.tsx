import { cn } from "@/components/ui/cn";

export function Section({
  id,
  eyebrow,
  title,
  description,
  children,
  className,
}: {
  id?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={cn("py-16 sm:py-24", className)}>
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-6">
        <div className="max-w-2xl">
          {eyebrow ? (
            <p className="text-xs font-semibold tracking-[0.22em] text-gold/90 uppercase">
              {eyebrow}
            </p>
          ) : null}
          <h2 className="mt-3 font-[var(--font-display)] text-3xl sm:text-4xl tracking-tight">
            {title}
          </h2>
          {description ? (
            <p className="mt-4 text-muted leading-relaxed">{description}</p>
          ) : null}
        </div>
        {children ? <div className="mt-10">{children}</div> : null}
      </div>
    </section>
  );
}

