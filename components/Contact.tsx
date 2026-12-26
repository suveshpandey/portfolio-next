"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy, Mail, Phone } from "lucide-react";
import { FaLinkedin } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { CONTACT } from "@/lib";

const PHONE_DISPLAY = "+91 7224899871";

export default function Contact() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(PHONE_DISPLAY);
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <section id="contact" className="section-wrapper w-full pb-20">
      <div className="w-full">
        <p className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-muted-foreground">
          CONTACT · HIRING
        </p>

        <h2 className="mt-2.5 text-2xl font-semibold tracking-tight text-foreground sm:text-[1.75rem]">
          Hiring? I&apos;d like to hear about it.
        </h2>

        <div className="mt-7 overflow-hidden rounded-lg border border-border bg-background">
          {/* Header bar */}
          <div className="flex items-center justify-between border-b border-border bg-card px-5 py-3 text-xs">
            <span className="font-semibold text-foreground">
              Reach me for hiring
            </span>
            <span className="text-muted-foreground">
              Email, Phone, LinkedIn or X
            </span>
          </div>

          {/* Email & Phone block */}
          <div className="grid grid-cols-1 divide-y divide-border border-b border-border md:grid-cols-2 md:divide-x md:divide-y-0">
            {/* Email */}
            <div className="p-5">
              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm font-medium text-foreground">Email</span>
                <span className="rounded-md border border-border bg-card px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  BEST FOR WORK
                </span>
              </div>

              <p className="mt-3 font-mono text-lg font-medium text-blue-600 sm:text-xl">
                {CONTACT.email}
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-2.5">
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="inline-flex items-center justify-center rounded-md bg-foreground px-4 py-2 text-sm font-medium text-background transition-opacity hover:opacity-90"
                >
                  Email me
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 rounded-md border border-border bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-muted-foreground" />
                      Copy email
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Phone */}
            <div className="p-5">
              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm font-medium text-foreground">Phone</span>
              </div>

              <p className="mt-3 font-mono text-lg font-medium text-foreground sm:text-xl">
                {PHONE_DISPLAY}
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-2.5">
                <a
                  href={`tel:${PHONE_DISPLAY.replace(/\s+/g, "")}`}
                  className="inline-flex items-center justify-center rounded-md bg-foreground px-4 py-2 text-sm font-medium text-background transition-opacity hover:opacity-90"
                >
                  Call me
                </a>
                <button
                  type="button"
                  onClick={handleCopyPhone}
                  className="inline-flex items-center gap-1.5 rounded-md border border-border bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
                >
                  {copiedPhone ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-muted-foreground" />
                      Copy number
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* LinkedIn & X row */}
          <div className="grid grid-cols-1 divide-y divide-border sm:grid-cols-2 sm:divide-x sm:divide-y-0">
            <a
              href={CONTACT.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between px-5 py-4 transition-colors hover:bg-card"
            >
              <div className="flex items-center gap-3">
                <FaLinkedin className="h-4 w-4 text-foreground" />
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    Message on LinkedIn
                  </p>
                  <p className="font-mono text-xs text-muted-foreground">
                    in/suvesh-pandey
                  </p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground" />
            </a>

            <a
              href={CONTACT.twitter}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between px-5 py-4 transition-colors hover:bg-card"
            >
              <div className="flex items-center gap-3">
                <FaXTwitter className="h-4 w-4 text-foreground" />
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    DM on X
                  </p>
                  <p className="font-mono text-xs text-muted-foreground">
                    @suvesh_298
                  </p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground" />
            </a>
          </div>
        </div>
      </div>

      <footer className="mt-14 flex items-center justify-between border-t border-border pt-6 font-mono text-xs text-muted-foreground">
        <span>© 2026 Suvesh Pandey</span>
        <span>All rights reserved</span>
      </footer>
    </section>
  );
}
