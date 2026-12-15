import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef, type CSSProperties } from "react";
import { profile } from "@/data/profile";
import { AnimatedText } from "./AnimatedText";
import { ContactButton } from "./ContactButton";
import { FadeIn } from "./FadeIn";
import { SectionHeading } from "./SectionHeading";

const particles = [
  { top: "12%", left: "18%", size: 4, duration: "3.4s" },
  { top: "22%", left: "72%", size: 3, duration: "5s" },
  { top: "38%", left: "8%", size: 5, duration: "4.2s" },
  { top: "55%", left: "88%", size: 4, duration: "3.8s" },
  { top: "70%", left: "28%", size: 3, duration: "5.6s" },
  { top: "82%", left: "64%", size: 5, duration: "4.6s" },
  { top: "30%", left: "45%", size: 2, duration: "6s" },
  { top: "90%", left: "12%", size: 3, duration: "4s" },
] as const;

export function AboutSection() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const drift = reduce ? 0 : 1;
  const slow = useTransform(scrollYProgress, [0, 1], [90 * drift, -90 * drift]);
  const fast = useTransform(scrollYProgress, [0, 1], [200 * drift, -200 * drift]);
  const spin = useTransform(scrollYProgress, [0, 1], [-25 * drift, 35 * drift]);

  return (
    <section
      id="about"
      ref={ref}
      className="relative isolate flex min-h-screen scroll-mt-10 flex-col items-center justify-center overflow-hidden bg-background px-5 py-28 md:px-10 md:py-40"
    >
      {/* Decorative 3D objects */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <motion.div style={{ y: slow }} className="absolute top-[8%] left-[-4%] md:left-[6%]">
          <div className="size-28 animate-float rounded-full bg-[radial-gradient(circle_at_30%_25%,var(--foreground)_0%,var(--muted-foreground)_18%,var(--secondary)_55%,var(--background)_100%)] shadow-[inset_-12px_-18px_40px_rgb(0_0_0/0.7)] md:size-44" />
        </motion.div>

        <motion.div style={{ y: fast }} className="absolute top-[16%] right-[-6%] md:right-[8%]">
          <div
            style={{ "--float-duration": "11s" } as CSSProperties}
            className="size-24 animate-float rounded-full bg-[radial-gradient(circle_at_32%_28%,var(--accent-soft)_0%,var(--glow-magenta)_30%,var(--glow-violet)_62%,var(--glow-deep)_100%)] shadow-[inset_-10px_-14px_30px_rgb(0_0_0/0.6)] md:size-36"
          />
        </motion.div>

        <motion.div
          style={{ y: slow, rotate: spin }}
          className="absolute bottom-[10%] left-[4%] md:left-[12%]"
        >
          <div className="size-24 rounded-3xl border border-foreground/25 bg-foreground/5 shadow-[inset_0_1px_0_rgb(255_255_255/0.25)] backdrop-blur-md md:size-40" />
        </motion.div>

        <motion.div
          style={{ y: fast, rotate: spin }}
          className="absolute right-[2%] bottom-[14%] md:right-[10%]"
        >
          <div className="size-28 rounded-full border-[10px] border-foreground/15 shadow-[0_0_60px_var(--glow-violet)] md:size-48 md:border-[16px]" />
        </motion.div>

        <motion.div style={{ y: slow }} className="absolute top-[46%] right-[20%] hidden lg:block">
          <div
            style={{ "--float-duration": "7s" } as CSSProperties}
            className="size-0 animate-float border-x-[38px] border-b-[66px] border-x-transparent border-b-glow-ember/70 drop-shadow-[0_0_30px_var(--glow-ember)]"
          />
        </motion.div>

        {particles.map((particle) => (
          <span
            key={`${particle.top}-${particle.left}`}
            className="absolute animate-twinkle rounded-full bg-accent-soft shadow-[0_0_12px_var(--accent-soft)]"
            style={
              {
                top: particle.top,
                left: particle.left,
                width: particle.size,
                height: particle.size,
                "--float-duration": particle.duration,
              } as CSSProperties
            }
          />
        ))}

        <div className="absolute top-1/2 left-1/2 size-[60vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-glow-violet/20 blur-[140px]" />
      </div>

      <SectionHeading className="text-center">About me</SectionHeading>

      <AnimatedText
        text={profile.about}
        highlights={profile.aboutHighlights}
        className="mt-12 max-w-5xl text-center text-[clamp(1.25rem,2.6vw,2.4rem)] leading-[1.35] font-light text-foreground md:mt-16"
      />

      <FadeIn className="mt-12">
        <ul className="flex max-w-3xl flex-wrap justify-center gap-3">
          {profile.focusAreas.map((area) => (
            <li
              key={area}
              className="rounded-full border border-foreground/20 px-5 py-2 text-xs font-medium tracking-[0.18em] text-accent-soft uppercase"
            >
              {area}
            </li>
          ))}
        </ul>
      </FadeIn>

      <FadeIn className="mt-12" delay={0.1}>
        <ContactButton />
      </FadeIn>
    </section>
  );
}
