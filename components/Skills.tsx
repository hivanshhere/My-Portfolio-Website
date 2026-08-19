import MotionSection from "@/components/MotionSection";
import SectionHeader from "@/components/SectionHeader";
import { skillGroups } from "@/data/skills";

export default function Skills() {
  return (
    <MotionSection id="skills" className="section-padding bg-white/[0.025]">
      <div className="section-shell">
        <SectionHeader eyebrow="Skills" title="A growing toolkit across web, backend, databases, and AI." />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group) => (
            <div key={group.title} className="glass rounded-2xl p-6">
              <h3 className="font-display text-lg font-semibold text-white">{group.title}</h3>
              <div className="mt-5 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span key={skill} className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-2 text-sm text-slate-200">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </MotionSection>
  );
}
