import { motion } from "framer-motion";
import { Code2, GraduationCap, Lightbulb, Target } from "lucide-react";
import SectionHeader from "./SectionHeader.jsx";

const points = [
  { icon: GraduationCap, title: "B.Tech CSE", text: "Graphic Era University, 2023-2027, CGPA 8.0." },
  { icon: Code2, title: "Full Stack", text: "Comfortable building frontend, backend, database, and API-driven workflows." },
  { icon: Lightbulb, title: "AI & Data Science", text: "Exploring practical AI features with Python, ML libraries, and modern AI APIs." },
  { icon: Target, title: "Problem Solving", text: "Focused on clear software design, useful features, and maintainable implementation." },
];

export default function About() {
  return (
    <section id="about" className="border-t border-white/10 bg-panel/30">
      <div className="section-shell">
        <SectionHeader kicker="About" title="A developer focused on practical systems.">
          I am a Computer Science Engineering student at Graphic Era University, working across full-stack development,
          AI & Data Science, and software development. I like building applications that solve clear problems and help
          me strengthen both product thinking and engineering fundamentals.
        </SectionHeader>

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {points.map(({ icon: Icon, title, text }, index) => (
            <motion.article
              key={title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.35, delay: index * 0.05 }}
              className="rounded-md border border-line bg-ink/70 p-5 transition hover:border-cyan/60"
            >
              <Icon className="mb-4 text-cyan" size={24} aria-hidden="true" />
              <h3 className="font-display text-xl font-semibold">{title}</h3>
              <p className="mt-2 leading-7 text-slate-300">{text}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
