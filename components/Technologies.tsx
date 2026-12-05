"use client";

const pillars = [
  {
    num: "01",
    category: "Backend",
    items: [
      "Node.js, TypeScript & Express",
      "Python & FastAPI microservices",
      "WebSockets, SSE & RBAC",
    ],
  },
  {
    num: "02",
    category: "Frontend",
    items: [
      "Next.js & React 19",
      "Tailwind CSS & shadcn/ui",
      "Web Audio API & real-time UI",
    ],
  },
  {
    num: "03",
    category: "AI & Voice",
    items: [
      "Pipecat, Deepgram & Cartesia",
      "RAG pipelines & Gemini",
      "Autonomous agents & tool use",
    ],
  },
  {
    num: "04",
    category: "Infra & Data",
    items: [
      "PostgreSQL, Prisma & Kysely",
      "Redis, BullMQ & MongoDB",
      "AWS (S3, SES, Kendra, SQS)",
    ],
  },
];

export default function Technologies() {
  return (
    <section id="technologies" className="section-wrapper w-full">
      <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
        <div className="flex flex-wrap items-baseline gap-3">
          <h2 className="text-xl font-bold tracking-tight text-foreground">
            What I work on
          </h2>
          <span className="text-sm text-muted-foreground">
            Not tied to one stack.
          </span>
        </div>
        <a
          href="#about"
          className="text-sm font-medium text-blue-600 transition-colors hover:text-blue-700"
        >
          More about me →
        </a>
      </div>

      <div className="grid grid-cols-1 divide-y divide-border border border-border sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
        {pillars.map((pillar) => (
          <div
            key={pillar.num}
            className="flex flex-col gap-2.5 p-5 sm:border-b sm:border-border lg:border-b-0"
          >
            <span className="font-mono text-xs text-muted-foreground">
              {pillar.num}
            </span>
            <h3 className="text-base font-semibold text-foreground">
              {pillar.category}
            </h3>
            <ul className="mt-0.5 flex list-disc flex-col gap-1.5 pl-4 text-sm text-muted-foreground marker:text-muted-foreground/50">
              {pillar.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
