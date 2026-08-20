"use client";

import { Download, Github, Linkedin, Mail, Phone, Search, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { siteConfig } from "@/config/site";

type Command = {
  label: string;
  href: string;
  external?: boolean;
  icon?: React.ReactNode;
  disabled?: boolean;
};

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);

  const commands = useMemo<Command[]>(
    () => [
      { label: "Home", href: "#home" },
      { label: "About", href: "#about" },
      { label: "Skills", href: "#skills" },
      { label: "Projects", href: "#projects" },
      { label: "Education", href: "#education" },
      { label: "Contact", href: "#contact" },
      { label: "GitHub", href: siteConfig.github, external: true, icon: <Github size={16} /> },
      { label: "LinkedIn", href: siteConfig.linkedin, external: true, icon: <Linkedin size={16} />, disabled: !siteConfig.linkedin },
      { label: "Email", href: siteConfig.email ? `mailto:${siteConfig.email}` : "", icon: <Mail size={16} />, disabled: !siteConfig.email },
      { label: "Phone", href: siteConfig.phone ? `tel:${siteConfig.phone}` : "", icon: <Phone size={16} />, disabled: !siteConfig.phone },
      { label: "Download Resume", href: siteConfig.resume, icon: <Download size={16} /> }
    ],
    []
  );

  const filtered = commands.filter((command) => command.label.toLowerCase().includes(query.toLowerCase()));

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((value) => !value);
      }
      if (!open) return;
      if (event.key === "Escape") setOpen(false);
      if (event.key === "ArrowDown") {
        event.preventDefault();
        setIndex((value) => Math.min(value + 1, filtered.length - 1));
      }
      if (event.key === "ArrowUp") {
        event.preventDefault();
        setIndex((value) => Math.max(value - 1, 0));
      }
      if (event.key === "Enter" && filtered[index]) {
        event.preventDefault();
        runCommand(filtered[index]);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [filtered, index, open]);

  useEffect(() => setIndex(0), [query, open]);

  const runCommand = (command: Command) => {
    if (command.disabled) return;
    if (command.href.startsWith("#")) {
      document.querySelector(command.href)?.scrollIntoView({ behavior: "smooth" });
    } else if (command.external) {
      window.open(command.href, "_blank", "noopener,noreferrer");
    } else {
      window.location.href = command.href;
    }
    setOpen(false);
  };

  if (!open) {
    return (
      <button
        type="button"
        className="focus-ring fixed bottom-5 right-5 z-40 hidden rounded-full border border-white/10 bg-panel/85 px-4 py-2 text-sm text-slate-200 shadow-glow backdrop-blur md:inline-flex"
        onClick={() => setOpen(true)}
        aria-label="Open command palette"
      >
        Ctrl K
      </button>
    );
  }

  return (
    <div className="fixed inset-0 z-[80] bg-black/60 p-4 backdrop-blur" role="dialog" aria-modal="true" aria-label="Command palette">
      <div className="mx-auto mt-24 max-w-xl overflow-hidden rounded-3xl border border-white/12 bg-panel shadow-glow">
        <div className="flex items-center gap-3 border-b border-white/10 px-5 py-4">
          <Search size={18} className="text-cyan" />
          <input
            autoFocus
            className="w-full bg-transparent text-white outline-none placeholder:text-slate-500"
            placeholder="Search portfolio..."
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            aria-label="Search portfolio commands"
          />
          <button type="button" className="focus-ring rounded-full p-1 text-slate-300 hover:text-white" onClick={() => setOpen(false)} aria-label="Close command palette">
            <X size={18} />
          </button>
        </div>
        <div className="max-h-80 overflow-y-auto p-2">
          {filtered.map((command, commandIndex) => (
            <button
              key={command.label}
              type="button"
              disabled={command.disabled}
              className={`focus-ring flex w-full items-center justify-between rounded-2xl px-4 py-3 text-left text-sm transition ${
                commandIndex === index ? "bg-white/10 text-white" : "text-slate-300"
              } ${command.disabled ? "cursor-not-allowed opacity-45" : "hover:bg-white/[0.07]"}`}
              onClick={() => runCommand(command)}
            >
              <span className="inline-flex items-center gap-3">{command.icon}{command.label}</span>
              {command.disabled ? <span className="text-xs">Not configured</span> : null}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
