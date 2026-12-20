import { createFileRoute, Link } from "@tanstack/react-router";
import PageHero from "@/components/site/PageHero";
import { attestationCommitments, targetReserves } from "@/lib/siteData";

export const Route = createFileRoute("/_site/transparency")({
  head: () => ({
    meta: [
      { title: "Transparency & reserves — USDN" },
      {
        name: "description",
        content:
          "The USDN reserve policy, the target reserve basket, the monthly attestation commitment and exactly what will be published every month once USDN launches.",
      },
    ],
  }),
  component: TransparencyPage,
});

const PUBLISHED = [
  "Total reserves and circulating supply, measured at the same timestamp",
  "Composition by asset class, with maturity bands for Treasury holdings",
  "Custodian and account structure for every reserve asset",
  "The reserve ratio, calculated against circulating supply",
  "Any change to the reserve policy, dated and described",
];

const POLICY = [
  {
    title: "Eligible assets",
    body: "Cash and cash equivalents at systemically important banks, overnight reverse repo collateralised by U.S. government obligations, and U.S. Treasury bills with ninety days or less to maturity. Nothing else is permitted.",
  },
  {
    title: "Custody",
    body: "Reserve assets sit in segregated accounts in the name of NIS Tech for the benefit of USDN holders, with qualified custodians and banks that are not affiliated with the company.",
  },
  {
    title: "No encumbrance",
    body: "Reserve assets are not lent, staked, pledged, rehypothecated or used as collateral for any other obligation of NIS Tech or any affiliate.",
  },
  {
    title: "Issuance discipline",
    body: "A token is minted only after the corresponding dollar has settled into the reserve account, and burned only on redemption. Supply can never run ahead of reserves.",
  },
  {
    title: "Redemption right",
    body: "Verified holders may redeem USDN with NIS Tech at par, in USD, to a named bank account. Redemptions are processed on the day of receipt, subject to verification and sanctions screening.",
  },
  {
    title: "Change control",
    body: "The policy is amended only by a dated, published notice, and never in a way that reduces backing or redemption rights for tokens already in issuance.",
  },
];

