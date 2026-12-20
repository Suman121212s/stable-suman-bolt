import { createFileRoute, Link } from "@tanstack/react-router";
import PageHero from "@/components/site/PageHero";
import MemeProjects from "@/components/meme/MemeProjects";
import { ecosystem } from "@/lib/siteData";

export const Route = createFileRoute("/_site/ecosystem")({
  head: () => ({
    meta: [
      { title: "For exchanges & market makers — USDN" },
      {
        name: "description",
        content:
          "Integrate USDN: listing terms, settlement, liquidity and the design-partner programme for exchanges, market makers and payment providers ahead of launch.",
      },
    ],
  }),
  component: EcosystemPage,
});

const INTEGRATION = [
  {
    step: "01",
    title: "Introduce your venue",
    body: "Tell us the networks you settle on, the pairs you would quote and the volume you expect. One call, no procurement theatre.",
  },
  {
    step: "02",
    title: "Diligence the issuer",
    body: "Reserve policy, custody structure, attestation scope and redemption terms — all published, all available before you sign anything.",
  },
  {
    step: "03",
    title: "Integrate the contracts",
    body: "Design partners receive the production contract addresses and issuance API access on the launch networks ahead of general availability.",
  },
  {
    step: "04",
    title: "Settle with the desk",
    body: "Direct mint and redemption with NIS Tech, T+0 on receipt, with a named contact at the issuance desk for the life of the relationship.",
  },
];

const BENEFITS = [
  {
    title: "A dollar leg without bridge risk",
    body: "Native issuance on the networks you already settle on means no wrapped assets, no bridge exposure and no third-party redemption queue.",
  },
  {
    title: "Terms you can show compliance",
    body: "A published reserve policy, monthly attestation and a written redemption right give your risk and compliance teams a document to review rather than a promise to accept.",
  },
  {
    title: "Liquidity support at launch",
    body: "Design partners work with NIS Tech on market-maker arrangements and launch incentives so the book is not empty on day one.",
  },
  {
    title: "Direct settlement",
    body: "Mint and redeem with the issuer itself, at par, with no intermediary in the flow and no dependence on a secondary market for redemptions.",
  },
];

const GROUPS = [
  { key: "exchanges", label: "Exchanges", note: "Target listing venues" },
  { key: "defi", label: "DeFi protocols", note: "Target integrations" },
  { key: "payments", label: "Payments & custody", note: "Target partners" },
];

