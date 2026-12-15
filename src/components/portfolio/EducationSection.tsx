import { MapPin } from "lucide-react";
import { profile } from "@/data/profile";
import { FadeIn } from "./FadeIn";
import { SectionHeading } from "./SectionHeading";

export function EducationSection() {
  const { education } = profile;
  return (
    <section id="education" className="relative bg-background px-5 pb-24 md:px-10 md:pb-40">
      <div className="mx-auto max-w-[1500px]">
        <SectionHeading>My journey</SectionHeading>

        <FadeIn className="mt-12 md:mt-20">
          <article className="group relative overflow-hidden rounded-[2rem] border border-foreground/25 bg-card p-7 md:rounded-[3rem] md:p-14">
            <div
              aria-hidden
              className="absolute -right-32 -bottom-48 size-[30rem] rounded-full bg-gradient-accent opacity-40 blur-[120px] transition-opacity duration-1000 group-hover:opacity-70"
            />
            <div className="relative grid gap-10 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:items-end">
              <div className="min-w-0">
                <p className="text-xs font-medium tracking-[0.24em] text-accent-soft uppercase md:text-sm">
                  {education.duration}
                </p>
                <h3 className="mt-5 text-[clamp(1.9rem,4.6vw,4.2rem)] leading-[1.02] font-extrabold tracking-tight text-foreground uppercase">
                  {education.school}
                </h3>
                <p className="mt-6 max-w-2xl text-lg leading-relaxed font-light text-muted-foreground md:text-2xl">
                  {education.degree}
                </p>
                <p className="mt-6 inline-flex items-center gap-2 text-sm tracking-[0.16em] text-foreground uppercase">
                  <MapPin aria-hidden className="size-4 text-accent-soft" />
                  {education.location}
                </p>
              </div>
              <div className="border-t border-foreground/15 pt-8 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-12">
                <p className="text-xs font-medium tracking-[0.24em] text-muted-foreground uppercase md:text-sm">
                  CGPA
                </p>
                <p className="mt-2 text-[clamp(5rem,12vw,10rem)] leading-[0.85] font-black tracking-tighter text-gradient-heading">
                  {education.cgpa}
                </p>
              </div>
            </div>
          </article>
        </FadeIn>
      </div>
    </section>
  );
}
