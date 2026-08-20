import { Github, Linkedin, Mail, Phone } from "lucide-react";
import Link from "next/link";
import MotionSection from "@/components/MotionSection";
import SectionHeader from "@/components/SectionHeader";
import { siteConfig } from "@/config/site";

export default function Contact() {
  return (
    <MotionSection id="contact" className="section-padding">
      <div className="section-shell">
        <SectionHeader eyebrow="Contact" title="Let's build something meaningful." description="For now, the form is frontend-ready and can be connected to an email service or API route when contact details are supplied." />
        <div className="grid gap-5 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="glass rounded-3xl p-6">
            <h3 className="font-display text-xl font-semibold text-white">Connect</h3>
            <div className="mt-5 space-y-3">
              <ContactLink href={siteConfig.github} label="GitHub" icon={<Github size={18} />} />
              <ContactLink href={siteConfig.linkedin} label="LinkedIn" icon={<Linkedin size={18} />} />
              <ContactLink href={siteConfig.email ? `mailto:${siteConfig.email}` : ""} label="Email" icon={<Mail size={18} />} />
              <ContactLink href={siteConfig.phone ? `tel:${siteConfig.phone}` : ""} label="Phone" icon={<Phone size={18} />} />
            </div>
          </div>
          <form className="glass rounded-3xl p-6" aria-label="Contact form">
            <div className="grid gap-4 md:grid-cols-2">
              <label className="text-sm font-medium text-slate-200">
                Name
                <input className="focus-ring mt-2 w-full rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-white placeholder:text-slate-500" name="name" placeholder="Your name" autoComplete="name" />
              </label>
              <label className="text-sm font-medium text-slate-200">
                Email
                <input className="focus-ring mt-2 w-full rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-white placeholder:text-slate-500" name="email" type="email" placeholder="you@example.com" autoComplete="email" />
              </label>
            </div>
            <label className="mt-4 block text-sm font-medium text-slate-200">
              Message
              <textarea className="focus-ring mt-2 min-h-36 w-full resize-y rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-white placeholder:text-slate-500" name="message" placeholder="Tell me about the project or opportunity." />
            </label>
            <button type="button" className="focus-ring mt-5 rounded-full bg-cyan px-6 py-3 font-semibold text-ink transition hover:bg-white">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </MotionSection>
  );
}

function ContactLink({ href, label, icon }: { href: string; label: string; icon: React.ReactNode }) {
  if (!href) {
    return <span className="flex items-center gap-3 rounded-2xl border border-white/10 p-4 text-slate-500">{icon} {label} not configured</span>;
  }
  return (
    <Link href={href} target={href.startsWith("http") ? "_blank" : undefined} rel={href.startsWith("http") ? "noreferrer" : undefined} className="focus-ring flex items-center gap-3 rounded-2xl border border-white/10 p-4 text-slate-200 transition hover:border-cyan/50 hover:text-cyan">
      {icon} {label}
    </Link>
  );
}