function TransparencyPage() {
  return (
    <div className="min-h-screen bg-[#4c2b36] text-[#f5f0e8] selection:bg-[#c6f91f] selection:text-[#4c2b36]">
      <PageHero
        eyebrow="Transparency"
        title="Read the terms. Then check the report against them."
        intro="A stablecoin should be diligenced like a counterparty, not like a product. This page holds the reserve policy, the attestation commitment and the reports themselves once issuance begins."
        meta={["Policy published Dec 2026", "Attestation monthly", "Reports public"]}
      />

      {/* Current Status Banner */}
      <section className="relative border-b border-[#8d6346]/40 bg-[#4c2b36]">
        <div className="mx-auto max-w-[1400px] px-6 py-14 lg:px-10 lg:py-16">
          <div className="flex flex-col gap-5 border border-[#c6f91f]/40 bg-[#3a2029] p-7 sm:flex-row sm:items-center sm:justify-between lg:p-8">
            <div className="flex items-start gap-4">
              <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#c6f91f]" />
              <div>
                <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.26em] text-[#ddf45b]">
                  Current status
                </p>
                <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-[#e6d5c3]">
                  USDN is pre-launch, so there is no attestation to publish yet. The first monthly
                  report will be published within thirty days of the first token being issued.
                </p>
              </div>
            </div>
            <span className="inline-flex w-fit shrink-0 items-center gap-2 border border-[#ff6e00]/60 bg-[#4c2b36] px-3.5 py-1.5 font-mono text-[9px] font-semibold uppercase tracking-[0.2em] text-[#ff6e00]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#ff6e00]" />
              Pre-launch
            </span>
          </div>
        </div>
      </section>

      {/* Reserve Policy */}
      <section className="relative border-b border-[#8d6346]/40 bg-[#4c2b36]">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#8d634614_1px,transparent_1px),linear-gradient(to_bottom,#8d634614_1px,transparent_1px)] bg-[size:48px_48px]"
        />

        <div className="relative mx-auto max-w-[1400px] px-6 py-20 lg:px-10 lg:py-28">
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-2.5 border border-[#8d6346]/50 bg-[#3a2029] px-3 py-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-[#c6f91f]" />
                <p className="font-mono text-[10px] font-medium uppercase tracking-[0.26em] text-[#c6f91f]">
                  Reserve policy
                </p>
              </div>
              <h2 className="mt-7 font-display text-3xl leading-[1.15] tracking-tight text-[#fffaf2] sm:text-4xl lg:text-[42px]">
                Six rules that{" "}
                <span className="text-[#c6f91f] underline decoration-[#ff6e00] decoration-2 underline-offset-8">
                  do not move
                </span>
                .
              </h2>
              <p className="mt-6 text-[17px] leading-[1.7] text-[#e6d5c3]">
                The policy was published in December 2026, before launch, so that counterparties
                could review the terms ahead of any commercial discussion.
              </p>
            </div>

            <div className="lg:col-span-7">
              <dl className="divide-y divide-[#8d6346]/40 overflow-hidden border border-[#8d6346]/60 bg-[#3a2029]">
                {POLICY.map((item, i) => (
                  <div
                    key={item.title}
                    className="group px-6 py-6 transition-colors hover:bg-[#42252f] lg:px-8"
                  >
                    <div className="flex items-baseline gap-4">
                      <span className="font-mono text-[11px] font-semibold tracking-[0.22em] text-[#c6f91f]">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <dt className="font-display text-[18px] tracking-tight text-[#ff6e00] group-hover:text-[#c6f91f] transition-colors">
                        {item.title}
                      </dt>
                    </div>
                    <dd className="mt-2.5 pl-8 text-[14px] leading-relaxed text-[#e6d5c3]">
                      {item.body}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* Target Basket & Monthly Disclosures */}
      <section className="border-b border-[#8d6346]/40 bg-[#3a2029]">
        <div className="mx-auto max-w-[1400px] px-6 py-20 lg:px-10 lg:py-28">
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <p className="font-mono text-[10px] font-medium uppercase tracking-[0.28em] text-[#c6f91f]">
                Target basket
              </p>
              <h2 className="mt-5 font-display text-3xl leading-[1.15] tracking-tight text-[#fffaf2] sm:text-4xl">
                What the reserves will be made of.
              </h2>

              <div className="mt-10 divide-y divide-[#8d6346]/40 overflow-hidden border border-[#8d6346]/60 bg-[#4c2b36]">
                {targetReserves.map((asset) => (
                  <div key={asset.name} className="px-6 py-6 transition-colors hover:bg-[#53303b]">
                    <div className="flex items-baseline justify-between gap-4">
                      <p className="font-display text-[17px] tracking-tight text-[#fffaf2]">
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
                    <p className="mt-3 text-[13px] leading-relaxed text-[#e6d5c3]">
                      {asset.detail}
                    </p>
                  </div>
                ))}
              </div>

              <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.22em] text-[#c49f83]">
                Target allocation · final composition disclosed at launch
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="border border-[#8d6346]/60 bg-[#4c2b36] p-7 lg:p-8">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.28em] text-[#ddf45b]">
                  Published monthly
                </p>
                <h2 className="mt-5 font-display text-2xl leading-tight tracking-tight text-[#fffaf2] sm:text-3xl">
                  The same five lines, every month.
                </h2>
                <ul className="mt-8 divide-y divide-[#8d6346]/30">
                  {PUBLISHED.map((line, i) => (
                    <li
                      key={line}
                      className="flex items-start gap-3.5 py-4 first:pt-0 last:pb-0 text-[15px] leading-relaxed text-[#e6d5c3]"
                    >
                      <span className="mt-0.5 font-mono text-[10px] font-semibold text-[#c6f91f]">
                        0{i + 1}
                      </span>
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Attestation Commitment & Contact CTA */}
      <section className="relative bg-[#4c2b36]">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#8d634614_1px,transparent_1px),linear-gradient(to_bottom,#8d634614_1px,transparent_1px)] bg-[size:48px_48px]"
        />

        <div className="relative mx-auto max-w-[1400px] px-6 py-20 lg:px-10 lg:py-28">
          <p className="font-mono text-[10px] font-medium uppercase tracking-[0.28em] text-[#c6f91f]">
            Attestation
          </p>
          <h2 className="mt-5 max-w-2xl font-display text-3xl leading-[1.15] tracking-tight text-[#fffaf2] sm:text-4xl">
            The commitment, stated plainly.
          </h2>

          <div className="mt-14 grid gap-px border border-[#8d6346]/60 bg-[#8d6346]/50 sm:grid-cols-2 lg:grid-cols-4">
            {attestationCommitments.map((c) => (
              <div
                key={c.k}
                className="group bg-[#3a2029] p-7 transition-colors duration-200 hover:bg-[#42252f]"
              >
                <p className="font-mono text-[9px] uppercase tracking-[0.24em] text-[#c49f83]">
                  {c.k}
                </p>
                <p className="mt-3 font-display text-[18px] font-medium tracking-tight text-[#c6f91f]">
                  {c.v}
                </p>
                <div className="mt-3 h-0.5 w-6 bg-[#8d6346]/50 transition-all duration-200 group-hover:w-10 group-hover:bg-[#ff6e00]" />
                <p className="mt-4 text-[13px] leading-relaxed text-[#e6d5c3]">{c.d}</p>
              </div>
            ))}
          </div>

          <div className="mt-14 flex flex-col items-start justify-between gap-6 border border-[#c6f91f]/40 bg-[#3a2029] p-8 sm:flex-row sm:items-center lg:p-10">
            <div>
              <p className="font-mono text-[9px] uppercase tracking-[0.24em] text-[#ddf45b]">
                Issuance Desk
              </p>
              <p className="mt-2 max-w-lg font-display text-2xl leading-snug tracking-tight text-[#fffaf2]">
                Questions about the reserves? Ask the issuance desk directly.
              </p>
            </div>
            <Link
              to="/contact"
              className="bevel shrink-0 bg-[#ff6e00] px-7 py-4 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#fffaf2] transition-all hover:bg-[#c6f91f] hover:text-[#4c2b36]"
            >
              Contact us →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}