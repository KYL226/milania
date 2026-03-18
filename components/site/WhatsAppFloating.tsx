"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const WHATSAPP_NUMBER = "+33612345678";
const WHATSAPP_MESSAGE =
  "Bonjour Milania 👋 Je souhaite réserver une table. Pouvez-vous m’aider ?";

export function WhatsAppFloating() {
  const href = `https://wa.me/${WHATSAPP_NUMBER.replace(/\D/g, "")}?text=${encodeURIComponent(
    WHATSAPP_MESSAGE
  )}`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut", delay: 0.5 }}
      className="fixed bottom-5 right-5 z-50"
    >
      <Link
        href={href}
        target="_blank"
        rel="noreferrer"
        className="group inline-flex items-center gap-3 rounded-full px-4 h-12 glass hover:bg-white/10 transition ring-1 ring-white/10"
        aria-label="Contacter Milania sur WhatsApp"
      >
        <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-emerald-500/15 ring-1 ring-emerald-400/25">
          <span className="text-emerald-300 text-lg leading-none">✆</span>
        </span>
        <span className="hidden sm:inline text-sm font-medium">
          WhatsApp <span className="text-muted font-normal">— Réserver</span>
        </span>
        <span className="sm:hidden text-sm font-medium">WhatsApp</span>
        <span className="absolute -z-10 inset-0 rounded-full opacity-0 group-hover:opacity-100 transition ring-neon" />
      </Link>
    </motion.div>
  );
}

