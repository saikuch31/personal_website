const education = [
  {
    program: "B.S. Computer Science",
    school: "University Name",
    timeframe: "2016 — 2020",
    detail: "Focus on human-computer interaction and web systems.",
  },
  {
    program: "Design Leadership Certificate",
    school: "Institute Name",
    timeframe: "2021",
    detail: "Product strategy, storytelling, and cross-functional alignment.",
  },
];

export default function EducationPage() {
  return (
    <div className="grid gap-10">
      <section className="grid gap-6">
        <p className="text-xs uppercase tracking-[0.4em] text-emerald-300">
          Education
        </p>
        <h1 className="text-4xl font-semibold leading-tight text-white sm:text-5xl">
          Always learning, always refining.
        </h1>
        <p className="max-w-2xl text-lg leading-relaxed text-zinc-300">
          I have a mix of formal education and self-directed learning that keeps
          me grounded in fundamentals and sharp on modern practice.
        </p>
      </section>

      <section className="grid gap-6">
        {education.map((item) => (
          <div
            key={`${item.program}-${item.school}`}
            className="rounded-2xl border border-white/10 bg-white/5 p-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-xl font-semibold text-white">
                  {item.program}
                </h2>
                <p className="text-sm uppercase tracking-[0.3em] text-zinc-400">
                  {item.school}
                </p>
              </div>
              <p className="text-xs uppercase tracking-[0.25em] text-zinc-400">
                {item.timeframe}
              </p>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-zinc-300">
              {item.detail}
            </p>
          </div>
        ))}
      </section>
    </div>
  );
}
