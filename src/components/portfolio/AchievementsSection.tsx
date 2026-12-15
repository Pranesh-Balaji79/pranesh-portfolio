import { motion, useScroll, useSpring } from "framer-motion";
import { useRef } from "react";
import { achievements } from "@/data/achievements";
import { FadeIn } from "./FadeIn";
import { SectionHeading } from "./SectionHeading";

export function AchievementsSection() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.75", "end 0.6"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });

  return (
    <section
      id="achievements"
      className="relative overflow-hidden border-t border-foreground/10 bg-background px-5 py-24 md:px-10 md:py-40"
    >
      <div
        aria-hidden
        className="absolute top-1/3 -left-40 size-[32rem] rounded-full bg-glow-violet/15 blur-[140px]"
      />
      <div className="relative mx-auto max-w-[1500px]">
        <SectionHeading>Beyond the code</SectionHeading>
        <FadeIn className="mt-6 md:mt-10">
          <p className="text-sm font-medium tracking-[0.22em] text-muted-foreground uppercase md:text-lg">
            Hackathons &amp; competitions I've taken part in.
          </p>
        </FadeIn>

        <ol ref={ref} className="relative mt-16 md:mt-28">
          <span
            aria-hidden
            className="absolute inset-y-0 left-[7px] w-px bg-foreground/15 md:left-[11px]"
          />
          <motion.span
            aria-hidden
            style={{ scaleY }}
            className="absolute inset-y-0 left-[6px] w-[3px] origin-top rounded-full bg-gradient-accent md:left-[10px]"
          />

          {achievements.map((item, index) => (
            <li key={item.number} className="relative pl-10 md:pl-20">
              <span
                aria-hidden
                className="absolute top-12 left-0 size-[15px] rounded-full border-2 border-accent-soft bg-background shadow-[0_0_18px_var(--accent-soft)] md:top-16 md:size-[23px]"
              />
              <FadeIn delay={0.05 * index} x={-30} y={0}>
                <div className="group grid gap-3 border-b border-foreground/10 py-9 transition-[padding] duration-700 hover:pl-4 md:grid-cols-[minmax(0,auto)_minmax(0,1fr)_auto] md:items-center md:gap-12 md:py-12">
                  <span className="text-[clamp(3.5rem,8vw,7.5rem)] leading-[0.85] font-black tracking-tighter text-foreground/20 transition-colors duration-700 group-hover:text-accent-soft">
                    {item.number}
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-2xl leading-tight font-semibold tracking-tight text-foreground uppercase md:text-4xl">
                      {item.event}
                    </h3>
                    <p className="mt-2 text-base font-light tracking-wide text-muted-foreground md:text-xl">
                      {item.host}
                    </p>
                  </div>
                  <span className="w-fit rounded-full border border-foreground/20 px-4 py-1.5 text-[0.7rem] tracking-[0.2em] text-muted-foreground uppercase">
                    Participant
                  </span>
                </div>
              </FadeIn>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
