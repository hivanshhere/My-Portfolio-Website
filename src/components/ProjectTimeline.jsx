import { motion } from "framer-motion";
import { Bot, Boxes, Network, ShoppingBasket } from "lucide-react";
import SectionHeader from "./SectionHeader.jsx";

const timeline = [
  {
    number: "01",
    title: "FreshMart",
    label: "Full-stack grocery platform",
    summary:
      "Built a store-focused grocery ordering flow with customer accounts, carts, addresses, product uploads, inventory, reviews, complaints, and delivery logic.",
    stack: ["Node.js", "Express.js", "MongoDB", "REST APIs"],
    icon: ShoppingBasket,
  },
  {
    number: "02",
    title: "CampusBot",
    label: "AI chatbot system",
    summary:
      "Designed a student-focused chatbot experience with React, Flask, Gemini API integration, markdown responses, chat history, themes, and error states.",
    stack: ["React", "Flask", "Gemini API", "Python"],
    icon: Bot,
  },
  {
    number: "03",
    title: "RapidRack",
    label: "Warehouse + DSA application",
    summary:
      "Combined Java software development with graph representation, shortest-path logic, sorting, inventory handling, and a desktop GUI workflow.",
    stack: ["Java", "Swing", "MySQL", "Algorithms"],
    icon: Boxes,
  },
  {
    number: "04",
    title: "Firewall Simulator",
    label: "Network simulation tool",
    summary:
      "Created a Python GUI tool to simulate packet filtering, firewall rules, allowed and blocked traffic, and logging behavior.",
    stack: ["Python", "Tkinter", "Networking", "GUI"],
    icon: Network,
  },
];

export default function ProjectTimeline() {
  return (
    <section id="timeline">
      <div className="section-shell">
        <SectionHeader kicker="Project Timeline" title="How the work evolved.">
          A quick story of how each project strengthened a different part of my software development skill set.
        </SectionHeader>

        <div className="relative mt-12">
          <div className="absolute left-5 top-0 hidden h-full w-px bg-gradient-to-b from-cyan via-blue to-transparent md:block" />
          <div className="space-y-5">
            {timeline.map(({ number, title, label, summary, stack, icon: Icon }, index) => (
              <motion.article
                key={title}
                initial={{ opacity: 0, x: -18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.4, delay: index * 0.07 }}
                className="group relative grid gap-4 rounded-md border border-line bg-panel/75 p-5 shadow-glow transition hover:-translate-y-1 hover:border-cyan/60 md:ml-14 md:grid-cols-[auto_1fr_auto]"
              >
                <div className="absolute -left-[3.45rem] top-6 hidden h-10 w-10 items-center justify-center rounded-md border border-cyan/40 bg-ink text-cyan shadow-[0_0_28px_rgba(36,211,238,0.24)] md:flex">
                  <Icon size={19} aria-hidden="true" />
                </div>

                <div className="flex h-12 w-12 items-center justify-center rounded-md border border-cyan/30 bg-cyan/10 font-display text-sm font-bold text-cyan md:hidden">
                  {number}
                </div>

                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="hidden font-display text-sm font-bold text-cyan md:inline">{number}</span>
                    <h3 className="font-display text-2xl font-bold text-white">{title}</h3>
                    <span className="rounded-md border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-bold text-slate-300">
                      {label}
                    </span>
                  </div>
                  <p className="mt-3 max-w-3xl leading-7 text-slate-300">{summary}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {stack.map((item) => (
                      <span key={item} className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1.5 text-xs font-semibold text-slate-200 transition group-hover:border-cyan/20">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
