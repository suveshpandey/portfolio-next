"use client";

import { Download } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { CONTACT } from "@/lib";

const external = { target: "_blank", rel: "noopener noreferrer" } as const;

const atAGlance = [
  { label: "Current designation", value: "Associate Software Engineer at Euron" },
  { label: "Education", value: "B.Tech IT (2023 – 2027)" },
  { label: "Based in", value: "Madhya Pradesh, India" },
  { label: "Codeforces", value: "Pupil" },
];

export default function HeroSection() {
  return (
    <section id="top" className="pt-12 pb-12 sm:pt-16 sm:pb-14">
      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[1.35fr_0.9fr] lg:gap-12">
        {/* Left: Intro */}
        <div>
          <p className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-muted-foreground">
            AI &amp; Full-Stack Engineer · Euron
          </p>

          <h1 className="mt-3 text-2xl font-semibold tracking-tight text-foreground sm:text-[1.75rem]">
            Suvesh Pandey
          </h1>

          <p className="mt-4 text-lg leading-snug text-foreground/90 sm:text-xl">
            An AI &amp; full-stack engineer building AI agents, real-time voice
            systems, RAG, and production web applications.
          </p>

          <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-muted-foreground">
            B.Tech IT student and Codeforces Pupil. I ship across TypeScript,
            Next.js, Node.js, FastAPI, and AWS. Outside work I&apos;m building{" "}
            <span className="font-medium text-foreground">Intervio.ai</span>, an
            AI voice interviewer.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-none bg-foreground px-4 py-2 text-sm font-medium text-background transition-opacity hover:opacity-90"
            >
              Get in touch
            </a>
            <a
              href="#experience"
              className="inline-flex items-center justify-center rounded-none border border-border bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
            >
              View experience
            </a>
            <a
              href="/suvesh_resume.pdf"
              download="Suvesh_Pandey_Resume.pdf"
              className="inline-flex items-center justify-center gap-1.5 rounded-none border border-border bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
            >
              <Download className="h-3.5 w-3.5 text-muted-foreground" />
              Resume
            </a>

            <div className="ml-1 flex items-center gap-3.5 text-muted-foreground">
              <a
                href={CONTACT.github}
                {...external}
                aria-label="GitHub"
                className="transition-colors hover:text-foreground"
              >
                <FaGithub className="h-[18px] w-[18px]" />
              </a>
              <a
                href={CONTACT.linkedin}
                {...external}
                aria-label="LinkedIn"
                className="transition-colors hover:text-foreground"
              >
                <FaLinkedin className="h-[18px] w-[18px]" />
              </a>
              <a
                href={CONTACT.twitter}
                {...external}
                aria-label="X (Twitter)"
                className="transition-colors hover:text-foreground"
              >
                <FaXTwitter className="h-[18px] w-[18px]" />
              </a>
            </div>
          </div>
        </div>

        {/* Right: At a glance table */}
        <div className="overflow-hidden rounded-none border border-border bg-background">
          <div className="border-b border-border bg-card px-4 py-2.5 text-xs font-semibold text-foreground">
            At a glance
          </div>
          <dl className="divide-y divide-border text-sm">
            {atAGlance.map((row) => (
              <div
                key={row.label}
                className="grid grid-cols-[1fr_auto] items-center gap-4 px-4 py-2.5"
              >
                <dt className="text-muted-foreground">{row.label}</dt>
                <dd className="text-right font-medium text-foreground">
                  {row.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
