import { createFileRoute, Link } from "@tanstack/react-router";
import PageHero from "@/components/site/PageHero";
import { principles } from "@/lib/siteData";

export const Route = createFileRoute("/_site/about")({
  head: () => ({
    meta: [
      { title: "About NIS Tech — the team behind USDN" },
      {
        name: "description",
        content:
          "NIS Tech builds USDN, a fully reserved dollar stablecoin for venues and market makers. Our principles, our operating model and how we intend to earn trust before launch.",
      },
    ],
  }),
  component: AboutPage,
});

const FACTS = [
  ["Founded", "2024"],
  ["Headquarters", "Road Town, BVI"],
  ["Engineering", "Zug, Switzerland"],
  ["Focus", "Issuance & settlement"],
];

const EXCLUDED_ACTIVITIES = [
  {
    code: "01",
    text: "No lending, staking or rehypothecation of reserve assets.",
  },
  {
    code: "02",
    text: "No proprietary trading against the peg.",
  },
  {
    code: "03",
    text: "No yield token used to subsidise adoption.",
  },
];

function AboutPage() {
  return (
    <div className="min-h-screen bg-[#4c2b36] text-[#f5f0e8] selection:bg-[#c6f91f] selection:text-[#4c2b36]">
      <PageHero
        eyebrow="About"
        title="An issuer, not a trading desk."
        intro="NIS Tech exists to do one thing properly: turn a dollar into a token and back again, at par, on terms a counterparty can verify. USDN is the whole product."
        meta={["Founded 2024", "British Virgin Islands", "Pre-launch"]}
      />

      {/* Thesis & Operational Facts */}
      <section className="relative border-y border-[#8d6346]/40 bg-[#4c2b36]">
        {/* Subtle institutional grid sheen */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#8d634614_1px,transparent_1px),linear-gradient(to_bottom,#8d634614_1px,transparent_1px)] bg-[size:48px_48px]"
        />

        <div className="relative mx-auto max-w-[1400px] px-6 py-20 lg:px-10 lg:py-28">
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
            {/* Left column: Narrative */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2.5 border border-[#8d6346]/50 bg-[#3a2029] px-3 py-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-[#c6f91f]" />
                <p className="font-mono text-[10px] font-medium uppercase tracking-[0.26em] text-[#c6f91f]">
                  Why we are building this
                </p>
              </div>

              <h2 className="mt-7 font-display text-3xl leading-[1.15] tracking-tight text-[#fffaf2] sm:text-4xl lg:text-[42px]">
                Stablecoins failed on{" "}
                <span className="text-[#c6f91f] underline decoration-[#ff6e00] decoration-2 underline-offset-8">
                  paperwork
                </span>
                , not on technology.
              </h2>

              <div className="mt-8 space-y-6 text-[17px] leading-[1.7] text-[#e6d5c3]">
                <p>
                  Moving a dollar on-chain takes seconds. Proving that the dollar is actually there
                  has taken years, and the market has learned to price that doubt into every
                  stablecoin it holds. Reserves reported quarterly. Attestations that cover a moment
                  rather than a period. Redemption terms buried in an appendix.
                </p>
                <p>
                  NIS Tech was founded on a narrower thesis: if the reserve policy, the custody
                  arrangements and the redemption right are published before the token exists, the
                  market does not have to trust the issuer — it can read the terms and check the
                  monthly report against them.
                </p>
                <p className="border-l-2 border-[#ff6e00] pl-5 text-[#fffaf2]/90">
                  That is why USDN is launching with a published policy, engaged custodians and an
                  appointed attestation firm, and why the first monthly report will be published
                  within thirty days of the first token being minted.
                </p>
              </div>
            </div>

            {/* Right column: Facts & Guardrails */}
            <div className="flex flex-col gap-6 lg:col-span-5">
              <div className="overflow-hidden border border-[#8d6346]/60 bg-[#3a2029]">
                <div className="flex items-center justify-between border-b border-[#8d6346]/40 px-5 py-3">
                  <span className="font-mono text-[9px] uppercase tracking-[0.26em] text-[#ddf45b]">
                    Entity Snapshot
                  </span>
                  <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#e6d5c3]">
                    USDN / 1:1 USD
                  </span>
                </div>
                <dl className="grid grid-cols-2 gap-px bg-[#8d6346]/40">
                  {FACTS.map(([label, value]) => (
                    <div
                      key={label}
                      className="bg-[#3a2029] p-6 transition-colors hover:bg-[#42252f]"
                    >
                      <dt className="font-mono text-[9px] uppercase tracking-[0.24em] text-[#e6d5c3]">
                        {label}
                      </dt>
                      <dd className="mt-2 font-display text-[17px] font-medium tracking-tight text-[#ff6e00] hover:text-[#c6f91f] transition-colors lg:text-[19px]">
                        {value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="border border-[#8d6346]/60 bg-[#3a2029] p-6">
                <div className="flex items-center justify-between">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.24em] text-[#ff6e00]">
                    What we do not do
                  </p>
                  <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#c6f91f]/80">
                    Hard limits
                  </span>
                </div>

                <ul className="mt-5 divide-y divide-[#8d6346]/30">
                  {EXCLUDED_ACTIVITIES.map((item) => (
                    <li key={item.code} className="flex gap-4 py-3.5 first:pt-0 last:pb-0">
                      <span className="font-mono text-[10px] text-[#c6f91f]">{item.code}</span>
                      <span className="text-[14px] leading-relaxed text-[#e6d5c3]">
                        {item.text}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Operating Principles & CTA */}
      <section className="bg-[#3a2029]">
        <div className="mx-auto max-w-[1400px] px-6 py-20 lg:px-10 lg:py-28">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[10px] font-medium uppercase tracking-[0.28em] text-[#c6f91f]">
                How we operate
              </p>
              <h2 className="mt-5 max-w-2xl font-display text-3xl leading-[1.15] tracking-tight text-[#fffaf2] sm:text-4xl lg:text-[42px]">
                Three principles,{" "}
                <span className="text-[#c6f91f] underline decoration-[#ff6e00] decoration-2 underline-offset-8">
                  in order 
                </span>
                  of priority.
              </h2>
            </div>
            <p className="max-w-xs font-mono text-[10px] uppercase leading-relaxed tracking-[0.18em] text-[#c49f83]">
              Every operational decision resolves upward to item 01.
            </p>
          </div>

          <div className="mt-14 grid gap-px border border-[#8d6346]/60 bg-[#8d6346]/50 lg:grid-cols-3">
            {principles.map((p, i) => (
              <div
                key={p.title}
                className="group relative bg-[#4c2b36] p-8 transition-colors duration-200 hover:bg-[#53303b] lg:p-10"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] font-semibold tracking-[0.22em] text-[#c6f91f]">
                    0{i + 1}
                  </span>
                  <span className="h-1 w-6 bg-[#8d6346]/50 transition-all duration-200 group-hover:w-10 group-hover:bg-[#ff6e00]" />
                </div>
                <h3 className="mt-7 font-display text-xl tracking-tight text-[#ff6e00] hover:text-[#c6f91f] transition-colors">
                  {p.title}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-[#e6d5c3]">{p.body}</p>
              </div>
            ))}
          </div>

          {/* High-contrast CTA Bar */}
          <div className="mt-14 flex flex-col items-start justify-between gap-6 border border-[#c6f91f]/40 bg-[#4c2b36] p-8 sm:flex-row sm:items-center lg:p-10">
            <div>
              <p className="font-mono text-[9px] uppercase tracking-[0.24em] text-[#ddf45b]">
                Primary Documentation
              </p>
              <p className="mt-2 font-display text-2xl tracking-tight text-[#fffaf2]">
                Read the reserve policy first.
              </p>
              <p className="mt-2 max-w-lg text-[15px] leading-relaxed text-[#e6d5c3]">
                It is the document every other claim on this site is measured against.
              </p>
            </div>
            <Link
              to="/transparency"
              className="bevel shrink-0 bg-[#ff6e00] px-7 py-4 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#fffaf2] transition-all hover:bg-[#c6f91f] hover:text-[#4c2b36]"
            >
              Transparency →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}