"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/components/ui/cn";
import { Button } from "@/components/ui/Button";
import { navLinks } from "@/components/site/navLinks";
import { usePrefersReducedMotion } from "@/components/ui/usePrefersReducedMotion";

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const activeHref = useMemo(() => {
    if (!pathname) return "/";
    if (pathname === "/") return "/";
    const match = navLinks.find((l) => l.href !== "/" && pathname.startsWith(l.href));
    return match?.href ?? pathname;
  }, [pathname]);

  return (
    <header className="sticky top-0 z-50">
      <div className="glass">
        <div className="mx-auto max-w-6xl px-5 sm:px-6">
          <div className="h-[72px] flex items-center justify-between">
            <Link href="/" className="flex items-center gap-3">
              <span className="relative h-10 w-10 overflow-hidden rounded-xl ring-1 ring-white/10">
                <Image
                  src="/logo.png"
                  alt="Milania"
                  fill
                  sizes="40px"
                  className="object-cover"
                />
              </span>
              <div className="leading-tight">
                <div className="font-[var(--font-display)] text-lg tracking-wide">
                  <span className="gold-text">MILANIA</span>
                </div>
                <div className="text-[11px] text-muted tracking-[0.18em] uppercase">
                  Resto • Bar • Lounge
                </div>
              </div>
            </Link>

            <nav className="hidden lg:flex items-center gap-1">
              {navLinks.map((l) => {
                const isActive = l.href === activeHref;
                return (
                  <Link
                    key={l.href}
                    href={l.href}
                    className={cn(
                      "relative px-3 py-2 text-sm rounded-full transition",
                      "hover:bg-white/6",
                      isActive ? "text-foreground" : "text-muted"
                    )}
                  >
                    {l.label}
                    {isActive ? (
                      <span className="absolute inset-x-2 -bottom-1 h-[2px] bg-gradient-to-r from-gold/0 via-gold/80 to-gold/0" />
                    ) : null}
                  </Link>
                );
              })}
            </nav>

            <div className="hidden lg:flex items-center gap-3">
              <Button href="/reservation" size="sm">
                Réserver
              </Button>
            </div>

            <button
              className="lg:hidden inline-flex items-center justify-center h-10 w-10 rounded-full bg-white/5 ring-1 ring-white/10 hover:bg-white/8 transition"
              aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              <span className="text-xl leading-none">{open ? "×" : "≡"}</span>
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={reduced ? false : { opacity: 0, height: 0 }}
            animate={reduced ? undefined : { opacity: 1, height: "auto" }}
            exit={reduced ? undefined : { opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="lg:hidden glass border-t border-white/10"
          >
            <div className="mx-auto max-w-6xl px-5 sm:px-6 py-4">
              <div className="flex flex-col gap-1">
                {navLinks.map((l) => {
                  const isActive = l.href === activeHref;
                  return (
                    <Link
                      key={l.href}
                      href={l.href}
                      className={cn(
                        "px-4 py-3 rounded-xl transition flex items-center justify-between",
                        isActive ? "bg-white/8 text-foreground" : "text-muted hover:bg-white/6"
                      )}
                    >
                      <span>{l.label}</span>
                      {isActive ? (
                        <span className="text-gold text-xs tracking-[0.22em] uppercase">
                          Actif
                        </span>
                      ) : null}
                    </Link>
                  );
                })}
              </div>
              <div className="mt-4">
                <Button href="/reservation" className="w-full">
                  Réserver une table
                </Button>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}

