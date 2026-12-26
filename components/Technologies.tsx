"use client";

import SectionHeader from "@/components/SectionHeader";

const skillGroups = [
  {
    category: "Backend & Systems",
    items: [
      "Node.js",
      "TypeScript",
      "Express",
      "Python",
      "FastAPI",
      "WebSockets",
      "Server-Sent Events",
      "RBAC & Multi-Tenancy",
    ],
  },
  {
    category: "Frontend",
    items: [
      "Next.js",
      "React 19",
      "Tailwind CSS",
      "shadcn/ui",
      "Framer Motion",
      "Web Audio API",
    ],
  },
  {
    category: "AI & Voice",
    items: [
      "Pipecat",
      "Deepgram STT",
      "Cartesia TTS",
      "Google Gemini",
      "RAG Pipelines",
      "LLM Function Calling",
      "Azure AI Speech",
    ],
  },
  {
    category: "Data & Infrastructure",
    items: [
      "PostgreSQL",
      "Prisma",
      "Kysely",
      "MongoDB",
      "Redis",
      "BullMQ",
      "AWS (S3, SES, Kendra, SQS)",
      "Vercel Sandbox",
    ],
  },
];

export default function Technologies() {
  return (
    <section id="technologies" className="section-wrapper w-full">
      <SectionHeader
        title="Skills"
        subtitle="Core technologies and systems I use to ship production software."
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {skillGroups.map((group) => (
          <div
            key={group.category}
            className="rounded-lg border border-border bg-card p-5"
          >
            <h3 className="font-mono text-xs font-medium uppercase tracking-wider text-foreground">
              {group.category}
            </h3>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {group.items.map((item) => (
                <span
                  key={item}
                  className="rounded-md border border-border bg-background px-2.5 py-1 font-mono text-xs text-muted-foreground"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
