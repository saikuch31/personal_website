import Image from "next/image";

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

const experiences = [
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
      "Stagehand SDK",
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
      "Developed a speech recognition data entry system using Python and Django that captured voice input and increased data entry speed by 60% with 80% accuracy across 10 English accents.",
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
      "Role-Based Access Control",
      "CSRF Protection",
    ],
  },
  {
    role: "Teaching Assistant",
    company: "Villanova University",
    location: "Villanova, PA",
    timeframe: "August 2024 - Present",
    highlights: [
      "Assisted teaching CSC 2053: Platform-Based Computing, covering React, Python, and front-end engineering.",
      "Assisted teaching CSC 1051: Algorithms and Data Structures I, covering the fundamentals of programming in Java.",
      "Held weekly office hours for both classes to help mentor and review with 60+ students.",
    ],
    skills: [
      "React",
      "Python",
      "Java",
      "Algorithms",
      "Data Structures",
      "Teaching",
      "Mentorship",
    ],
  },
];

const projects = [
  {
    title: "Workout Monitor",
    timeframe: "December 2025",
    type: "Personal Project",
    stack: ["React", "Next.js", "Tailwind CSS"],
    summary:
      "A full-stack workout tracking application with progressive analytics by muscle group and recommendation logic for targeted training.",
  },
  {
    title: "Villanova Marketplace",
    timeframe: "August 2022 - August 2024",
    type: "Academic Project",
    stack: ["Java", "Spring Boot", "AngularJS", "SQL", "Git", "JUnit"],
    summary:
      "Built backend classes and Spring Boot APIs with tests while leading Agile development, mentoring members, and shipping wishlist functionality on top of a SQL-backed application.",
  },
  {
    title: "HBO Max Inventory Optimization",
    timeframe: "November 2024 - December 2024",
    type: "Academic Project",
    stack: ["Python", "Machine Learning", "Random Forest", "XGBoost"],
    summary:
      "Used machine learning, feature engineering, and evaluation workflows to identify content factors tied to retention and improve streaming content strategy.",
  },
];

const technicalSkills = {
  languages: ["Python", "Java", "SQL", "HTML/CSS", "JavaScript"],
  tools: ["AWS", "Postman", "Git", "Docker", "Jira"],
  frameworks: [
    "Django",
    "Flask",
    "Spring Boot",
    "ReactJS",
    "NextJS",
    "FastAPI",
  ],
};

const extracurriculars = [
  {
    title: "Vice President, Community Outreach",
    organization: "VU SAMOSA",
    timeframe: "August 2023 - Present",
    detail:
      "Organized a fall show involving 10+ universities, engaged 700+ attendees, and raised money for UNICEF support initiatives in India.",
  },
  {
    title: "Executive Member",
    organization: "VU Programming Team",
    timeframe: "August 2023 - Present",
    detail:
      "Strengthened expertise in algorithms, complexity analysis, and competitive programming through regular LeetCode and Kattis practice.",
  },
  {
    title: "Inclusion Committee Member",
    organization: "VU Special Olympics",
    timeframe: "August 2022 - Present",
    detail:
      "Served on the Healthy Athletes Committee for Villanova University Special Olympics Fall Fest, the largest annual student-run Special Olympics event in the world.",
  },
];

