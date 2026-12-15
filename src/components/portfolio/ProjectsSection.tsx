import { useScroll } from "framer-motion";
import { useRef } from "react";
import { projects } from "@/data/projects";
import { FadeIn } from "./FadeIn";
import { ProjectCard } from "./ProjectCard";
import { SectionHeading } from "./SectionHeading";

export function ProjectsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  return (
    <section
      id="projects"
      className="relative bg-background px-4 pt-24 pb-24 md:px-10 md:pt-40 md:pb-40"
    >
      <div className="mx-auto max-w-[1500px]">
        <SectionHeading>Selected Projects</SectionHeading>
        <FadeIn className="mt-6 md:mt-10">
          <p className="text-sm font-medium tracking-[0.22em] text-muted-foreground uppercase md:text-lg">
            Ideas transformed into intelligent solutions.
          </p>
        </FadeIn>

        <div ref={ref} className="mt-14 flex flex-col gap-8 md:mt-24 lg:gap-[18vh]">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.title}
              project={project}
              index={index}
              total={projects.length}
              progress={scrollYProgress}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
