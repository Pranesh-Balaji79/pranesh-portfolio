import { ArrowUp } from "lucide-react";
import { useState } from "react";
import { profile } from "@/data/profile";
import { Magnet } from "./Magnet";

const links = [
  { label: "GitHub", href: profile.github, external: true },
  { label: "LinkedIn", href: profile.linkedin, external: true },
] as const;

// Opens the visitor's mail app and also copies the address, so the link still
// does something visible on devices with no mail app set up.
function EmailLink() {
  const [copied, setCopied] = useState(false);
  return (
    <a
      href={`mailto:${profile.email}`}
      onClick={() => {
        void navigator.clipboard
          ?.writeText(profile.email)
          .then(() => {
            setCopied(true);
            window.setTimeout(() => setCopied(false), 2500);
          })
          .catch(() => {});
      }}
      className="text-muted-foreground transition-colors duration-300 hover:text-foreground"
    >
      <span aria-live="polite">{copied ? "Email copied" : "Email"}</span>
    </a>
  );
}

export function Footer() {
  return (
    <footer className="relative border-t border-foreground/10 bg-background px-5 py-10 md:px-10">
      <div className="mx-auto flex max-w-[1500px] flex-col gap-8">
        <div className="grid gap-6 text-sm tracking-[0.2em] uppercase md:grid-cols-3 md:items-center">
          <p className="font-bold text-foreground">Pranesh Balaji.</p>
          <p className="font-light text-muted-foreground md:text-center">
            AI &amp; Data Science Developer.
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2 md:justify-end">
            {links.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  {...(link.external ? { target: "_blank", rel: "noreferrer" } : {})}
                  className="text-muted-foreground transition-colors duration-300 hover:text-foreground"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <EmailLink />
            </li>
          </ul>
        </div>

        <div className="flex items-center justify-between gap-6 border-t border-foreground/10 pt-8">
          <p className="text-xs font-light tracking-wide text-muted-foreground">
            © 2026 Pranesh Balaji. All rights reserved.
          </p>
          <Magnet strength={0.3}>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="group flex min-h-11 shrink-0 items-center gap-3 rounded-full border whitespace-nowrap border-foreground/25 py-2 pr-2 pl-5 text-xs font-medium tracking-[0.2em] text-foreground uppercase transition-colors duration-500 hover:border-accent-soft"
            >
              Back to top
              <span className="flex size-8 items-center justify-center rounded-full bg-gradient-accent text-accent-foreground transition-transform duration-500 group-hover:-translate-y-1">
                <ArrowUp aria-hidden className="size-4" />
              </span>
            </button>
          </Magnet>
        </div>
      </div>
    </footer>
  );
}