export default function Home() {
  return (
    <div id="top" className="grid gap-16">
      <section className="grid gap-8">
        <div className="grid gap-6 sm:grid-cols-[220px_1fr] sm:items-start">
          <div className="flex justify-center sm:justify-start">
            <div className="h-[220px] w-[220px] overflow-hidden rounded-2xl border border-white/10 bg-white/5">
              <Image
                src="/headshot.jpg"
                alt="Headshot"
                width={220}
                height={220}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
          <div className="grid gap-4">
            <p className="text-sm text-zinc-400">Computer Science Student</p>
            <h1 className="text-4xl font-semibold leading-tight text-white sm:text-5xl">
              Building software across product, data, and machine learning.
            </h1>
            <p className="max-w-2xl text-lg leading-relaxed text-zinc-300">
              I&apos;m a Villanova computer science student with internship
              experience in software engineering and applied AI/ML. My work
              spans full-stack product development, data systems, and practical
              machine learning.
            </p>
            <p className="text-sm text-zinc-400">{education.location}</p>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <p className="text-sm font-medium text-white">Languages</p>
            <p className="mt-2 text-sm leading-relaxed text-zinc-300">
              {technicalSkills.languages.join(", ")}
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <p className="text-sm font-medium text-white">Tools</p>
            <p className="mt-2 text-sm leading-relaxed text-zinc-300">
              {technicalSkills.tools.join(", ")}
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <p className="text-sm font-medium text-white">Frameworks</p>
            <p className="mt-2 text-sm leading-relaxed text-zinc-300">
              {technicalSkills.frameworks.join(", ")}
            </p>
          </div>
        </div>
      </section>

      <section id="education" className="grid gap-6">
        <div className="grid gap-3">
          <p className="text-sm text-zinc-400">Education</p>
          <h2 className="text-3xl font-semibold text-white sm:text-4xl">
            {education.school}
          </h2>
          <p className="max-w-2xl text-lg text-zinc-300">
            {education.degree} with minors in {education.minors}.
          </p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <h3 className="text-xl font-semibold text-white">
                {education.degree}
              </h3>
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
        </div>
      </section>

      <section id="experience" className="grid gap-6">
        <div className="grid gap-3">
          <p className="text-sm text-zinc-400">Experience</p>
          <h2 className="text-3xl font-semibold text-white sm:text-4xl">
            Internship and teaching experience.
          </h2>
        </div>
        <div className="grid gap-6">
          {experiences.map((item) => (
            <div
              key={`${item.role}-${item.company}`}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-6"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h3 className="text-xl font-semibold text-white">
                    {item.role}
                  </h3>
                  <p className="mt-1 text-sm text-zinc-400">{item.company}</p>
                  <p className="mt-1 text-sm text-zinc-400">{item.location}</p>
                </div>
                <p className="text-sm text-zinc-400">{item.timeframe}</p>
              </div>
              <ul className="mt-4 grid gap-2 text-sm leading-relaxed text-zinc-300">
                {item.highlights.map((highlight) => (
                  <li key={highlight} className="ml-5 list-disc">
                    {highlight}
                  </li>
                ))}
              </ul>
              <div className="pointer-events-none absolute inset-0 bg-[#101216]/95 opacity-0 transition duration-300 group-hover:opacity-100 group-focus-within:opacity-100" />
              <div className="pointer-events-none absolute inset-0 flex flex-col justify-center gap-4 p-6 opacity-0 transition duration-300 group-hover:opacity-100 group-focus-within:opacity-100">
                <p className="text-sm text-zinc-300">Skills Learned</p>
                <div className="flex flex-wrap gap-2">
                  {item.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-white/20 px-3 py-1 text-sm text-zinc-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="projects" className="grid gap-6">
        <div className="grid gap-3">
          <p className="text-sm text-zinc-400">Projects</p>
          <h2 className="text-3xl font-semibold text-white sm:text-4xl">
            Selected academic and personal work.
          </h2>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project) => (
            <article
              key={project.title}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-6"
            >
              <div className="flex items-center justify-between text-sm text-zinc-400">
                <span>{project.type}</span>
                <span>{project.timeframe}</span>
              </div>
              <h3 className="mt-4 text-xl font-semibold text-white">
                {project.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                {project.summary}
              </p>

              <div className="pointer-events-none absolute inset-0 bg-[#101216]/95 opacity-0 transition duration-300 group-hover:opacity-100 group-focus-within:opacity-100" />
              <div className="pointer-events-none absolute inset-0 flex flex-col justify-center gap-4 p-6 opacity-0 transition duration-300 group-hover:opacity-100 group-focus-within:opacity-100">
                <p className="text-sm text-zinc-300">Tech Stack</p>
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-full border border-white/20 px-3 py-1 text-sm text-zinc-200"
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

      <section className="grid gap-6">
        <div className="grid gap-3">
          <p className="text-sm text-zinc-400">Extracurriculars</p>
          <h2 className="text-3xl font-semibold text-white sm:text-4xl">
            Leadership and community involvement.
          </h2>
        </div>
        <div className="grid gap-6">
          {extracurriculars.map((item) => (
            <div
              key={`${item.title}-${item.organization}`}
              className="rounded-2xl border border-white/10 bg-white/5 p-6"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h3 className="text-xl font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm text-zinc-400">
                    {item.organization}
                  </p>
                </div>
                <p className="text-sm text-zinc-400">{item.timeframe}</p>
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
