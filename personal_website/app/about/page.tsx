export default function AboutPage() {
  return (
    <div className="grid gap-10">
      <section className="grid gap-6">
        <p className="text-xs uppercase tracking-[0.4em] text-cyan-300">
          About
        </p>
        <h1 className="text-4xl font-semibold leading-tight text-white sm:text-5xl">
          I combine product thinking with craft-forward engineering.
        </h1>
        <p className="max-w-2xl text-lg leading-relaxed text-zinc-300">
          I focus on building interfaces and experiences that feel effortless
          and intentional. I care deeply about the story behind the work, the
          people who use it, and the systems that keep it reliable.
        </p>
      </section>

      <section className="grid gap-4 rounded-2xl border border-white/10 bg-white/5 p-8">
        <h2 className="text-sm uppercase tracking-[0.35em] text-zinc-400">
          What I Value
        </h2>
        <div className="grid gap-3 text-sm leading-relaxed text-zinc-300">
          <p>Clarity over cleverness. Reduce the cognitive load.</p>
          <p>Momentum over perfection. Ship, learn, and refine.</p>
          <p>Depth over noise. Focus on what matters to real people.</p>
        </div>
      </section>

      <section className="grid gap-4">
        <h2 className="text-sm uppercase tracking-[0.35em] text-zinc-400">
          Currently
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <h3 className="text-lg font-semibold text-white">
              Building a personal brand
            </h3>
            <p className="mt-3 text-sm text-zinc-300">
              Curating projects, documenting process, and sharing lessons
              learned along the way.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <h3 className="text-lg font-semibold text-white">
              Exploring motion-first UI
            </h3>
            <p className="mt-3 text-sm text-zinc-300">
              Testing subtle interactions that add personality without adding
              friction.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
