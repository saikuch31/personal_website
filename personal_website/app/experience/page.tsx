const experience = [
  {
    role: "Software Engineer Intern",
    company: "Granite Telecommunications",
    location: "Quincy, MA",
    timeframe: "June 2025 - August 2025",
    highlights: [
      "Developed an LLM-driven ticket automation system using Python, LangGraph, and DSPy to extract, classify, and troubleshoot service tickets, improving efficiency by 80%.",
      "Automated ticket creation and extraction on customer portals with Stagehand SDK and REST APIs, and implemented observability and tracing using OpenLit.",
      "Contributed to a scalable pipeline with Kafka and PostgreSQL to support real-time data processing and storage.",
    ],
    skills: [
      "Python",
      "LangGraph",
      "DSPy",
      "REST APIs",
      "OpenLit",
      "Kafka",
      "PostgreSQL",
    ],
  },
  {
    role: "AI/ML and Data Science Intern",
    company: "Dhanush InfoTech",
    location: "Hyderabad, TS, India",
    timeframe: "June 2024 - August 2024",
    highlights: [
      "Developed a speech recognition data entry system using Python and Django that captured voice input, increasing data entry speed by 60% with 80% accuracy across 10 English accents.",
      "Built a face recognition attendance tracker with Python, Flask, and SQLite, automating check-ins across multiple office floors and streamlining timekeeping by over 70%.",
      "Designed a secure hospital management system for 90+ employees with role-based access and CSRF protection.",
    ],
    skills: [
      "Python",
      "Django",
      "Flask",
      "SQLite",
      "Speech Recognition",
      "Computer Vision",
      "Web Security",
    ],
  },
  {
    role: "Teaching Assistant",
    company: "Villanova University",
    location: "Villanova, PA",
    timeframe: "August 2024 - Present",
    highlights: [
      "Assisted teaching CSC 2053: Platform-Based Computing, covering React, Python, and front-end engineering.",
      "Assisted teaching CSC 1051: Algorithms and Data Structures I, covering fundamentals of programming in Java.",
      "Held weekly office hours for both classes to mentor and review with 60+ students.",
    ],
    skills: ["React", "Python", "Java", "Algorithms", "Data Structures", "Mentorship"],
  },
];

export default function ExperiencePage() {
  return (
    <div className="grid gap-10">
      <section className="grid gap-6">
        <p className="text-xs uppercase tracking-[0.4em] text-zinc-400">
          Experience
        </p>
        <h1 className="text-4xl font-semibold leading-tight text-white sm:text-5xl">
          Internship and teaching experience.
        </h1>
      </section>

      <section className="grid gap-6">
        {experience.map((item) => (
          <div
            key={`${item.role}-${item.company}`}
            className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-6 shadow-[0_20px_70px_rgba(0,0,0,0.3)]"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-xl font-semibold text-white">
                  {item.role}
                </h2>
                <p className="text-sm uppercase tracking-[0.3em] text-zinc-400">
                  {item.company}
                </p>
                <p className="mt-1 text-sm text-zinc-400">{item.location}</p>
              </div>
              <p className="text-xs uppercase tracking-[0.25em] text-zinc-400">
                {item.timeframe}
              </p>
            </div>
            <ul className="mt-4 grid gap-2 text-sm leading-relaxed text-zinc-300">
              {item.highlights.map((highlight) => (
                <li key={highlight} className="list-disc ml-5">
                  {highlight}
                </li>
              ))}
            </ul>
            <div className="pointer-events-none absolute inset-0 bg-[#0f1115]/95 opacity-0 transition duration-300 group-hover:opacity-100 group-focus-within:opacity-100" />
            <div className="pointer-events-none absolute inset-0 flex flex-col justify-center gap-4 p-6 opacity-0 transition duration-300 group-hover:opacity-100 group-focus-within:opacity-100">
              <p className="text-xs uppercase tracking-[0.35em] text-zinc-300">
                Skills Learned
              </p>
              <div className="flex flex-wrap gap-2">
                {item.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-white/20 px-3 py-1 text-xs uppercase tracking-[0.2em] text-zinc-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
