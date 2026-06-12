"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import { nav, site } from "@/data/site";
import { PulseIcon } from "@/components/ui/primitives";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled
          ? "border-b border-linec bg-snow/92 backdrop-blur-xl"
          : "border-b border-transparent",
      )}
    >
      <div className="mx-auto flex h-20 max-w-[1320px] items-center justify-between px-6 md:px-12">
        {/* Typografická značka s pulzem */}
        <Link href="/" className="relative z-10 flex items-center gap-3" aria-label="Rehabilitace Šenov — úvod">
          <span className="flex h-10 w-12 items-center justify-center rounded-xl bg-med text-white">
            <PulseIcon className="h-4 w-8" />
          </span>
          <span className="leading-tight">
            <span className="block font-display text-lg font-bold text-med-deep">
              Rehabilitace Šenov
            </span>
            <span className="block font-mono text-[9px] uppercase tracking-[0.18em] text-mutedc">
              {site.doctor}
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-0.5 xl:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "relative rounded-xl px-3.5 py-2 text-sm font-semibold transition-colors duration-200",
                isActive(item.href)
                  ? "bg-med text-white"
                  : "text-slate hover:text-med",
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <a
          href={`tel:${site.phone1Intl}`}
          className="ml-3 hidden items-center gap-2 rounded-xl bg-aqua px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#279387] xl:inline-flex"
        >
          <Phone className="h-4 w-4" />
          {site.phone1}
        </a>

        <button
          onClick={() => setOpen((v) => !v)}
          className="relative z-10 flex h-11 w-11 items-center justify-center rounded-xl border border-linec text-med xl:hidden"
          aria-label={open ? "Zavřít menu" : "Otevřít menu"}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile drawer */}
      <div
        className={cn(
          "fixed inset-0 z-0 flex flex-col bg-snow transition-all duration-500 xl:hidden",
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0",
        )}
      >
        <nav className="mt-24 flex flex-col px-8">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "border-b border-linec py-4 font-display text-2xl font-bold transition-colors",
                isActive(item.href) ? "text-aqua" : "text-med-deep",
              )}
            >
              {item.label}
            </Link>
          ))}
          <a
            href={`tel:${site.phone1Intl}`}
            className="mt-8 inline-flex items-center justify-center gap-2 rounded-xl bg-aqua px-6 py-4 font-bold text-white"
          >
            <Phone className="h-4 w-4" />
            {site.phone1}
          </a>
        </nav>
      </div>
    </header>
  );
}
