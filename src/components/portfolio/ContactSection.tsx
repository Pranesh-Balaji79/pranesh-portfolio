import { ArrowUpRight, Mail, Phone } from "lucide-react";
import { profile } from "@/data/profile";
import { ContactButton } from "./ContactButton";
import { FadeIn } from "./FadeIn";
import { GithubIcon, LinkedinIcon } from "./icons";
import { Magnet } from "./Magnet";
import { SectionHeading } from "./SectionHeading";

const channels = [
  {
    label: "Email",
    value: profile.email,
    href: `mailto:${profile.email}`,
    icon: Mail,
    external: false,
  },
  { label: "Phone", value: profile.phone, href: profile.phoneHref, icon: Phone, external: false },
  {
    label: "LinkedIn",
    value: "pranesh-balaji-897a2736b",
    href: profile.linkedin,
    icon: LinkedinIcon,
    external: true,
  },
  {
    label: "GitHub",
    value: "Pranesh-Balaji79",
    href: profile.github,
    icon: GithubIcon,
    external: true,
  },
] as const;

export function ContactSection() {
  return (
    <section
      id="contact"
      className="relative isolate overflow-hidden border-t border-foreground/10 bg-background px-5 py-24 md:px-10 md:py-40"
    >
      <div
        aria-hidden
        className="absolute bottom-[-40%] left-1/2 -z-10 aspect-square w-[min(130vw,1400px)] -translate-x-1/2 rounded-full bg-gradient-accent opacity-45 blur-[150px]"
      />
      <div className="mx-auto max-w-[1500px]">
        <SectionHeading>Let's build something great.</SectionHeading>

        <div className="mt-10 flex flex-col gap-10 md:mt-16 md:flex-row md:items-end md:justify-between">
          <FadeIn>
            <p className="max-w-xl text-lg leading-relaxed font-light text-muted-foreground md:text-2xl">
              Have an idea, an opportunity or an interesting problem to solve? Let's connect and
              create something meaningful.
            </p>
          </FadeIn>
          <FadeIn delay={0.1}>
            <ContactButton
              href={`mailto:${profile.email}`}
              label="GET IN TOUCH"
              className="px-9 py-5 text-base"
            />
          </FadeIn>
        </div>

        <FadeIn className="mt-14 md:mt-24">
          <a
            href={`mailto:${profile.email}`}
            className="block text-[clamp(1.25rem,4.6vw,4.5rem)] leading-tight font-semibold tracking-tight break-all text-foreground underline decoration-foreground/25 decoration-1 underline-offset-[0.2em] transition-colors duration-500 hover:decoration-accent-soft"
          >
            {profile.email}
          </a>
        </FadeIn>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 md:mt-16">
          {channels.map((channel, index) => (
            <li key={channel.label}>
              <FadeIn delay={0.06 * index} className="h-full">
                <Magnet strength={0.12} className="block h-full">
                  <a
                    href={channel.href}
                    {...(channel.external ? { target: "_blank", rel: "noreferrer" } : {})}
                    className="group flex h-full min-h-40 flex-col justify-between rounded-3xl border border-foreground/20 bg-background/50 p-6 backdrop-blur-sm transition-colors duration-500 hover:border-accent-soft"
                  >
                    <span className="flex items-center justify-between">
                      <span className="flex size-12 items-center justify-center rounded-full border border-foreground/20 text-foreground transition-colors duration-500 group-hover:border-transparent group-hover:bg-gradient-accent group-hover:text-accent-foreground">
                        <channel.icon className="size-5" />
                      </span>
                      <ArrowUpRight
                        aria-hidden
                        className="size-5 text-muted-foreground transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-foreground"
                      />
                    </span>
                    <span className="mt-8 min-w-0">
                      <span className="block text-xs font-medium tracking-[0.22em] text-muted-foreground uppercase">
                        {channel.label}
                      </span>
                      <span className="mt-1.5 block text-base font-light break-all text-foreground">
                        {channel.value}
                      </span>
                    </span>
                  </a>
                </Magnet>
              </FadeIn>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
