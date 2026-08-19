import MotionSection from "@/components/MotionSection";
import SectionHeader from "@/components/SectionHeader";

export default function About() {
  return (
    <MotionSection id="about" className="section-padding">
      <div className="section-shell">
        <SectionHeader
          eyebrow="About"
          title="Building practical applications while growing as a software engineer."
          description="Vansh Mittal is a B.Tech Computer Science Engineering student at Graphic Era University, pursuing the 2023-2027 batch with a CGPA of 8.0."
        />
        <div className="grid gap-4 md:grid-cols-3">
          {[
            "Focused on full-stack development with JavaScript, Node.js, Express, React, Flask, MongoDB, and MySQL.",
            "Exploring AI and Data Science through applied projects, including Gemini-powered student assistance workflows.",
            "Interested in software that solves visible problems: grocery ordering, warehouse flows, chatbot assistance, and security simulations."
          ].map((item) => (
            <div key={item} className="glass rounded-2xl p-6 text-sm leading-7 text-slate-300">
              {item}
            </div>
          ))}
        </div>
      </div>
    </MotionSection>
  );
}
