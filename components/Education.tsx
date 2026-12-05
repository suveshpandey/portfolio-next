"use client";

import { GraduationCap } from "lucide-react";
import SectionHeader from "@/components/SectionHeader";

const education = [
  {
    school: "Mahatma Gandhi Chitrakoot Gramodaya Vishwavidyalaya",
    degree: "B.Tech in Information Technology",
    duration: "2023 – 2027",
    detail: "GPA: 8.2 / 10.0 · Chitrakoot, MP",
  },
  {
    school: "CBSE",
    degree: "Senior Secondary (Class 12)",
    duration: "2022 – 2023",
    detail: "Percentage: 80.2%",
  },
];

export default function Education() {
  return (
    <section id="education" className="section-wrapper w-full">
      <SectionHeader title="Education" />

      <div className="relative flex w-full flex-col gap-6">
        <span
          aria-hidden
          className="absolute left-[19px] top-10 bottom-6 w-px bg-border"
        />
        {education.map((edu, idx) => (
          <div key={idx} className="relative z-10 flex items-start gap-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-secondary text-muted-foreground">
              <GraduationCap className="h-4 w-4" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                <div className="min-w-0">
                  <h3 className="text-base font-semibold text-foreground">
                    {edu.school}
                  </h3>
                  <p className="text-sm text-muted-foreground">{edu.degree}</p>
                </div>
                <span className="shrink-0 font-mono text-xs text-muted-foreground">
                  {edu.duration}
                </span>
              </div>
              <p className="mt-1.5 font-mono text-xs text-muted-foreground">
                {edu.detail}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
