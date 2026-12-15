import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Pause, Play } from "lucide-react";
import { useRef, useState } from "react";
import { marqueeRowOne, marqueeRowTwo } from "@/data/skills";
import { cn } from "@/lib/utils";

function Row({
  items,
  variant,
  reverse,
  paused,
}: {
  items: readonly string[];
  variant: "type" | "badge";
  reverse: boolean;
  paused: boolean;
}) {
  const renderSet = (hidden: boolean) => (
    <ul aria-hidden={hidden} className="flex shrink-0 items-center">
      {items.map((item) => (
        <li key={item} className="flex items-center">
          {variant === "type" ? (
            <span className="cursor-default px-6 text-[clamp(3rem,9vw,8.5rem)] leading-none font-extrabold tracking-tight whitespace-nowrap text-gradient-heading uppercase transition-[filter,letter-spacing] duration-500 hover:tracking-normal hover:brightness-150 md:px-10">
              {item}
            </span>
          ) : (
            <span className="mx-2 cursor-default rounded-full border border-foreground/25 px-6 py-3 text-lg font-light tracking-[0.14em] whitespace-nowrap text-muted-foreground uppercase transition-colors duration-500 hover:border-accent-soft hover:text-foreground md:mx-3 md:px-9 md:py-4 md:text-2xl">
              {item}
            </span>
          )}
          {variant === "type" && (
            <span aria-hidden className="size-3 shrink-0 rotate-45 bg-gradient-accent md:size-5" />
          )}
        </li>
      ))}
    </ul>
  );

  return (
    <div
      className="flex w-max animate-marquee"
      style={{
        animationDirection: reverse ? "reverse" : "normal",
        animationPlayState: paused ? "paused" : "running",
      }}
    >
      {renderSet(false)}
      {renderSet(true)}
    </div>
  );
}

export function MarqueeSection() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const shiftOne = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [80, -220]);
  const shiftTwo = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [-220, 80]);

  return (
    <section
      ref={ref}
      aria-label="Technologies"
      className="relative overflow-hidden border-y border-foreground/10 bg-background py-16 md:py-24"
    >
      <motion.div style={{ x: shiftOne }}>
        <Row items={marqueeRowOne} variant="type" reverse={false} paused={paused} />
      </motion.div>
      <motion.div style={{ x: shiftTwo }} className="mt-8 md:mt-12">
        <Row items={marqueeRowTwo} variant="badge" reverse paused={paused} />
      </motion.div>

      {!reduce && (
        <button
          type="button"
          onClick={() => setPaused((value) => !value)}
          aria-label={paused ? "Play scrolling technologies" : "Pause scrolling technologies"}
          className={cn(
            "absolute right-4 bottom-3 flex size-9 items-center justify-center rounded-full border border-foreground/20 bg-background/70 text-muted-foreground backdrop-blur-sm transition-colors hover:text-foreground md:right-8",
          )}
        >
          {paused ? <Play className="size-3.5" /> : <Pause className="size-3.5" />}
        </button>
      )}
    </section>
  );
}
