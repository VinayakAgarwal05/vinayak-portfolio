"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { navSections, personal } from "@/data/portfolio";

export default function Nav() {
  const [active, setActive] = useState<string>("hero");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );
    navSections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const go = (id: string) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "border-b border-white/15 bg-[#04020c]/92 shadow-[0_12px_40px_rgba(0,0,0,0.75)] backdrop-blur-2xl"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 md:px-10">
          <button
            onClick={() => go("hero")}
            className="flex items-center gap-2 font-display text-xl font-semibold tracking-tight text-bone"
          >
            <span>{personal.firstName}</span>
            <span className="text-gradient-brass">.</span>
            <span className="hidden rounded-full border border-[#00f5d4]/30 bg-[#00f5d4]/10 px-2 py-0.5 font-sans text-[10px] font-medium uppercase tracking-wider text-[#00f5d4] sm:inline-block">
              MnC &apos;30
            </span>
          </button>

          <nav className="hidden items-center gap-7 md:flex">
            {navSections
              .filter((s) => s.id !== "hero")
              .map((s) => (
                <button
                  key={s.id}
                  onClick={() => go(s.id)}
                  className={`relative text-sm transition-colors ${
                    active === s.id ? "text-bone font-medium" : "text-muted hover:text-bone"
                  }`}
                >
                  {s.label}
                  {active === s.id && (
                    <motion.span
                      layoutId="nav-underline"
                      className="bg-gradient-prism absolute -bottom-1.5 left-0 h-[2px] w-full rounded-full"
                    />
                  )}
                </button>
              ))}
          </nav>

          <motion.a
            href="#contact"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            onClick={(e) => {
              e.preventDefault();
              go("contact");
            }}
            className="bg-gradient-prism hidden rounded-full px-5 py-2 text-sm font-semibold text-[#04020c] shadow-[0_0_20px_rgba(139,92,246,0.35)] md:inline-block"
          >
            Let&apos;s talk
          </motion.a>

          <button
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-hairline md:hidden"
          >
            <Menu size={18} className="text-bone" />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[70] flex flex-col bg-void/95 px-8 py-6 backdrop-blur-xl md:hidden"
          >
            <div className="flex justify-end">
              <button
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-hairline"
              >
                <X size={18} className="text-bone" />
              </button>
            </div>
            <div className="mt-10 flex flex-1 flex-col justify-center gap-2">
              {navSections.map((s, i) => (
                <motion.button
                  key={s.id}
                  onClick={() => go(s.id)}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * i, duration: 0.4 }}
                  className="py-3 text-left font-display text-3xl text-bone transition-colors hover:text-[#00f5d4]"
                >
                  {s.label}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
