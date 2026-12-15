import type { ProjectVisualKind } from "@/data/projects";
import { cn } from "@/lib/utils";

const tile =
  "relative overflow-hidden rounded-3xl border border-foreground/15 bg-background/70 p-5";
const label = "text-[0.65rem] font-medium tracking-[0.22em] text-muted-foreground uppercase";

const waveform = [
  22, 48, 70, 38, 86, 60, 30, 74, 96, 52, 26, 64, 82, 44, 18, 56, 34, 12, 8, 6, 5, 40, 72, 90, 58,
  76,
];

function VoiceVisual() {
  return (
    <>
      <div className={cn(tile, "col-span-2 flex min-h-40 flex-col justify-between")}>
        <span className={label}>Live audio stream</span>
        <div className="relative mt-4 flex h-24 items-center gap-[3px] md:gap-1.5">
          {waveform.map((height, index) => (
            <span
              key={index}
              className={cn(
                "flex-1 rounded-full",
                index > 16 && index < 21 ? "bg-foreground/20" : "bg-gradient-accent",
              )}
              style={{ height: `${height}%` }}
            />
          ))}
          <span className="absolute inset-y-0 left-[66%] w-px bg-accent-warm shadow-[0_0_14px_var(--accent-warm)]" />
          <span className="absolute -top-1 left-[66%] ml-2 text-[0.6rem] font-medium tracking-[0.2em] text-accent-warm uppercase">
            Interruption
          </span>
        </div>
      </div>
      <div className={cn(tile, "col-span-2 flex flex-col gap-2.5 sm:col-span-1")}>
        <span className={label}>Response queue</span>
        {[
          { text: "Outdated response", state: "Cancelled", active: false },
          { text: "Stale tool result", state: "Rejected", active: false },
          { text: "Latest request", state: "Active", active: true },
        ].map((row) => (
          <div
            key={row.text}
            className={cn(
              "flex items-center justify-between gap-2 rounded-full border px-3 py-1.5 text-[0.65rem] tracking-wide uppercase",
              row.active
                ? "border-accent-soft text-foreground"
                : "border-foreground/10 text-muted-foreground line-through decoration-foreground/40",
            )}
          >
            <span className="min-w-0 truncate">{row.text}</span>
            <span className={cn("shrink-0 no-underline", row.active && "text-accent-soft")}>
              {row.state}
            </span>
          </div>
        ))}
      </div>
      <div className={cn(tile, "col-span-2 flex items-center justify-center sm:col-span-1")}>
        <div className="relative flex size-24 items-center justify-center">
          <span className="absolute inset-0 rounded-full border border-accent-soft/30" />
          <span className="absolute inset-3 rounded-full border border-accent-soft/50" />
          <span className="size-10 rounded-full bg-gradient-accent shadow-glow" />
        </div>
      </div>
    </>
  );
}

