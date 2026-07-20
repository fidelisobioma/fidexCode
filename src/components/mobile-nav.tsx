"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Menu, X } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function MobileNav({ navItems }: { navItems: string[] }) {
  const [isOpen, setIsOpen] = useState(false);

  function closeMenu() {
    setIsOpen(false);
  }

  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={isOpen}
        aria-hidden={isOpen}
        onClick={() => setIsOpen((current) => !current)}
        className={cn(
          "inline-flex h-10 w-10 items-center justify-center rounded-md border bg-background text-foreground transition hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
          isOpen && "invisible pointer-events-none",
        )}
      >
        {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>

      <AnimatePresence>
        {isOpen ? (
          <motion.div
            data-mobile-menu="true"
            className="fixed left-0 top-0 z-[60] h-dvh w-screen isolate overflow-x-hidden overflow-y-auto bg-background"
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="absolute inset-0 -z-10 bg-background" />
            <div className="absolute inset-0 grid-bg opacity-35" />
            <div className="absolute -left-32 top-16 h-72 w-72 rounded-full bg-primary/20 blur-3xl" />
            <div className="absolute -right-32 bottom-12 h-72 w-72 rounded-full bg-accent/16 blur-3xl" />

            <div className="relative flex min-h-dvh min-w-0 flex-col px-5 py-5">
              <div className="flex items-center justify-between">
                <a
                  href="#home"
                  onClick={closeMenu}
                  className="flex items-center gap-2 font-bold"
                >
                  <Image
                    src="/profile.jpg"
                    alt="Logo"
                    width={32}
                    height={32}
                    className="rounded-full"
                  />
                  <span>FidexCode</span>
                </a>
                <button
                  type="button"
                  aria-label="Close navigation menu"
                  onClick={closeMenu}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-md border bg-card text-foreground transition hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <nav className="mt-16 grid gap-3">
                {navItems.map((item, index) => (
                  <motion.a
                    key={item}
                    href={`#${item.toLowerCase()}`}
                    onClick={closeMenu}
                    className="group flex items-center justify-between rounded-2xl border bg-card/78 px-5 py-5 text-2xl font-bold shadow-soft backdrop-blur transition hover:border-primary/60 hover:bg-secondary"
                    initial={{ opacity: 0, x: -24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      delay: 0.08 + index * 0.045,
                      duration: 0.28,
                      ease: "easeOut",
                    }}
                  >
                    {item}
                    <ArrowRight className="h-5 w-5 text-primary transition group-hover:translate-x-1" />
                  </motion.a>
                ))}
              </nav>

              <div className="mt-auto pb-4 pt-10">
                <a
                  href="#contact"
                  onClick={closeMenu}
                  className={cn(buttonVariants({ size: "lg" }), "w-full")}
                >
                  Hire Me
                  <ArrowRight className="h-4 w-4" />
                </a>
                <p className="mt-4 text-center text-sm text-muted-foreground">
                  Available for freelance projects and remote roles
                </p>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
