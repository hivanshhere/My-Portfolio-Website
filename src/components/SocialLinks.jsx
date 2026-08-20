import { Github, Linkedin, Mail } from "lucide-react";

const links = [
  {
    label: "GitHub",
    href: "https://github.com/hivanshhere",
    icon: Github,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/vansh-mittal-753110283/",
    icon: Linkedin,
  },
  {
    label: "Email",
    href: "mailto:mittalvansh2693@gmail.com",
    icon: Mail,
  },
];

export default function SocialLinks({ showEmail = true, className = "" }) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {links
        .filter((link) => showEmail || link.label !== "Email")
        .map(({ label, href, icon: Icon }) => (
          <a
            key={label}
            href={href}
            target={href.startsWith("http") ? "_blank" : undefined}
            rel={href.startsWith("http") ? "noreferrer" : undefined}
            aria-label={label}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-line bg-white/5 text-slate-200 transition hover:-translate-y-0.5 hover:border-cyan hover:text-cyan"
          >
            <Icon size={19} aria-hidden="true" />
          </a>
        ))}
    </div>
  );
}
