import { cn } from "@/components/ui/cn";

export function Card({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "glass rounded-2xl p-6",
        "shadow-[0_16px_70px_rgba(0,0,0,0.35)]",
        className
      )}
    >
      {children}
    </div>
  );
}

