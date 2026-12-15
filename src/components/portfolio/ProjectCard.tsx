import { motion, useReducedMotion, useTransform, type MotionValue } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";
import { profile } from "@/data/profile";
import { GithubIcon } from "./icons";
import { ProjectVisual } from "./ProjectVisual";

type ProjectCardProps = {
  project: Project;
  index: number;
  total: number;
  progress: MotionValue<number>;
};

export function ProjectCard({ project, index, total, progress }: ProjectCardProps) {
  const reduce = useReducedMotion();
  const target = reduce ? 1 : 1 - (total - 1 - index) * 0.05;
  const scale = useTransform(progress, [index / total, 1], [1, target]);

  return (
    <div className="lg:sticky" style={{ top: `calc(5.5rem + ${index * 26}px)` }}>
      <motion.article
        style={{ scale }}
        className="relative origin-top overflow-hidden rounded-[2rem] border border-foreground/40 bg-card p-6 shadow-[0_-20px_60px_rgb(0_0_0/0.55)] md:rounded-[3rem] md:p-10"
      >
        <div
          aria-hidden
          className="absolute -top-40 -right-40 size-96 rounded-full bg-glow-magenta/20 blur-[120px]"
        />
        <div className="relative grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-12">
          <div className="flex min-w-0 flex-col">
            <div className="flex items-start justify-between gap-4">
              <span className="text-[clamp(4rem,9vw,8rem)] leading-[0.8] font-black tracking-tighter text-gradient-heading">
                {project.number}
              </span>
              <span className="mt-2 max-w-[14rem] text-right text-[0.7rem] leading-relaxed font-medium tracking-[0.2em] text-muted-foreground uppercase">
                {project.category}
              </span>
            </div>

            <h3 className="mt-6 text-[clamp(2.2rem,5vw,4.5rem)] leading-none font-extrabold tracking-tight text-foreground uppercase">
              {project.title}
            </h3>
            <p className="mt-4 max-w-xl text-base leading-relaxed font-light text-muted-foreground md:text-lg">
              {project.description}
            </p>

            <ul className="mt-6 grid gap-x-6 gap-y-2 text-sm font-light text-foreground sm:grid-cols-2">
              {project.features.map((feature) => (
                <li key={feature} className="flex gap-2.5">
                  <span
                    aria-hidden
                    className="mt-[0.5em] size-1.5 shrink-0 rotate-45 bg-accent-soft"
                  />
                  <span className="min-w-0">{feature}</span>
                </li>
              ))}
            </ul>

            <ul className="mt-6 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-full border border-foreground/20 px-4 py-1.5 text-[0.7rem] tracking-[0.16em] text-foreground uppercase"
                >
                  {tag}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-3 lg:mt-auto lg:pt-8">
              <a
                href={project.githubUrl ?? profile.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center gap-2.5 rounded-full border border-foreground/40 px-6 py-3 text-xs font-medium tracking-[0.2em] text-foreground uppercase transition-colors duration-500 hover:bg-foreground hover:text-background"
              >
                <GithubIcon className="size-4" />
                {project.githubUrl ? "View code" : "GitHub profile"}
              </a>
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-11 items-center gap-2.5 rounded-full bg-gradient-accent px-6 py-3 text-xs font-medium tracking-[0.2em] text-accent-foreground uppercase transition-[filter] duration-500 hover:brightness-125"
                >
                  Live demo
                  <ArrowUpRight aria-hidden className="size-4" />
                </a>
              )}
            </div>
          </div>

          <ProjectVisual kind={project.visual} />
        </div>
      </motion.article>
    </div>
  );
}
