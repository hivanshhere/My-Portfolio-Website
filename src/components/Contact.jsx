import emailjs from "@emailjs/browser";
import { Github, Linkedin, Mail, Send } from "lucide-react";
import { useState } from "react";
import SectionHeader from "./SectionHeader.jsx";

const contacts = [
  { label: "Email", value: "mittalvansh2693@gmail.com", href: "mailto:mittalvansh2693@gmail.com", icon: Mail },
  { label: "LinkedIn", value: "linkedin.com/in/vansh-mittal-753110283", href: "https://www.linkedin.com/in/vansh-mittal-753110283/", icon: Linkedin },
  { label: "GitHub", value: "github.com/hivanshhere", href: "https://github.com/hivanshhere", icon: Github },
];

const emailConfig = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || "service_4qoaca9",
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "template_5aject3",
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "JHRifGBstffcUJ1Bq",
};

export default function Contact() {
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus("");

    const formData = new FormData(form);
    const name = formData.get("name")?.toString().trim();
    const email = formData.get("email")?.toString().trim();
    const message = formData.get("message")?.toString().trim();

    if (!name || !email || !message) {
      setStatus("Please fill in your name, email, and message.");
      return;
    }

    setSending(true);
    try {
      await emailjs.send(
        emailConfig.serviceId,
        emailConfig.templateId,
        {
          name,
          from_name: name,
          user_name: name,
          email,
          from_email: email,
          reply_to: email,
          user_email: email,
          message,
          to_name: "Vansh Mittal",
        },
        { publicKey: emailConfig.publicKey },
      );
      setStatus("Message sent successfully.");
      form.reset();
    } catch {
      setStatus("Message could not be sent right now. Please use the email link instead.");
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact">
      <div className="section-shell">
        <SectionHeader kicker="Contact" title="Let's build something meaningful.">
          Reach out for software development, full-stack projects, or AI-oriented application ideas.
        </SectionHeader>

        <div className="mt-10 grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="space-y-4">
            {contacts.map(({ label, value, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noreferrer" : undefined}
                className="flex items-center gap-4 rounded-md border border-line bg-panel/70 p-4 transition hover:border-cyan/60"
              >
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-cyan/10 text-cyan">
                  <Icon size={20} aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block text-sm text-slate-400">{label}</span>
                  <span className="block break-words font-semibold text-white">{value}</span>
                </span>
              </a>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="rounded-md border border-line bg-panel/80 p-5 shadow-glow sm:p-6">
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block">
                <span className="mb-2 block text-sm font-semibold text-slate-200">Name</span>
                <input
                  name="name"
                  required
                  className="min-h-12 w-full rounded-md border border-line bg-ink px-4 text-white transition placeholder:text-slate-500 focus:border-cyan"
                  placeholder="Your name"
                />
              </label>
              <label className="block">
                <span className="mb-2 block text-sm font-semibold text-slate-200">Email</span>
                <input
                  type="email"
                  name="email"
                  required
                  className="min-h-12 w-full rounded-md border border-line bg-ink px-4 text-white transition placeholder:text-slate-500 focus:border-cyan"
                  placeholder="you@example.com"
                />
              </label>
            </div>
            <label className="mt-5 block">
              <span className="mb-2 block text-sm font-semibold text-slate-200">Message</span>
              <textarea
                name="message"
                required
                rows="6"
                className="w-full resize-y rounded-md border border-line bg-ink px-4 py-3 text-white transition placeholder:text-slate-500 focus:border-cyan"
                placeholder="Tell me about your project"
              />
            </label>
            <button type="submit" disabled={sending} className="btn-primary mt-5 w-full sm:w-auto disabled:cursor-not-allowed disabled:opacity-60">
              <Send size={17} aria-hidden="true" />
              {sending ? "Sending..." : "Send Message"}
            </button>
            {status ? <p className="mt-4 text-sm leading-6 text-slate-300" role="status">{status}</p> : null}
          </form>
        </div>
      </div>
    </section>
  );
}
