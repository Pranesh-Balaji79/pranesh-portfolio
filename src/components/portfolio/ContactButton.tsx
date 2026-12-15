import { ArrowUpRight } from "lucide-react";
import { Magnet } from "./Magnet";
import { cn } from "@/lib/utils";

type ContactButtonProps = {
  href?: string;
  label?: string;
  className?: string | undefined;
};

export function ContactButton({
  href = "#contact",
  label = "LET'S CONNECT",
  className,
}: ContactButtonProps) {
  return (
    <Magnet>
      <a
        href={href}
        className={cn(
          "group inline-flex min-h-12 items-center gap-3 rounded-full border border-foreground/25 bg-gradient-accent animate-gradient px-7 py-4 text-sm font-medium tracking-[0.2em] text-accent-foreground shadow-glow transition-[filter,box-shadow] duration-500 hover:brightness-125 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground",
          className,
        )}
      >
        {label}
        <ArrowUpRight
          aria-hidden
          className="size-4 transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1"
        />
      </a>
    </Magnet>
  );
}
