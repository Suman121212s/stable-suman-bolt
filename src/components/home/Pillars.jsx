import { pillars } from "@/lib/siteData";

export default function Pillars() {
  return (
    <section className="relative border-b border-[#8d6346]/40 bg-[#4c2b36] text-[#f5f0e8]">
      {/* Subtle institutional grid sheen */}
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
                The four commitments
              </p>
            </div>
            <h2 className="mt-7 max-w-2xl font-display text-3xl leading-[1.15] tracking-tight text-[#fffaf2] sm:text-4xl lg:text-[44px]">
              Stability is a{" "}
              <span className="text-[#c6f91f] underline decoration-[#ff6e00] decoration-2 underline-offset-8">
                policy
              </span>
              , not a promise.
            </h2>
          </div>
          <p className="max-w-sm text-[15px] leading-relaxed text-[#e6d5c3]">
            Each commitment below is written into the published reserve policy and tested by an
            independent accounting firm every month.
          </p>
        </div>

        <div className="mt-14 grid gap-px border border-[#ff6e00]/60 bg-[#8d6346]/50 sm:grid-cols-2">
          {pillars.map((pillar) => (
            <div
              key={pillar.n}
              className="group relative bg-[#3a2029] p-7 transition-colors duration-200 hover:bg-[#42252f] lg:p-10"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] font-semibold tracking-[0.22em] text-[#c6f91f]">
                  {pillar.n}
                </span>
                <span className="h-1 w-6 bg-[#8d6346]/50 transition-all duration-200 group-hover:w-10 group-hover:bg-[#ff6e00]" />
              </div>
              <h3 className="mt-6 font-display text-xl tracking-tight text-[#ff6e00] transition-colors group-hover:text-[#c6f91f] lg:text-[22px]">
                {pillar.title}
              </h3>
              <p className="mt-3 max-w-md text-[15px] leading-relaxed text-[#e6d5c3]">
                {pillar.body}
              </p>
              <span className="absolute inset-x-0 bottom-0 h-px w-0 bg-gradient-to-r from-[#ff6e00] to-[#c6f91f] transition-all duration-500 group-hover:w-full" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}