function AgriVisual() {
  const centres = [
    { name: "Centre A", load: 82 },
    { name: "Centre B", load: 34 },
    { name: "Centre C", load: 61 },
  ];
  const slots = [1, 0, 1, 1, 0, 2, 0, 1, 0, 0, 1, 0];
  return (
    <>
      <div className={cn(tile, "col-span-2 flex min-h-40 flex-col gap-3")}>
        <span className={label}>Queue at procurement centres</span>
        {centres.map((centre) => {
          const best = centre.load === Math.min(...centres.map((item) => item.load));
          return (
            <div
              key={centre.name}
              className="grid grid-cols-[4.5rem_minmax(0,1fr)_auto] items-center gap-3"
            >
              <span className="text-xs tracking-wide text-muted-foreground uppercase">
                {centre.name}
              </span>
              <span className="h-2.5 overflow-hidden rounded-full bg-foreground/10">
                <span
                  className={cn(
                    "block h-full rounded-full",
                    best ? "bg-gradient-accent" : "bg-foreground/30",
                  )}
                  style={{ width: `${centre.load}%` }}
                />
              </span>
              <span
                className={cn(
                  "text-[0.6rem] tracking-[0.18em] uppercase",
                  best ? "text-accent-soft" : "text-transparent",
                )}
              >
                Least busy
              </span>
            </div>
          );
        })}
      </div>
      <div className={cn(tile, "flex flex-col gap-3")}>
        <span className={label}>Slot booking</span>
        <div className="grid grid-cols-4 gap-1.5">
          {slots.map((state, index) => (
            <span
              key={index}
              className={cn(
                "aspect-square rounded-lg border",
                state === 0 && "border-foreground/15",
                state === 1 && "border-transparent bg-foreground/20",
                state === 2 && "border-transparent bg-gradient-accent shadow-glow",
              )}
            />
          ))}
        </div>
      </div>
      <div className={cn(tile, "flex flex-col justify-between gap-2")}>
        <span className={label}>Selling journey</span>
        {["Book", "Queue", "Logistics", "Payment"].map((step, index) => (
          <div
            key={step}
            className="flex items-center gap-2.5 text-xs tracking-wide text-foreground uppercase"
          >
            <span
              className={cn(
                "size-2.5 rounded-full",
                index < 2
                  ? "bg-accent-soft shadow-[0_0_10px_var(--accent-soft)]"
                  : "bg-foreground/25",
              )}
            />
            {step}
          </div>
        ))}
      </div>
    </>
  );
}

function SchemeVisual() {
  return (
    <>
      <div className={cn(tile, "col-span-2 flex min-h-40 flex-col gap-2.5")}>
        <span className={label}>Schemes matched to eligibility</span>
        {[78, 62, 70].map((width, index) => (
          <div
            key={width}
            className="flex items-center justify-between gap-4 rounded-2xl border border-foreground/10 px-4 py-3"
          >
            <div className="min-w-0 flex-1 space-y-1.5">
              <span
                className="block h-2 rounded-full bg-foreground/35"
                style={{ width: `${width}%` }}
              />
              <span
                className="block h-1.5 rounded-full bg-foreground/15"
                style={{ width: `${width - 25}%` }}
              />
            </div>
            <span
              className={cn(
                "shrink-0 rounded-full px-3 py-1 text-[0.6rem] tracking-[0.18em] uppercase",
                index === 1
                  ? "border border-foreground/15 text-muted-foreground"
                  : "bg-gradient-accent text-accent-foreground",
              )}
            >
              {index === 1 ? "Check" : "Eligible"}
            </span>
          </div>
        ))}
      </div>
      <div className={cn(tile, "flex flex-col gap-2")}>
        <span className={label}>ConnectAI</span>
        <span className="ml-auto h-6 w-3/4 rounded-2xl rounded-br-sm bg-foreground/20" />
        <span className="h-10 w-5/6 rounded-2xl rounded-bl-sm bg-gradient-accent" />
        <span className="ml-auto h-6 w-1/2 rounded-2xl rounded-br-sm bg-foreground/20" />
      </div>
      <div className={cn(tile, "flex flex-col gap-3")}>
        <span className={label}>Student profile</span>
        {[90, 55, 72].map((width) => (
          <span key={width} className="h-2 rounded-full bg-foreground/10">
            <span
              className="block h-full rounded-full bg-accent-soft/70"
              style={{ width: `${width}%` }}
            />
          </span>
        ))}
      </div>
    </>
  );
}

/** Abstract illustration of the idea behind a project — not a screenshot of the product. */
export function ProjectVisual({ kind }: { kind: ProjectVisualKind }) {
  return (
    <figure className="flex h-full flex-col">
      <div aria-hidden className="grid flex-1 grid-cols-2 gap-3">
        {kind === "voice" && <VoiceVisual />}
        {kind === "agri" && <AgriVisual />}
        {kind === "scheme" && <SchemeVisual />}
      </div>
      <figcaption className="mt-3 text-[0.65rem] tracking-[0.18em] text-muted-foreground uppercase">
        Concept illustration — not a product screenshot
      </figcaption>
    </figure>
  );
}
