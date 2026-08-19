"use client";

import { Github, Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { siteConfig } from "@/config/site";

const navItems = [
  { label: "Home", href: "#home", id: "home" },
  { label: "About", href: "#about", id: "about" },
  { label: "Skills", href: "#skills", id: "skills" },
  { label: "Projects", href: "#projects", id: "projects" },
  { label: "Education", href: "#education", id: "education" },
  { label: "Contact", href: "#contact", id: "contact" }
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  const ids = useMemo(() => navItems.map((item) => item.id), []);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const current = ids.findLast((id) => {
        const element = document.getElementById(id);
        return element ? element.offsetTop - 140 <= window.scrollY : false;
      });
      if (current) setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [ids]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4">
      <nav
        className={`section-shell glass flex items-center justify-between rounded-full transition-all duration-300 ${
          scrolled ? "h-14 px-4" : "h-16 px-5"
        }`}
        aria-label="Primary navigation"
      >
        <Link href="#home" className="focus-ring rounded-full font-display text-sm font-semibold text-white md:text-base">
          {siteConfig.name}
        </Link>
        <div className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`focus-ring rounded-full px-3 py-2 text-sm transition ${
                active === item.id ? "bg-white/10 text-white" : "text-slate-300 hover:text-white"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </div>
        <div className="hidden items-center gap-2 md:flex">
          <Link
            href={siteConfig.github}
            target="_blank"
            rel="noreferrer"
            className="focus-ring inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-slate-200 hover:border-cyan/50 hover:text-cyan"
            aria-label="Open GitHub profile"
          >
            <Github size={18} />
          </Link>
          <Link
            href={siteConfig.resume}
            className="focus-ring rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink transition hover:bg-cyan"
          >
            Resume
          </Link>
        </div>
        <button
          type="button"
          className="focus-ring inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>
      {open ? (
        <div className="section-shell glass mt-3 rounded-2xl p-3 md:hidden">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="focus-ring block rounded-xl px-4 py-3 text-sm text-slate-200 hover:bg-white/10"
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <div className="mt-2 grid grid-cols-2 gap-2">
            <Link href={siteConfig.github} target="_blank" rel="noreferrer" className="focus-ring rounded-xl border border-white/10 px-4 py-3 text-center text-sm">
              GitHub
            </Link>
            <Link href={siteConfig.resume} className="focus-ring rounded-xl bg-white px-4 py-3 text-center text-sm font-semibold text-ink">
              Resume
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  );
}
