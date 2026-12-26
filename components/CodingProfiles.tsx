"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import GitHubCalendar from "react-github-calendar";
import { ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import SectionHeader from "@/components/SectionHeader";

const githubAccounts = [
  {
    id: "personal",
    label: "Personal",
    username: "suveshpandey",
    href: "https://github.com/suveshpandey",
  },
  {
    id: "work",
    label: "Work",
    username: "suvesheuron",
    href: "https://github.com/suvesheuron",
  },
] as const;

const profiles = [
  {
    name: "LeetCode",
    handle: "@suvesh_pandey",
    href: "https://leetcode.com/u/suvesh_pandey/",
    icon: "/images/socialImgs/leetcode-icon.png",
  },
  {
    name: "Codeforces",
    handle: "@suvesh_29",
    badge: "Pupil",
    href: "https://codeforces.com/profile/suvesh_29",
    icon: "/images/socialImgs/codeforces-icon.png",
  },
];

export default function CodingProfiles() {
  const [selectedId, setSelectedId] = useState<"personal" | "work">("personal");
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const sync = () =>
      setIsDark(document.documentElement.classList.contains("dark"));
    sync();
    window.addEventListener("theme-change", sync);
    return () => window.removeEventListener("theme-change", sync);
  }, []);

  const activeAccount =
    githubAccounts.find((a) => a.id === selectedId) ?? githubAccounts[0];

  return (
    <section id="coding-profiles" className="section-wrapper w-full">
      <SectionHeader
        title="Coding Profiles"
        subtitle="Open-source activity and competitive programming."
      />

      <div className="overflow-hidden rounded-lg border border-border bg-background">
        {/* Top bar: Personal / Work toggle + GitHub link */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-card px-4 py-3">
          <div className="flex items-center gap-2">
            <FaGithub className="h-4 w-4 text-foreground" />
            <span className="text-xs font-semibold text-foreground">
              GitHub Contributions
            </span>
          </div>

          <div className="flex items-center gap-2">
            <div className="inline-flex overflow-hidden rounded-md border border-border bg-background">
              {githubAccounts.map((acc) => {
                const isActive = acc.id === selectedId;
                return (
                  <button
                    key={acc.id}
                    type="button"
                    onClick={() => setSelectedId(acc.id)}
                    className={`px-3 py-1 font-mono text-xs transition-colors ${
                      isActive
                        ? "bg-foreground text-background"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {acc.label}
                  </button>
                );
              })}
            </div>

            <a
              href={activeAccount.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-md border border-border bg-background px-2.5 py-1 font-mono text-xs text-muted-foreground transition-colors hover:text-foreground"
            >
              @{activeAccount.username}
              <ArrowUpRight className="h-3 w-3" />
            </a>
          </div>
        </div>

        {/* Calendar */}
        <div className="flex justify-center overflow-x-auto p-5">
          <GitHubCalendar
            key={`${activeAccount.username}-${isDark ? "dark" : "light"}`}
            username={activeAccount.username}
            colorScheme={isDark ? "dark" : "light"}
            blockSize={12}
            blockMargin={4}
            fontSize={12}
            labels={{
              totalCount: "{{count}} contributions in the last year",
            }}
          />
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {profiles.map((p) => (
          <a
            key={p.name}
            href={p.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between rounded-lg border border-border bg-card px-4 py-3 transition-colors hover:border-foreground/25"
          >
            <div className="flex items-center gap-3">
              <div className="relative h-7 w-7 shrink-0 overflow-hidden rounded-md bg-secondary p-1">
                <Image
                  src={p.icon}
                  alt={p.name}
                  fill
                  sizes="28px"
                  className="object-contain p-0.5"
                />
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">{p.name}</p>
                <p className="font-mono text-xs text-muted-foreground">
                  {p.handle}
                  {"badge" in p && p.badge && (
                    <>
                      {" · "}
                      <span className="font-semibold text-emerald-600">
                        {p.badge}
                      </span>
                    </>
                  )}
                </p>
              </div>
            </div>
            <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground" />
          </a>
        ))}
      </div>
    </section>
  );
}