function EcosystemPage() {
  return (
    <div className="min-h-screen bg-[#4c2b36] text-[#f5f0e8] selection:bg-[#c6f91f] selection:text-[#4c2b36]">
      <PageHero
        eyebrow="For exchanges & market makers"
        title="A settlement asset that survives diligence."
        intro="USDN is built for the venues that have to hold it: published reserve terms, monthly attestation, native issuance on the networks you settle on and direct redemption with the issuer."
        meta={["Design partners onboarding", "Mint fee 0.00%", "Settlement T+0"]}
      />

      <MemeProjects />

      {/* Integration Steps */}
      <section className="relative border-b border-[#8d6346]/40 bg-[#4c2b36]">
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
                  Integration
                </p>
              </div>
              <h2 className="mt-7 max-w-2xl font-display text-3xl leading-[1.15] tracking-tight text-[#fffaf2] sm:text-4xl lg:text-[42px]">
                Four steps to{" "}
                <span className="text-[#c6f91f] underline decoration-[#ff6e00] decoration-2 underline-offset-8">
                  launch
                </span>
                .
              </h2>
            </div>
            <p className="max-w-sm text-[15px] leading-relaxed text-[#e6d5c3]">
              Most partners complete the commercial conversation in a week and integration before
              the public launch window.
            </p>
          </div>

          <ol className="mt-14 grid gap-px border border-[#8d6346]/60 bg-[#8d6346]/50 md:grid-cols-2 lg:grid-cols-4">
            {INTEGRATION.map((item) => (
              <li
                key={item.step}
                className="group relative bg-[#3a2029] p-7 transition-colors duration-200 hover:bg-[#42252f]"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] font-semibold tracking-[0.22em] text-[#c6f91f]">
                    {item.step}
                  </span>
                  <span className="h-1 w-6 bg-[#8d6346]/50 transition-all duration-200 group-hover:w-10 group-hover:bg-[#ff6e00]" />
                </div>
                <h3 className="mt-6 font-display text-[18px] leading-snug tracking-tight text-[#ff6e00] group-hover:text-[#c6f91f] transition-colors">
                  {item.title}
                </h3>
                <p className="mt-3 text-[14px] leading-relaxed text-[#e6d5c3]">{item.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Benefits Grid */}
      <section className="border-b border-[#8d6346]/40 bg-[#3a2029]">
        <div className="mx-auto max-w-[1400px] px-6 py-20 lg:px-10 lg:py-28">
          <p className="font-mono text-[10px] font-medium uppercase tracking-[0.28em] text-[#c6f91f]">
            Why venues choose USDN
          </p>
          <h2 className="mt-5 max-w-2xl font-display text-3xl leading-[1.15] tracking-tight text-[#fffaf2] sm:text-4xl lg:text-[42px]">
            Built for the{" "}
            <span className="text-[#c6f91f] underline decoration-[#ff6e00] decoration-2 underline-offset-8">
              balance sheet
            </span>
            , not the brochure.
          </h2>

          <div className="mt-14 grid gap-px border border-[#8d6346]/60 bg-[#8d6346]/50 md:grid-cols-2">
            {BENEFITS.map((b, i) => (
              <div
                key={b.title}
                className="group bg-[#4c2b36] p-7 transition-colors duration-200 hover:bg-[#53303b] lg:p-9"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] tracking-[0.22em] text-[#ff6e00]">
                    0{i + 1}
                  </span>
                  <span className="h-1 w-6 bg-[#8d6346]/50 transition-all duration-200 group-hover:w-10 group-hover:bg-[#c6f91f]" />
                </div>
                <h3 className="mt-5 font-display text-xl tracking-tight text-[#ff6e00] group-hover:text-[#c6f91f] transition-colors">
                  {b.title}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-[#e6d5c3]">{b.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Target Ecosystem & CTA */}
      <section className="relative bg-[#4c2b36]">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#8d634614_1px,transparent_1px),linear-gradient(to_bottom,#8d634614_1px,transparent_1px)] bg-[size:48px_48px]"
        />

        <div className="relative mx-auto max-w-[1400px] px-6 py-20 lg:px-10 lg:py-28">
          <p className="font-mono text-[10px] font-medium uppercase tracking-[0.28em] text-[#c6f91f]">
            Target ecosystem
          </p>
          <h2 className="mt-5 max-w-2xl font-display text-3xl leading-[1.15] tracking-tight text-[#fffaf2] sm:text-4xl">
            Where USDN is being designed to plug in.
          </h2>
          <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-[#e6d5c3]">
            The venues below are targets for the launch and integration pipeline. Nothing on this
            page is a live integration or an announcement of a partnership — confirmed venues will be
            listed here as they go live.
          </p>

          <div className="mt-12 divide-y divide-[#8d6346]/40 overflow-hidden border border-[#8d6346]/60 bg-[#3a2029]">
            {GROUPS.map((group) => (
              <div key={group.key} className="p-7 transition-colors hover:bg-[#42252f] lg:p-9">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-[18px] tracking-tight text-[#fffaf2]">
                    {group.label}
                  </h3>
                  <span className="font-mono text-[9px] font-medium uppercase tracking-[0.24em] text-[#ddf45b]">
                    {group.note}
                  </span>
                </div>
                <div className="mt-5 flex flex-wrap gap-2.5">
                  {ecosystem[group.key].map((name) => (
                    <span
                      key={name}
                      className="border border-[#8d6346]/60 bg-[#4c2b36] px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#e6d5c3] transition-colors hover:border-[#c6f91f]/60 hover:text-[#c6f91f]"
                    >
                      {name}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-14 flex flex-col items-start justify-between gap-6 border border-[#c6f91f]/40 bg-[#3a2029] p-8 sm:flex-row sm:items-center lg:p-10">
            <div>
              <p className="font-mono text-[9px] uppercase tracking-[0.24em] text-[#ddf45b]">
                Design-Partner Programme
              </p>
              <p className="mt-2 font-display text-2xl tracking-tight text-[#fffaf2]">
                Want your venue on this list?
              </p>
              <p className="mt-2 max-w-lg text-[15px] leading-relaxed text-[#e6d5c3]">
                Design-partner slots are limited and allocated before launch.
              </p>
            </div>
            <Link
              to="/contact"
              className="bevel shrink-0 bg-[#ff6e00] px-7 py-4 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#fffaf2] transition-all hover:bg-[#c6f91f] hover:text-[#4c2b36]"
            >
              Apply now →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}