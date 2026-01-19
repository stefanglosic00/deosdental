"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

// TODO: înlocuiește cu datele reale
const PHONE = "0310 051 152";
const WHATSAPP = "Strada Speranței 20, Bucureșt";

type NavItem = { label: string; href: string };

type IconName = "phone" | "wa" | "menu" | "x" | "ig" | "fb";

function Icon({ name }: { name: IconName }) {
  const cls = "h-4 w-4";
  switch (name) {
    case "phone":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24c1.12.37 2.33.57 3.57.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.3 21 3 13.7 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.24.2 2.45.57 3.57a1 1 0 0 1-.24 1.02l-2.21 2.2Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "wa":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M20 11.5a7.9 7.9 0 0 1-11.7 6.9L4 20l1.7-4.1A8 8 0 1 1 20 11.5Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M9.2 9.1c.2-.5.4-.5.7-.5h.6c.2 0 .4 0 .5.3l.8 1.8c.1.2.1.4 0 .6l-.4.5c-.1.1-.1.3 0 .4.5.9 1.3 1.7 2.2 2.2.1.1.3.1.4 0l.5-.4c.2-.1.4-.1.6 0l1.8.8c.3.1.3.3.3.5v.6c0 .3 0 .5-.5.7-.5.2-1.6.5-3.1-.1-1.5-.6-3.3-2.4-4-4-.6-1.5-.3-2.6-.1-3.1Z"
            fill="currentColor"
            opacity="0.9"
          />
        </svg>
      );
    case "menu":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case "x":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case "ig":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4Z"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <path d="M12 8.2a3.8 3.8 0 1 0 0 7.6 3.8 3.8 0 0 0 0-7.6Z" stroke="currentColor" strokeWidth="1.6" />
          <path d="M17.5 6.5h.01" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case "fb":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M14 8h2V5h-2c-2.2 0-4 1.8-4 4v2H8v3h2v7h3v-7h2.2l.8-3H13V9c0-.6.4-1 1-1Z"
            fill="currentColor"
            opacity="0.9"
          />
        </svg>
      );
  }
}

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  const nav: NavItem[] = useMemo(
    () => [
      { label: "Acasă", href: "/" },
      { label: "Despre", href: "/#despre" },
      { label: "Tratamente", href: "/#tratamente" },
      { label: "Întrebări", href: "/#faq" },
      { label: "Contact", href: "/contact" },
    ],
    []
  );

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="header">
      {/* Main nav */}
      <div
        className="transition-all bg-black/90 backdrop-blur-xl border-b border-white/10"
      >
        <div className="mx-auto max-w-6xl px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <Image
              src="/logo.png"
              alt="Deos Dental"
              width={160}
              height={48}
              className="h-12 w-auto"
              priority
            />
          </Link>

          <nav className="hidden lg:flex items-center gap-8 text-sm">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-white/80 hover:text-white transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link href="/contact" className="lux-btn-gold hidden md:inline-flex">
              Programează-te
            </Link>

            <button
              onClick={() => setOpen((v) => !v)}
              className="lg:hidden rounded-xl px-3 py-2 border border-white/15 bg-black/30 text-white"
              aria-label="Open menu"
            >
              {open ? <Icon name="x" /> : <Icon name="menu" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden">
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setOpen(false)} />
          <div className="fixed right-0 top-0 h-full w-[min(92vw,420px)] bg-ink2 text-paper border-l border-white/10 shadow-softDark">
            <div className="p-5 flex items-center justify-between border-b border-white/10">
              <div className="flex items-center gap-3">
                <Image src="/logo.png" alt="Deos Dental" width={140} height={42} className="h-10 w-auto" />
              </div>
              <button
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-2 border border-white/15 bg-black/30"
                aria-label="Close menu"
              >
                <Icon name="x" />
              </button>
            </div>

            <div className="p-5 space-y-2">
              {nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-xl px-4 py-3 bg-black/20 border border-white/10 hover:border-gold/40 hover:bg-black/30 transition"
                >
                  {item.label}
                </Link>
              ))}

              <div className="pt-4 space-y-2">
                <div className="block rounded-xl px-4 py-3 border border-white/10">
                  <span className="inline-flex items-center gap-2">
                    <span className="text-gold"><Icon name="phone" /></span>
                  <span>Sună: {PHONE}</span>
                  </span>
                </div>
                <div className="block rounded-xl px-4 py-3 border border-white/10">
                  <span className="inline-flex items-center gap-2">
                    <span className="text-gold"><Icon name="wa" /></span>
                    <span>WhatsApp</span>
                  </span>
                </div>
                <div className="lux-btn-gold w-full justify-center">
                  Programează-te
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
