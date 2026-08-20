import { Award } from "lucide-react";
import { certifications } from "../data/certifications.js";
import SectionHeader from "./SectionHeader.jsx";

export default function Certifications() {
  return (
    <section id="certifications" className="border-y border-white/10 bg-panel/30">
      <div className="section-shell">
        <SectionHeader kicker="Certifications" title="Certifications & achievements." />
        {certifications.length ? (
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {certifications.map((certificate) => (
              <article key={certificate.name} className="rounded-md border border-line bg-ink/70 p-5">
                <Award className="mb-4 text-cyan" size={24} aria-hidden="true" />
                <h3 className="font-display text-xl font-semibold">{certificate.name}</h3>
                <p className="mt-2 text-slate-300">{certificate.organization}</p>
                <p className="mt-1 text-sm text-slate-400">{certificate.date}</p>
                {certificate.credentialUrl ? (
                  <a className="mt-4 inline-flex font-semibold text-cyan hover:text-white" href={certificate.credentialUrl} target="_blank" rel="noreferrer">
                    View credential
                  </a>
                ) : null}
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-10 rounded-md border border-line bg-ink/70 p-6">
            <Award className="mb-4 text-cyan" size={24} aria-hidden="true" />
            <p className="max-w-2xl leading-7 text-slate-300">
              Certificate details can be added here when verified information is available. The section is intentionally minimal to avoid unsupported claims.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
