import { motion } from "framer-motion";
import { EASE } from "./FadeIn";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  children: string;
  tone?: "light" | "ink";
  className?: string | undefined;
};

/** Oversized section title that rises out of a mask when scrolled into view. */
export function SectionHeading({ children, tone = "light", className }: SectionHeadingProps) {
  return (
    <motion.h2
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      className={cn(
        "overflow-hidden pb-[0.08em] text-[clamp(2.6rem,10.5vw,11rem)] leading-[0.92] font-black tracking-tight text-balance uppercase",
        className,
      )}
    >
      <motion.span
        className={cn("block", tone === "light" ? "text-gradient-heading" : "text-ink")}
        variants={{ hidden: { y: "105%" }, shown: { y: 0 } }}
        transition={{ duration: 1.1, ease: EASE }}
      >
        {children}
      </motion.span>
    </motion.h2>
  );
}
