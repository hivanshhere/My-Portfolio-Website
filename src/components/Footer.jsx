import SocialLinks from "./SocialLinks.jsx";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-panel/40">
      <div className="mx-auto flex max-w-6xl flex-col gap-5 px-5 py-8 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <div>
          <p className="font-display text-lg font-bold text-white">Vansh Mittal</p>
          <p className="mt-1 text-sm text-slate-400">Full Stack Developer | AI & Data Science</p>
        </div>
        <SocialLinks showEmail={false} />
      </div>
    </footer>
  );
}
