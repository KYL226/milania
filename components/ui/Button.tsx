"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { cn } from "@/components/ui/cn";

type CommonProps = {
  variant?: "primary" | "ghost";
  size?: "sm" | "md";
  className?: string;
  children: React.ReactNode;
};

type ButtonAsButton = CommonProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & { href?: never };

type ButtonAsLink = CommonProps & {
  href: string;
  target?: string;
  rel?: string;
};

export function Button(props: ButtonAsButton | ButtonAsLink) {
  const { variant = "primary", size = "md", className, children } = props;

  const base = cn(
    "inline-flex items-center justify-center gap-2 rounded-full font-medium transition",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon focus-visible:ring-offset-0",
    size === "sm" ? "h-10 px-4 text-sm" : "h-12 px-6 text-sm sm:text-base",
    variant === "primary" &&
      cn(
        "bg-gradient-to-r from-violet to-neon text-white",
        "shadow-[0_10px_40px_rgba(168,85,247,0.16)] hover:shadow-[0_14px_70px_rgba(168,85,247,0.24)]"
      ),
    variant === "ghost" &&
      "bg-white/5 text-foreground ring-1 ring-white/10 hover:bg-white/8",
    className
  );

  if ("href" in props) {
    const { href, target, rel } = props;
    return (
      <motion.div whileHover={{ y: -1 }} whileTap={{ scale: 0.99 }}>
        <Link href={href} className={base} target={target} rel={rel}>
          {children}
        </Link>
      </motion.div>
    );
  }

  const { type = "button", ...rest } = props;
  return (
    <motion.button
      whileHover={{ y: -1 }}
      whileTap={{ scale: 0.99 }}
      className={base}
      type={type}
      {...rest}
    >
      {children}
    </motion.button>
  );
}

