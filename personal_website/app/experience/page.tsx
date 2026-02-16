const experience = [
  {
    role: "Product Engineer",
    company: "Company Name",
    timeframe: "2024 — Present",
    focus:
      "Leading interface architecture, design systems, and flagship launches.",
  },
  {
    role: "Frontend Developer",
    company: "Studio Name",
    timeframe: "2022 — 2024",
    focus:
      "Built high-touch marketing sites and interactive product experiences.",
  },
  {
    role: "Design Technologist",
    company: "Agency Name",
    timeframe: "2020 — 2022",
    focus:
      "Prototyped product directions and bridged design intent to production.",
  },
];

export default function ExperiencePage() {
  return (
    <div className="grid gap-10">
      <section className="grid gap-6">
        <p className="text-xs uppercase tracking-[0.4em] text-orange-300">
          Experience
        </p>
        <h1 className="text-4xl font-semibold leading-tight text-white sm:text-5xl">
          Work that merges strategy, design, and execution.
        </h1>
        <p className="max-w-2xl text-lg leading-relaxed text-zinc-300">
          I move between zero-to-one and scale-up moments, ensuring product
          direction stays clear while delivery stays sharp.
        </p>
      </section>

      <section className="grid gap-6">
        {experience.map((item) => (
          <div
            key={`${item.role}-${item.company}`}
            className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-[0_20px_70px_rgba(0,0,0,0.3)]"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-xl font-semibold text-white">
                  {item.role}
                </h2>
                <p className="text-sm uppercase tracking-[0.3em] text-zinc-400">
                  {item.company}
                </p>
              </div>
              <p className="text-xs uppercase tracking-[0.25em] text-zinc-400">
                {item.timeframe}
              </p>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-zinc-300">
              {item.focus}
            </p>
          </div>
        ))}
      </section>
    </div>
  );
}
