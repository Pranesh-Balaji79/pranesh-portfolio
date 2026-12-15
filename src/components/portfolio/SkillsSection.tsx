import { skillGroups, techGrid } from "@/data/skills";
import { FadeIn } from "./FadeIn";
import { SectionHeading } from "./SectionHeading";

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="relative z-10 scroll-mt-0 rounded-t-[2.5rem] bg-paper px-5 pt-20 pb-24 text-ink md:rounded-t-[4.5rem] md:px-10 md:pt-32 md:pb-36"
    >
      <div className="mx-auto max-w-[1500px]">
        <SectionHeading tone="ink">Skills &amp; Expertise</SectionHeading>

        <ol className="mt-14 border-t border-ink/15 md:mt-24">
          {skillGroups.map((group, index) => (
            <li key={group.title} className="border-b border-ink/15">
              <FadeIn
                delay={0.05 * index}
                className="group grid gap-4 py-9 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:items-center md:gap-10 md:py-14"
              >
                <span className="text-[clamp(4.5rem,13vw,11rem)] leading-[0.8] font-black tracking-tighter text-ink transition-transform duration-700 group-hover:translate-x-3">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="min-w-0">
                  <h3 className="text-2xl leading-tight font-semibold tracking-tight uppercase md:text-4xl">
                    {group.title}
                  </h3>
                  <p className="mt-3 max-w-xl text-base leading-relaxed font-light text-ink-muted md:text-xl">
                    {group.description}
                  </p>
                </div>
              </FadeIn>
            </li>
          ))}
        </ol>

        <FadeIn className="mt-20 md:mt-28">
          <p className="text-sm font-medium tracking-[0.22em] text-ink-muted uppercase">
            The toolkit
          </p>
        </FadeIn>
        <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5 md:gap-4">
          {techGrid.map((tech, index) => (
            <li key={tech.name}>
              <FadeIn delay={0.03 * index} y={24} duration={0.7} className="h-full">
                <div className="group relative flex h-full min-h-28 flex-col justify-between overflow-hidden rounded-3xl border border-ink/15 p-5 transition-[transform,border-color] duration-500 hover:-translate-y-1.5 hover:border-ink md:min-h-36 md:p-6">
                  <span
                    aria-hidden
                    className="absolute inset-0 origin-bottom scale-y-0 bg-ink transition-transform duration-500 ease-out group-hover:scale-y-100"
                  />
                  <span className="relative text-[0.7rem] font-medium tracking-[0.2em] text-ink-muted uppercase transition-colors duration-500 group-hover:text-accent-soft">
                    {tech.group}
                  </span>
                  <span className="relative text-xl leading-tight font-semibold tracking-tight transition-colors duration-500 group-hover:text-paper md:text-2xl">
                    {tech.name}
                  </span>
                </div>
              </FadeIn>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
