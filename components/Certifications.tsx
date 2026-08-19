import MotionSection from "@/components/MotionSection";
import SectionHeader from "@/components/SectionHeader";
import { certifications } from "@/data/certifications";

export default function Certifications() {
  return (
    <MotionSection className="section-padding">
      <div className="section-shell">
        <SectionHeader
          eyebrow="Certifications / Achievements"
          title="A clean space for verified credentials."
          description="No certifications have been added yet. This section is data-driven and ready for real certificate titles, issuers, dates, and credential links."
        />
        {certifications.length > 0 ? (
          <div className="grid gap-4 md:grid-cols-2">
            {certifications.map((certificate) => (
              <article key={`${certificate.title}-${certificate.issuer}`} className="glass rounded-2xl p-6">
                <h3 className="font-display text-xl font-semibold text-white">{certificate.title}</h3>
                <p className="mt-2 text-slate-300">{certificate.issuer}</p>
                {certificate.date ? <p className="mt-2 text-sm text-slate-400">{certificate.date}</p> : null}
              </article>
            ))}
          </div>
        ) : (
          <div className="glass rounded-2xl p-6 text-sm text-slate-300">Verified certifications can be added in data/certifications.ts.</div>
        )}
      </div>
    </MotionSection>
  );
}
