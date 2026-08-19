import MotionSection from "@/components/MotionSection";
import SectionHeader from "@/components/SectionHeader";

export default function Education() {
  return (
    <MotionSection id="education" className="section-padding bg-white/[0.025]">
      <div className="section-shell">
        <SectionHeader eyebrow="Education" title="Academic foundation in computer science." />
        <div className="glass rounded-3xl p-7 md:p-9">
          <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-center">
            <div>
              <h3 className="font-display text-2xl font-semibold text-white">B.Tech — Computer Science Engineering</h3>
              <p className="mt-3 text-lg text-slate-300">Graphic Era University</p>
              <p className="mt-2 text-sm text-slate-400">2023–2027</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.04] px-6 py-4 text-center">
              <p className="text-sm text-slate-400">CGPA</p>
              <p className="font-display text-3xl font-semibold text-cyan">8.0</p>
            </div>
          </div>
        </div>
      </div>
    </MotionSection>
  );
}
