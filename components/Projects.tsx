"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, ChevronDown, Github } from "lucide-react";
import { PROJECTS, type ProjectHighlight, type ProjectRepo } from "@/lib";
import SectionHeader from "@/components/SectionHeader";

type ProjectItemData = {
  title: string;
  status?: string;
  image?: string;
  description: string;
  highlights?: ProjectHighlight[];
  technologies: string[];
  live?: string;
  github?: string;
  repos?: ProjectRepo[];
};

function ProjectCard({ project }: { project: ProjectItemData }) {
  const [showHighlights, setShowHighlights] = useState(false);

  return (
    <article className="rounded-none border border-border bg-card p-5 transition-colors hover:border-foreground/20">
      {project.image && (
        <div className="relative mb-4 aspect-[16/9] w-full overflow-hidden rounded-none border border-border bg-secondary">
          <Image
            src={project.image}
            alt={project.title}
            fill
            sizes="(max-width: 768px) 100vw, 700px"
            className="object-cover"
          />
        </div>
      )}

      <div className="flex flex-wrap items-start justify-between gap-2">
        <h3 className="text-base font-semibold tracking-tight text-foreground sm:text-lg">
          {project.title}
        </h3>
        {project.status && (
          <span className="shrink-0 rounded-none border border-accent-border bg-accent-muted px-2.5 py-0.5 font-mono text-[11px] text-accent">
            {project.status}
          </span>
        )}
      </div>

      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
        {project.description}
      </p>

      {project.highlights && project.highlights.length > 0 && (
        <div className="mt-3">
          <button
            type="button"
            onClick={() => setShowHighlights((v) => !v)}
            className="inline-flex items-center gap-1 font-mono text-xs text-accent transition-opacity hover:opacity-80"
          >
            <span>
              {showHighlights
                ? "Hide engineering details"
                : `Engineering details (${project.highlights.length})`}
            </span>
            <ChevronDown
              className={`h-3.5 w-3.5 transition-transform duration-200 ${
                showHighlights ? "rotate-180" : ""
              }`}
            />
          </button>

          {showHighlights && (
            <ul className="mt-2.5 flex list-disc flex-col gap-1.5 pl-4 marker:text-muted-foreground/50">
              {project.highlights.map((h, i) => (
                <li
                  key={i}
                  className="text-xs leading-relaxed text-muted-foreground sm:text-[13px]"
                >
                  {h.label && (
                    <span className="font-medium text-foreground">
                      {h.label} —{" "}
                    </span>
                  )}
                  {h.text}
                </li>
              ))}
            </ul>
          )}
        </div>
      )}

      <div className="mt-4 flex flex-wrap gap-1.5">
        {project.technologies.map((tech) => (
          <span
            key={tech}
            className="rounded-none border border-border bg-secondary px-2 py-0.5 font-mono text-[11px] text-muted-foreground"
          >
            {tech}
          </span>
        ))}
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-border pt-3.5">
        {project.live && (
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-mono text-xs font-medium text-foreground transition-colors hover:text-accent"
          >
            Live Demo
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        )}
        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-mono text-xs text-muted-foreground transition-colors hover:text-foreground"
          >
            <Github className="h-3.5 w-3.5" />
            Source
          </a>
        )}
        {project.repos?.map((repo) => (
          <a
            key={repo.href}
            href={repo.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-mono text-xs text-muted-foreground transition-colors hover:text-foreground"
          >
            <Github className="h-3.5 w-3.5" />
            {repo.label}
          </a>
        ))}
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="section-wrapper w-full">
      <SectionHeader
        title="Projects"
        subtitle="Selected systems, AI products, and full-stack applications."
      />

      <div className="flex flex-col gap-5">
        {(PROJECTS as ProjectItemData[]).map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </section>
  );
}
