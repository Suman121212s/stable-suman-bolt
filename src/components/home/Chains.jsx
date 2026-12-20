import { chains } from "@/lib/siteData";

export default function Chains() {
  return (
    <section className="relative border-b border-[#8d6346]/40 bg-[#4c2b36] text-[#f5f0e8]">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#8d634614_1px,transparent_1px),linear-gradient(to_bottom,#8d634614_1px,transparent_1px)] bg-[size:48px_48px]"
      />

      <div className="relative mx-auto max-w-[1400px] px-6 py-20 lg:px-10 lg:py-28">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-[10px] font-medium uppercase tracking-[0.28em] text-[#c6f91f]">
              Networks
            </p>
            <h2 className="mt-5 max-w-2xl font-display text-3xl leading-[1.15] tracking-tight text-[#fffaf2] sm:text-4xl">
              Native issuance,{" "}
              <span className="text-[#c6f91f] underline decoration-[#ff6e00] decoration-2 underline-offset-8">
                never bridged
              </span>
              .
            </h2>
          </div>
          <p className="max-w-sm text-[15px] leading-relaxed text-[#e6d5c3]">
            Each deployment is issued and redeemed directly by NIS Tech, so a venue never carries
            bridge risk to hold a dollar leg.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-px border border-[#8d6346]/60 bg-[#8d6346]/40 md:grid-cols-3 lg:grid-cols-4">
          {chains.map((chain) => (
            <div
              key={chain.name}
              className="group bg-[#3a2029] p-6 transition-colors duration-200 hover:bg-[#42252f]"
            >
              <div className="flex items-start justify-between gap-2">
                <p className="font-display text-[17px] font-medium tracking-tight text-[#ff6e00] transition-colors group-hover:text-[#c6f91f]">
                  {chain.name}
                </p>
                <span
                  className={
                    chain.when === "Launch"
                      ? "inline-flex shrink-0 items-center gap-1.5 border border-[#c6f91f]/50 bg-[#c6f91f]/10 px-2 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-[0.16em] text-[#c6f91f]"
                      : "shrink-0 border border-[#8d6346]/60 bg-[#4c2b36]/50 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.16em] text-[#c49f83]"
                  }
                >
                  {chain.when === "Launch" && (
                    <span className="h-1 w-1 rounded-full bg-[#c6f91f]" />
                  )}
                  {chain.when}
                </span>
              </div>
              <div className="mt-5 h-0.5 w-6 bg-[#8d6346]/50 transition-all duration-200 group-hover:w-10 group-hover:bg-[#ff6e00]" />
              <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.18em] text-[#ddf45b]">
                {chain.token}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}