"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { ArrowUpRight, X } from "lucide-react";
import { FaGithub } from "react-icons/fa";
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

function ProjectModal({
  project,
  onClose,
}: {
  project: ProjectItemData;
  onClose: () => void;
}) {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose]);

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
    >
      <div
        className="relative max-h-[88vh] w-full max-w-4xl overflow-y-auto overscroll-contain rounded-lg border border-border bg-background shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Header */}
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 rounded-t-lg border-b border-border bg-background px-6 py-4">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-lg font-semibold tracking-tight text-foreground sm:text-xl">
                {project.title}
              </h3>
              {project.status && (
                <span className="rounded-md border border-border bg-card px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  {project.status}
                </span>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-border bg-background text-muted-foreground transition-colors hover:text-foreground"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-6">
          {/* Optional image */}
        {project.image && (
          <div className="relative mt-5 aspect-[16/9] w-full overflow-hidden rounded-md border border-border bg-secondary">
            <Image
              src={project.image}
              alt={project.title}
              fill
              sizes="(max-width: 768px) 100vw, 640px"
              className="object-cover"
            />
          </div>
        )}

        {/* Description */}
        <p className="mt-5 text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
          {project.description}
        </p>

        {/* Engineering Highlights */}
        {project.highlights && project.highlights.length > 0 && (
          <div className="mt-6">
            <h4 className="font-mono text-xs font-medium uppercase tracking-wider text-foreground">
              Engineering Details
            </h4>
            <ul className="mt-3 flex list-disc flex-col gap-2 pl-4 marker:text-muted-foreground/50">
              {project.highlights.map((h, i) => (
                <li
                  key={i}
                  className="text-sm leading-relaxed text-muted-foreground"
                >
                  {h.label && (
                    <span className="font-medium text-foreground">
                      {h.label} -{" "}
                    </span>
                  )}
                  {h.text}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* All Technologies */}
        <div className="mt-6">
          <h4 className="font-mono text-xs font-medium uppercase tracking-wider text-foreground">
            Tech Stack
          </h4>
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-border bg-card px-2.5 py-1 font-mono text-xs text-muted-foreground"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Links */}
        <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-border pt-4">
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md border border-emerald-600/30 bg-emerald-500/10 px-3.5 py-2 font-mono text-xs font-medium text-emerald-700 transition-colors hover:bg-emerald-500/20 dark:border-emerald-400/30 dark:bg-emerald-400/10 dark:text-emerald-400 dark:hover:bg-emerald-400/20"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-600 dark:bg-emerald-400" />
              Live Demo
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md border border-border bg-background px-3.5 py-2 font-mono text-xs text-foreground transition-colors hover:bg-secondary"
            >
              <FaGithub className="h-3.5 w-3.5" />
              Source
            </a>
          )}
          {project.repos?.map((repo) => (
            <a
              key={repo.href}
              href={repo.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md border border-border bg-background px-3.5 py-2 font-mono text-xs text-foreground transition-colors hover:bg-secondary"
            >
              <FaGithub className="h-3.5 w-3.5" />
              {repo.label}
            </a>
          ))}
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}

function ProjectCard({
  project,
  onOpenDetails,
}: {
  project: ProjectItemData;
  onOpenDetails: () => void;
}) {
  const visibleTech = project.technologies.slice(0, 5);
  const extraTechCount = project.technologies.length - visibleTech.length;

  return (
    <article className="flex flex-col justify-between rounded-lg border border-border bg-card p-5 transition-colors hover:border-foreground/25">
      <div>
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-base font-semibold leading-snug tracking-tight text-foreground">
            {project.title}
          </h3>
          {project.status && (
            <span className="shrink-0 rounded-md border border-border bg-background px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
              {project.status}
            </span>
          )}
        </div>

        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
          {project.description}
        </p>
      </div>

      <div className="mt-4">
        <div className="flex flex-wrap gap-1.5">
          {visibleTech.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-border bg-background px-2 py-0.5 font-mono text-[11px] text-muted-foreground"
            >
              {tech}
            </span>
          ))}
          {extraTechCount > 0 && (
            <span className="rounded-md border border-border bg-background px-2 py-0.5 font-mono text-[11px] text-muted-foreground">
              +{extraTechCount}
            </span>
          )}
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-3">
          <div className="flex flex-wrap items-center gap-3">
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-emerald-600/30 bg-emerald-500/10 px-2.5 py-1 font-mono text-xs font-medium text-emerald-700 transition-colors hover:bg-emerald-500/20 dark:border-emerald-400/30 dark:bg-emerald-400/10 dark:text-emerald-400 dark:hover:bg-emerald-400/20"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-600 dark:bg-emerald-400" />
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
                <FaGithub className="h-3.5 w-3.5" />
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
                <FaGithub className="h-3.5 w-3.5" />
                {repo.label}
              </a>
            ))}
          </div>

          <button
            type="button"
            onClick={onOpenDetails}
            className="rounded-md border border-border bg-background px-2.5 py-1 font-mono text-xs text-foreground transition-colors hover:bg-secondary"
          >
            Details
          </button>
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  const [selectedProject, setSelectedProject] =
    useState<ProjectItemData | null>(null);

  return (
    <section id="projects" className="section-wrapper w-full">
      <SectionHeader
        title="Projects"
        subtitle="Selected systems, AI products, and full-stack applications."
      />

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {(PROJECTS as ProjectItemData[]).map((project) => (
          <ProjectCard
            key={project.title}
            project={project}
            onOpenDetails={() => setSelectedProject(project)}
          />
        ))}
      </div>

      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  );
}
