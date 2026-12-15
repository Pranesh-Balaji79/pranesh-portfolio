import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { useEffect, useRef } from "react";
import { ContactButton } from "./ContactButton";
import { EASE } from "./FadeIn";

// Served from public/ so the portrait also loads when the code runs outside Lovable.
const PORTRAIT_SRC = "/pranesh.webp";

export function HeroSection() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 140]);
  const headingY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -90]);
  const glowScale = useTransform(scrollYProgress, [0, 1], [1, 1.25]);

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const followX = useSpring(pointerX, { stiffness: 60, damping: 18 });
  const followY = useSpring(pointerY, { stiffness: 60, damping: 18 });
  const glowX = useTransform(followX, (value) => value * -1.6);

  useEffect(() => {
    if (reduce) return;
    const handle = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      pointerX.set((event.clientX / window.innerWidth - 0.5) * 34);
      pointerY.set((event.clientY / window.innerHeight - 0.5) * 18);
    };
    window.addEventListener("pointermove", handle, { passive: true });
    return () => window.removeEventListener("pointermove", handle);
  }, [pointerX, pointerY, reduce]);

  return (
    <section
      id="top"
      ref={ref}
      className="relative isolate flex min-h-svh flex-col overflow-hidden bg-background"
    >
      {/* Soft stage lighting behind the portrait */}
      <motion.div
        aria-hidden
        style={{ scale: glowScale, x: glowX }}
        className="absolute bottom-[-18%] left-1/2 -z-10 aspect-square w-[min(120vw,95svh)] -translate-x-1/2 rounded-full bg-gradient-accent opacity-70 blur-[110px]"
      />
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 -z-10 h-1/2 bg-linear-to-b from-background via-background/80 to-transparent"
      />

      <motion.div style={{ y: headingY }} className="relative px-3 pt-24 text-center md:pt-28">
        <h1 className="overflow-hidden pb-[0.06em] text-[20vw] leading-[0.88] font-black tracking-tight whitespace-nowrap uppercase md:text-[11.4vw]">
          <motion.span
            className="block text-gradient-heading"
            initial={{ y: "110%" }}
            animate={{ y: 0 }}
            transition={{ duration: 1.2, delay: 0.25, ease: EASE }}
          >
            <span className="block md:inline">Hi, I'm</span>{" "}
            <span className="block md:inline">Pranesh</span>
          </motion.span>
        </h1>
      </motion.div>

      {/* Portrait */}
      <motion.div
        style={{ y: portraitY }}
        className="pointer-events-none absolute inset-x-0 bottom-36 flex justify-center md:bottom-0"
      >
        <motion.div style={{ x: followX, y: followY }}>
          <motion.img
            src={PORTRAIT_SRC}
            alt="Portrait of Pranesh Balaji in a black blazer and white shirt"
            width={1100}
            height={1004}
            fetchPriority="high"
            decoding="async"
            initial={{ opacity: 0, scale: 1.14, y: 70 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1.5, delay: 0.5, ease: EASE }}
            className="h-auto object-cover object-bottom w-[min(118vw,calc(66svh*1.0956))] max-w-none origin-bottom drop-shadow-[0_30px_60px_rgb(0_0_0/0.65)] md:w-[min(64vw,calc(72svh*1.0956))]"
          />
        </motion.div>
      </motion.div>

      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-80 bg-linear-to-t from-background via-background/80 to-transparent md:h-56 md:via-background/70"
      />

      {/* Bottom information bar */}
      <div className="relative mt-auto flex flex-col items-start gap-6 px-5 pb-8 md:flex-row md:items-end md:justify-between md:px-10 md:pb-10">
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.9, ease: EASE }}
          className="max-w-[19rem] text-sm leading-relaxed font-normal tracking-[0.08em] text-foreground uppercase md:max-w-[17rem] lg:max-w-xs lg:text-base"
        >
          AI &amp; Data Science developer passionate about building intelligent and meaningful
          digital experiences.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.05, ease: EASE }}
        >
          <ContactButton />
        </motion.div>
      </div>
    </section>
  );
}
