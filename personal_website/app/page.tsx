export default function Home() {
  return (
    <div id="top" className="grid gap-20">
      <section id="intro" className="grid gap-8">
        <div className="grid gap-4">
          <p className="text-xs uppercase tracking-[0.4em] text-sky-300">
            Introduction
          </p>
          <h1 className="text-4xl font-semibold leading-tight text-white sm:text-5xl">
            A quick snapshot.
          </h1>
        </div>
        <div className="grid gap-6 md:grid-cols-[220px_1fr] md:items-start">
          <div className="flex items-center justify-center">
            <div className="h-[220px] w-[220px] overflow-hidden rounded-3xl border border-white/15 bg-white/5">
              <img
                src="/headshot.jpg"
                alt="Headshot"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <p className="text-lg leading-relaxed text-zinc-300">
              I’m a product-focused engineer with a love for clean interfaces,
              thoughtful systems, and stories that connect people to technology.
              I build with intention, balancing precision with warmth.
            </p>
            <p className="mt-4 text-sm uppercase tracking-[0.25em] text-zinc-400">
              Based in Your City · Open to collaboration
            </p>
          </div>
        </div>
      </section>

      <section className="grid gap-8">
        <p className="text-xs uppercase tracking-[0.4em] text-cyan-300">
          Design · Engineering · Story
        </p>
        <h1 className="text-4xl font-semibold leading-tight text-white sm:text-6xl">
          I build crisp, human-centered products that feel inevitable.
        </h1>
        <p className="max-w-2xl text-lg leading-relaxed text-zinc-300">
          This is a living space for my projects, background, and writing. I
          focus on product strategy, thoughtful UI, and the systems that make
          teams faster.
        </p>
        <div className="flex flex-wrap gap-4 text-sm uppercase tracking-[0.25em]">
          <a
            className="rounded-full border border-cyan-400/60 px-5 py-3 text-cyan-100 transition hover:border-cyan-200 hover:text-white"
            href="/about"
          >
            Read My Story
          </a>
          <a
            className="rounded-full border border-orange-400/60 px-5 py-3 text-orange-100 transition hover:border-orange-200 hover:text-white"
            href="/experience"
          >
            View Experience
          </a>
          <a
            className="rounded-full border border-white/20 px-5 py-3 text-zinc-200 transition hover:border-white/50 hover:text-white"
            href="/education"
          >
            Education
          </a>
        </div>
      </section>

      <section className="grid gap-6">
        <h2 className="text-sm uppercase tracking-[0.35em] text-zinc-400">
          Highlights
        </h2>
        <div className="grid gap-6 md:grid-cols-3">
          {[
            {
              title: "Product Vision",
              body: "I shape product narratives from fuzzy problem statements to crisp launch plans.",
            },
            {
              title: "UI Systems",
              body: "Design systems, motion, and layout mechanics that scale without losing personality.",
            },
            {
              title: "Teams & Delivery",
              body: "Roadmaps, rituals, and tight feedback loops that ship meaningful work.",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-[0_20px_80px_rgba(0,0,0,0.35)]"
            >
              <h3 className="text-lg font-semibold text-white">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section id="about" className="grid gap-8 pt-8">
        <div className="grid gap-4">
          <p className="text-xs uppercase tracking-[0.4em] text-cyan-300">
            About
          </p>
          <h2 className="text-3xl font-semibold leading-tight text-white sm:text-4xl">
            I combine product thinking with craft-forward engineering.
          </h2>
          <p className="max-w-2xl text-lg leading-relaxed text-zinc-300">
            I focus on building interfaces and experiences that feel effortless
            and intentional. I care deeply about the story behind the work, the
            people who use it, and the systems that keep it reliable.
          </p>
        </div>
        <div className="grid gap-4 rounded-2xl border border-white/10 bg-white/5 p-8">
          <h3 className="text-sm uppercase tracking-[0.35em] text-zinc-400">
            What I Value
          </h3>
          <div className="grid gap-3 text-sm leading-relaxed text-zinc-300">
            <p>Clarity over cleverness. Reduce the cognitive load.</p>
            <p>Momentum over perfection. Ship, learn, and refine.</p>
            <p>Depth over noise. Focus on what matters to real people.</p>
          </div>
        </div>
      </section>

      <section id="experience" className="grid gap-8 pt-8">
        <div className="grid gap-4">
          <p className="text-xs uppercase tracking-[0.4em] text-orange-300">
            Experience
          </p>
          <h2 className="text-3xl font-semibold leading-tight text-white sm:text-4xl">
            Work that merges strategy, design, and execution.
          </h2>
          <p className="max-w-2xl text-lg leading-relaxed text-zinc-300">
            I move between zero-to-one and scale-up moments, ensuring product
            direction stays clear while delivery stays sharp.
          </p>
        </div>
        <div className="grid gap-6">
          {[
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
          ].map((item) => (
            <div
              key={`${item.role}-${item.company}`}
              className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-[0_20px_70px_rgba(0,0,0,0.3)]"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="text-xl font-semibold text-white">
                    {item.role}
                  </h3>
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
        </div>
      </section>

      <section id="projects" className="grid gap-8 pt-8">
        <div className="grid gap-4">
          <p className="text-xs uppercase tracking-[0.4em] text-fuchsia-300">
            Projects
          </p>
          <h2 className="text-3xl font-semibold leading-tight text-white sm:text-4xl">
            Personal and academic work with real-world impact.
          </h2>
          <p className="max-w-2xl text-lg leading-relaxed text-zinc-300">
            A snapshot of the things I’ve built, explored, and shipped.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {[
            {
              title: "Atlas Lab",
              type: "Personal Project",
              stack: ["Next.js", "TypeScript", "Tailwind", "Supabase"],
              summary:
                "A lightweight platform for capturing and organizing research notes with fast search.",
            },
            {
              title: "Pulse Tracker",
              type: "Academic Project",
              stack: ["React", "D3.js", "Node", "PostgreSQL"],
              summary:
                "A data visualization dashboard for real-time physiological signals in lab studies.",
            },
            {
              title: "Drift Studio",
              type: "Personal Project",
              stack: ["Framer Motion", "Next.js", "MDX"],
              summary:
                "A portfolio system that blends storytelling with interactive motion design.",
            },
            {
              title: "Civic Lens",
              type: "Academic Project",
              stack: ["Python", "Flask", "Leaflet", "SQLite"],
              summary:
                "A geospatial map that surfaces urban equity data for public policy research.",
            },
          ].map((project) => (
            <article
              key={project.title}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-6 shadow-[0_20px_70px_rgba(0,0,0,0.3)]"
            >
              <div className="flex items-center justify-between text-xs uppercase tracking-[0.3em] text-zinc-400">
                <span>{project.type}</span>
                <span>View Details</span>
              </div>
              <h3 className="mt-4 text-xl font-semibold text-white">
                {project.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                {project.summary}
              </p>

              <div className="pointer-events-none absolute inset-0 bg-[#0f1115]/95 opacity-0 transition duration-300 group-hover:opacity-100" />
              <div className="pointer-events-none absolute inset-0 flex flex-col justify-center gap-4 p-6 opacity-0 transition duration-300 group-hover:opacity-100">
                <p className="text-xs uppercase tracking-[0.35em] text-fuchsia-200">
                  Tech Stack
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-full border border-fuchsia-300/30 px-3 py-1 text-xs uppercase tracking-[0.2em] text-fuchsia-100"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
                <p className="text-sm leading-relaxed text-zinc-200">
                  {project.summary}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="education" className="grid gap-8 pt-8">
        <div className="grid gap-4">
          <p className="text-xs uppercase tracking-[0.4em] text-emerald-300">
            Education
          </p>
          <h2 className="text-3xl font-semibold leading-tight text-white sm:text-4xl">
            Always learning, always refining.
          </h2>
          <p className="max-w-2xl text-lg leading-relaxed text-zinc-300">
            I have a mix of formal education and self-directed learning that
            keeps me grounded in fundamentals and sharp on modern practice.
          </p>
        </div>
        <div className="grid gap-6">
          {[
            {
              program: "B.S. Computer Science",
              school: "University Name",
              timeframe: "2016 — 2020",
              detail:
                "Focus on human-computer interaction and web systems.",
            },
            {
              program: "Design Leadership Certificate",
              school: "Institute Name",
              timeframe: "2021",
              detail:
                "Product strategy, storytelling, and cross-functional alignment.",
            },
          ].map((item) => (
            <div
              key={`${item.program}-${item.school}`}
              className="rounded-2xl border border-white/10 bg-white/5 p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="text-xl font-semibold text-white">
                    {item.program}
                  </h3>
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
        </div>
      </section>
    </div>
  );
}
