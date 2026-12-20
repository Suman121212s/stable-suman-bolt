import { Link } from "@tanstack/react-router";
import { targetReserves } from "@/lib/siteData";

export default function ReservePreview() {
  return (
    <section className="border-b border-[#8d6346]/40 bg-[#3a2029] text-[#f5f0e8]">
      <div className="mx-auto max-w-[1400px] px-6 py-20 lg:px-10 lg:py-28">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2.5 border border-[#ff6e00]/50 bg-[#4c2b36] px-3 py-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#c6f91f]" />
              <p className="font-mono text-[10px] font-medium uppercase tracking-[0.26em] text-[#ddf45b]">
                Target reserve basket
              </p>
            </div>
            <h2 className="mt-7 font-display text-3xl leading-[1.15] tracking-tight text-[#fffaf2] sm:text-4xl">
              What will sit behind{" "}
              <span className="text-[#c6f91f] underline decoration-[#ff6e00] decoration-2 underline-offset-8">
                every dollar
              </span>
              .
            </h2>
            <p className="mt-6 text-[17px] leading-[1.7] text-[#e6d5c3]">
              The allocation is fixed by policy and reported monthly, asset class by asset class,
              with custodian and maturity disclosed. Nothing in the basket is lent out or pledged.
            </p>
            <Link
              to="/transparency"
              className="mt-8 inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#ff6e00] transition-colors hover:text-[#c6f91f]"
            >
              How it will be attested →
            </Link>
          </div>

          <div className="lg:col-span-7">
            <div className="divide-y divide-[#8d6346]/40 overflow-hidden border border-[#ff6e00]/60 bg-[#4c2b36]">
              {targetReserves.map((asset) => (
                <div
                  key={asset.name}
                  className="px-6 py-6 transition-colors hover:bg-[#53303b] lg:px-8"
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <p className="font-display text-[17px] tracking-tight text-[#ff6e00] hover:text-[#c6f91f] transition-colors lg:text-[19px]">
                      {asset.name}
                    </p>
                    <p className="font-mono text-[15px] font-semibold text-[#c6f91f]">
                      {asset.share.toFixed(1)}%
                    </p>
                  </div>
                  <div className="mt-3.5 h-1.5 w-full overflow-hidden bg-[#2e1820]">
                    <div
                      className="h-full bg-gradient-to-r from-[#ff6e00] to-[#c6f91f]"
                      style={{ width: `${asset.share}%` }}
                    />
                  </div>
                  <p className="mt-3 text-[13px] leading-relaxed text-[#fffaf2]">
                    {asset.detail}
                  </p>
                </div>
              ))}
            </div>
            <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.22em] text-[#c49f83]">
              Target allocation · final composition disclosed at launch
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}