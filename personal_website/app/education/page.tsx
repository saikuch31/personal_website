const education = {
  school: "Villanova University",
  degree: "Bachelor of Science, Computer Science",
  minors: "Cognitive Science, Philosophy",
  location: "Villanova, PA",
  timeframe: "August 2022 - May 2026",
  coursework: [
    "Algorithms and Data Structures",
    "Software Engineering",
    "Database Systems",
    "Machine Learning",
  ],
};

export default function EducationPage() {
  return (
    <div className="grid gap-10">
      <section className="grid gap-4">
        <p className="text-sm text-zinc-400">Education</p>
        <h1 className="text-4xl font-semibold leading-tight text-white sm:text-5xl">
          {education.school}
        </h1>
        <p className="max-w-2xl text-lg leading-relaxed text-zinc-300">
          {education.degree} with minors in {education.minors}.
        </p>
      </section>

      <section className="rounded-2xl border border-white/10 bg-white/5 p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h2 className="text-xl font-semibold text-white">
              {education.degree}
            </h2>
            <p className="mt-1 text-sm text-zinc-400">{education.location}</p>
          </div>
          <p className="text-sm text-zinc-400">{education.timeframe}</p>
        </div>
        <p className="mt-4 text-sm leading-relaxed text-zinc-300">
          Minors: {education.minors}
        </p>
        <p className="mt-4 text-sm text-zinc-400">Related Coursework</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {education.coursework.map((course) => (
            <span
              key={course}
              className="rounded-full border border-white/15 px-3 py-1 text-sm text-zinc-300"
            >
              {course}
            </span>
          ))}
        </div>
      </section>
    </div>
  );
}
