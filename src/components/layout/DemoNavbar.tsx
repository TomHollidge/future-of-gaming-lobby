"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { BRAND, NAV_LINKS } from "@/lib/constants";
import { playClick } from "@/lib/soundFx";

export default function DemoNavbar() {
  const pathname = usePathname();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-lobby-bg/80 backdrop-blur-xl border-b border-lobby-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-neon-purple to-casino-gold flex items-center justify-center">
            <span className="text-white font-bold text-sm">L</span>
          </div>
          <span className="font-heading text-xl tracking-wider text-text-primary">
            {BRAND.name}
          </span>
        </Link>

        <div className="flex items-center gap-1 bg-lobby-surface rounded-full p-1">
          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link key={link.href} href={link.href} className="relative" onClick={() => playClick()}>
                {isActive && (
                  <motion.div
                    layoutId="nav-pill"
                    className="absolute inset-0 bg-neon-purple rounded-full"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.4 }}
                  />
                )}
                <span
                  className={`relative z-10 block px-5 py-1.5 text-sm font-medium rounded-full transition-colors ${
                    isActive ? "text-white" : "text-text-secondary hover:text-text-primary"
                  }`}
                >
                  {link.label}
                </span>
              </Link>
            );
          })}
        </div>

        <div className="text-xs text-text-muted hidden sm:block">
          Workshop Demo
        </div>
      </div>
    </nav>
  );
}
