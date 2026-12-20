import { milestones } from "@/lib/siteData";

const DOT = {
  done: "bg-[#c6f91f]",
  active: "bg-[#ff6e00] pulse-dot",
  next: "bg-[#8d6346]/60",
};

const LABEL_STYLE = {
  done: "text-[#c6f91f]",
  active: "text-[#ff6e00]",
  next: "text-[#c49f83]",
};

export default function Roadmap() {
  return (
    <section className="relative border-b border-[#8d6346]/40 bg-[#4c2b36] text-[#f5f0e8]">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#8d634614_1px,transparent_1px),linear-gradient(to_bottom,#8d634614_1px,transparent_1px)] bg-[size:48px_48px]"
      />

      <div className="relative mx-auto max-w-[1400px] px-6 py-20 lg:px-10 lg:py-28">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <div className="inline-flex items-center gap-2.5 border border-[#8d6346]/50 bg-[#3a2029] px-3 py-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#c6f91f]" />
              <p className="font-mono text-[10px] font-medium uppercase tracking-[0.26em] text-[#c6f91f]">
                Launch plan
              </p>
            </div>
            <h2 className="mt-7 max-w-2xl font-display text-3xl leading-[1.15] tracking-tight text-[#fffaf2] sm:text-4xl">
              Three done,{" "}
              <span className="text-[#c6f91f] underline decoration-[#ff6e00] decoration-2 underline-offset-8">
                three to go
              </span>
              .
            </h2>
          </div>
          <p className="max-w-sm text-[15px] leading-relaxed text-[#e6d5c3]">
            We publish each milestone as it closes. No dates move quietly — if the plan changes, the
            plan changes here.
          </p>
        </div>

        <ol className="mt-14 grid gap-px border border-[#8d6346]/60 bg-[#8d6346]/50 md:grid-cols-2 lg:grid-cols-3">
          {milestones.map((m) => (
            <li
              key={m.title}
              className="group bg-[#3a2029] p-7 transition-colors duration-200 hover:bg-[#42252f] lg:p-8"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#ddf45b]">
                  {m.period}
                </span>
                <span className={`h-2 w-2 rounded-full ${DOT[m.state]}`} />
              </div>
              <h3 className="mt-5 font-display text-[18px] leading-snug tracking-tight text-[#ff6e00] transition-colors group-hover:text-[#c6f91f]">
                {m.title}
              </h3>
              <p className="mt-3 text-[14px] leading-relaxed text-[#e6d5c3]">{m.body}</p>
              <div className="mt-6 flex items-center justify-between border-t border-[#8d6346]/30 pt-4">
                <p
                  className={`font-mono text-[9px] font-semibold uppercase tracking-[0.24em] ${LABEL_STYLE[m.state]}`}
                >
                  {m.state === "done"
                    ? "Complete"
                    : m.state === "active"
                      ? "In progress"
                      : "Planned"}
                </p>
                <span className="h-0.5 w-5 bg-[#8d6346]/50 transition-all duration-200 group-hover:w-8 group-hover:bg-[#ff6e00]" />
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}