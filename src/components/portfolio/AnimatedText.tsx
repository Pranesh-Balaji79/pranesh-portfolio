import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useMemo, useRef } from "react";
import { cn } from "@/lib/utils";

type AnimatedTextProps = {
  text: string;
  highlights?: readonly string[];
  className?: string | undefined;
};

function highlightedIndexes(text: string, highlights: readonly string[]) {
  const marked = new Set<number>();
  const lower = text.toLowerCase();
  for (const phrase of highlights) {
    const needle = phrase.toLowerCase();
    let from = lower.indexOf(needle);
    while (from !== -1) {
      for (let i = from; i < from + needle.length; i += 1) marked.add(i);
      from = lower.indexOf(needle, from + needle.length);
    }
  }
  return marked;
}

function Char({
  char,
  progress,
  start,
  end,
  highlighted,
}: {
  char: string;
  progress: MotionValue<number>;
  start: number;
  end: number;
  highlighted: boolean;
}) {
  const opacity = useTransform(progress, [start, end], [0.14, 1]);
  return (
    <motion.span style={{ opacity }} className={highlighted ? "text-accent-soft" : undefined}>
      {char}
    </motion.span>
  );
}

/** Reveals text character by character as the paragraph scrolls through the viewport. */
export function AnimatedText({ text, highlights = [], className }: AnimatedTextProps) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.9", "end 0.55"] });

  const words = useMemo(() => {
    const marked = highlightedIndexes(text, highlights);
    let index = 0;
    return text.split(" ").map((word) => {
      const chars = Array.from(word).map((char, offset) => ({
        char,
        index: index + offset,
        highlighted: marked.has(index + offset),
      }));
      index += word.length + 1;
      return chars;
    });
  }, [text, highlights]);

  const total = text.length;

  if (reduce) {
    return <p className={className}>{text}</p>;
  }

  return (
    <p ref={ref} className={cn(className)}>
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {words.map((chars, wordIndex) => (
          <span key={wordIndex}>
            <span className="inline-block whitespace-nowrap">
              {chars.map((item) => (
                <Char
                  key={item.index}
                  char={item.char}
                  progress={scrollYProgress}
                  start={item.index / total}
                  end={Math.min(1, (item.index + 12) / total)}
                  highlighted={item.highlighted}
                />
              ))}
            </span>{" "}
          </span>
        ))}
      </span>
    </p>
  );
}
