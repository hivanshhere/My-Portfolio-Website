import { Calendar, GraduationCap, TrendingUp } from "lucide-react";
import SectionHeader from "./SectionHeader.jsx";

export default function Education() {
  return (
    <section id="education">
      <div className="section-shell">
        <SectionHeader kicker="Education" title="Academic background." />
        <div className="mt-10 rounded-md border border-line bg-panel/80 p-6 shadow-glow">
          <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
            <div>
              <GraduationCap className="mb-4 text-cyan" size={28} aria-hidden="true" />
              <h3 className="font-display text-2xl font-bold text-white">B.Tech in Computer Science Engineering</h3>
              <p className="mt-2 text-lg font-semibold text-slate-200">Graphic Era University</p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-md border border-white/10 bg-white/[0.04] p-4">
                <Calendar className="mb-2 text-cyan" size={20} aria-hidden="true" />
                <p className="text-sm text-slate-400">Duration</p>
                <p className="font-bold text-white">2023-2027</p>
              </div>
              <div className="rounded-md border border-white/10 bg-white/[0.04] p-4">
                <TrendingUp className="mb-2 text-cyan" size={20} aria-hidden="true" />
                <p className="text-sm text-slate-400">CGPA</p>
                <p className="font-bold text-white">8.0</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
