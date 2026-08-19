import Link from "next/link";
import { siteConfig } from "@/config/site";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 py-8">
      <div className="section-shell flex flex-col gap-3 text-sm text-slate-400 md:flex-row md:items-center md:justify-between">
        <p>© 2026 Vansh Mittal. Built with Next.js, TypeScript, Tailwind CSS, and Framer Motion.</p>
        <Link href={siteConfig.github} target="_blank" rel="noreferrer" className="focus-ring rounded-full text-slate-300 hover:text-cyan">
          github.com/hivanshhere
        </Link>
      </div>
    </footer>
  );
}
