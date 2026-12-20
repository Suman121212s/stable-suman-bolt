import { createFileRoute, Link } from "@tanstack/react-router";
import PageHero from "@/components/site/PageHero";
import { chains, specs, useCases } from "@/lib/siteData";

export const Route = createFileRoute("/_site/usdn")({
  head: () => ({
    meta: [
      { title: "USDN token specification — NIS Tech" },
      {
        name: "description",
        content:
          "USDN specifications: 1:1 USD peg, reserve-backed issuance, ERC-20 / TRC-20 / SPL deployments, mint and redemption terms, and how issuance works.",
      },
    ],
  }),
  component: UsdnPage,
});

const FLOW = [
  {
    step: "01",
    title: "Verify once",
    body: "Entity documentation, beneficial ownership and source-of-funds review. Onboarding is handled by the issuance desk, not a self-serve form.",
  },
  {
    step: "02",
    title: "Fund the issuance account",
    body: "Send USD by wire to a named account held for the reserve basket. Every mint is funded before a token is created — never after.",
  },
  {
    step: "03",
    title: "Receive USDN",
    body: "Tokens are issued to your nominated address on the network you select, at 1:1 with the dollar received, with no mint fee.",
  },
  {
    step: "04",
    title: "Redeem at par",
    body: "Return USDN to the issuer and receive USD to a named bank account, T+0 on receipt, for a 0.10% fee with a $1,000 minimum.",
  },
];

function UsdnPage() {
  return (
    <div className="min-h-screen bg-[#4c2b36] text-[#f5f0e8] selection:bg-[#c6f91f] selection:text-[#4c2b36]">
      <PageHero
        eyebrow="The token"
        title="USDN, specified."
        intro="A dollar-denominated token issued at 1:1 against a fully reserved basket, redeemable with the issuer and attested monthly. Everything a venue needs to diligence it, on one page."
        meta={["Ticker USDN", "6 decimals", "Native on 7 networks"]}
      />

      {/* Specification Section */}
      <section className="relative border-b border-[#8d6346]/40 bg-[#4c2b36]">
        {/* Subtle institutional grid sheen */}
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
                  Specification
                </p>
              </div>
              <h2 className="mt-7 font-display text-3xl leading-[1.15] tracking-tight text-[#fffaf2] sm:text-4xl lg:text-[42px]">
                The numbers,{" "}
                <span className="text-[#c6f91f] underline decoration-[#ff6e00] decoration-2 underline-offset-8">
                  before
                </span>{" "}
                the narrative.
              </h2>
              <p className="mt-6 text-[17px] leading-[1.7] text-[#e6d5c3]">
                Terms below are fixed by the reserve and redemption policy. Any change is published
                here with the date it takes effect.
              </p>

              <div className="mt-8 border-l-2 border-[#ff6e00] bg-[#3a2029]/60 py-4 pl-5 pr-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#ddf45b]">
                  Key Rule
                </p>
                <p className="mt-1.5 text-[14px] leading-relaxed text-[#e6d5c3]">
                  Every USDN unit is minted strictly 1:1 upon cleared wire receipt. No algorithmic
                  buffers or unbacked floats.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="overflow-hidden border border-[#8d6346]/60 bg-[#3a2029]">
                <div className="flex items-center justify-between border-b border-[#8d6346]/40 px-6 py-3">
                  <span className="font-mono text-[9px] uppercase tracking-[0.26em] text-[#ddf45b]">
                    Token Parameters
                  </span>
                  <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#e6d5c3]">
                    USDN / 1:1 USD
                  </span>
                </div>
                <dl className="grid gap-px bg-[#8d6346]/40 sm:grid-cols-2">
                  {specs.map((s) => (
                    <div
                      key={s.k}
                      className="bg-[#3a2029] px-6 py-5 transition-colors hover:bg-[#42252f]"
                    >
                      <dt className="font-mono text-[9px] uppercase tracking-[0.24em] text-[#e6d5c3]">
                        {s.k}
                      </dt>
                      <dd className="mt-2 font-mono text-[15px] font-medium tracking-tight text-[#ff6e00] hover:text-[#c6f91f] transition-colors">
                        {s.v}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Issuance & Redemption Flow */}
      <section className="border-b border-[#8d6346]/40 bg-[#3a2029]">
        <div className="mx-auto max-w-[1400px] px-6 py-20 lg:px-10 lg:py-28">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[10px] font-medium uppercase tracking-[0.28em] text-[#c6f91f]">
                Issuance & redemption
              </p>
              <h2 className="mt-5 max-w-2xl font-display text-3xl leading-[1.15] tracking-tight text-[#fffaf2] sm:text-4xl lg:text-[42px]">
                How a dollar{" "}
                <span className="text-[#c6f91f] underline decoration-[#ff6e00] decoration-2 underline-offset-8">
                  becomes
                </span>{" "}
                a token.
              </h2>
            </div>
            <p className="max-w-xs font-mono text-[10px] uppercase leading-relaxed tracking-[0.18em] text-[#c49f83]">
              Direct issuer settlement · T+0 redemption on receipt
            </p>
          </div>

          <ol className="mt-14 grid gap-px border border-[#8d6346]/60 bg-[#8d6346]/50 md:grid-cols-2 lg:grid-cols-4">
            {FLOW.map((item) => (
              <li
                key={item.step}
                className="group relative bg-[#4c2b36] p-7 transition-colors duration-200 hover:bg-[#53303b]"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] font-semibold tracking-[0.22em] text-[#c6f91f]">
                    {item.step}
                  </span>
                  <span className="h-1 w-6 bg-[#8d6346]/50 transition-all duration-200 group-hover:w-10 group-hover:bg-[#ff6e00]" />
                </div>
                <h3 className="mt-6 font-display text-[18px] leading-snug tracking-tight text-[#ff6e00] hover:text-[#c6f91f] transition-colors">
                  {item.title}
                </h3>
                <p className="mt-3 text-[14px] leading-relaxed text-[#e6d5c3]">{item.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Networks Table */}
      <section className="relative border-b border-[#8d6346]/40 bg-[#4c2b36]">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#8d634614_1px,transparent_1px),linear-gradient(to_bottom,#8d634614_1px,transparent_1px)] bg-[size:48px_48px]"
        />

        <div className="relative mx-auto max-w-[1400px] px-6 py-20 lg:px-10 lg:py-28">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="font-mono text-[10px] font-medium uppercase tracking-[0.28em] text-[#c6f91f]">
                Supported Chains
              </p>
              <h2 className="mt-5 max-w-2xl font-display text-3xl leading-[1.15] tracking-tight text-[#fffaf2] sm:text-4xl">
                Networks and deployment order.
              </h2>
            </div>
            <p className="max-w-sm text-[15px] leading-relaxed text-[#e6d5c3]">
              Four networks at launch, three to follow. Each is a native issuance — no bridges, no
              wrapped representations.
            </p>
          </div>

          <div className="mt-12 overflow-x-auto border border-[#8d6346]/60 bg-[#3a2029]">
            <table className="w-full min-w-[560px] border-collapse text-left">
              <thead>
                <tr className="border-b border-[#8d6346]/50 bg-[#2e1820]">
                  {["Network", "Standard", "Timing"].map((h) => (
                    <th
                      key={h}
                      className="px-6 py-4 font-mono text-[10px] font-semibold uppercase tracking-[0.24em] text-[#ddf45b]"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#8d6346]/30">
                {chains.map((c) => (
                  <tr
                    key={c.name}
                    className="transition-colors hover:bg-[#4c2b36]/60"
                  >
                    <td className="px-6 py-4 font-display text-[15px] font-medium tracking-tight text-[#fffaf2]">
                      {c.name}
                    </td>
                    <td className="px-6 py-4 font-mono text-[12px] text-[#e6d5c3]">
                      {c.token}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={
                          c.when === "Launch"
                            ? "inline-flex items-center gap-1.5 border border-[#c6f91f]/50 bg-[#c6f91f]/10 px-2.5 py-1 font-mono text-[9px] font-semibold uppercase tracking-[0.18em] text-[#c6f91f]"
                            : "inline-flex items-center border border-[#8d6346]/60 bg-[#4c2b36]/50 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.18em] text-[#c49f83]"
                        }
                      >
                        {c.when === "Launch" && (
                          <span className="h-1.5 w-1.5 rounded-full bg-[#c6f91f]" />
                        )}
                        {c.when}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Use Cases & CTA */}
      <section className="bg-[#3a2029]">
        <div className="mx-auto max-w-[1400px] px-6 py-20 lg:px-10 lg:py-28">
          <p className="font-mono text-[10px] font-medium uppercase tracking-[0.28em] text-[#c6f91f]">
            Where it is used
          </p>
          <h2 className="mt-5 max-w-2xl font-display text-3xl leading-[1.15] tracking-tight text-[#fffaf2] sm:text-4xl">
            Four jobs a dollar stablecoin has to do.
          </h2>

          <div className="mt-14 grid gap-px border border-[#8d6346]/60 bg-[#8d6346]/50 md:grid-cols-2">
            {useCases.map((u, i) => (
              <div
                key={u.title}
                className="group bg-[#4c2b36] p-7 transition-colors duration-200 hover:bg-[#53303b] lg:p-9"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] tracking-[0.22em] text-[#c6f91f]">
                    0{i + 1}
                  </span>
                  <span className="h-1 w-6 bg-[#8d6346]/50 transition-all duration-200 group-hover:w-10 group-hover:bg-[#c6f91f]" />
                </div>
                <h3 className="mt-5 font-display text-xl tracking-tight text-[#ff6e00] hover:text-[#c6f91f] transition-colors">
                  {u.title}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-[#e6d5c3]">{u.body}</p>
              </div>
            ))}
          </div>

          {/* High-contrast CTA Bar */}
          <div className="mt-14 flex flex-col items-start justify-between gap-6 border border-[#c6f91f]/40 bg-[#4c2b36] p-8 sm:flex-row sm:items-center lg:p-10">
            <div>
              <p className="font-mono text-[9px] uppercase tracking-[0.24em] text-[#ddf45b]">
                Design Partners
              </p>
              <p className="mt-2 max-w-lg font-display text-2xl leading-snug tracking-tight text-[#fffaf2]">
                Design partners can integrate against the production contracts before launch.
              </p>
            </div>
            <Link
              to="/contact"
              className="bevel shrink-0 bg-[#ff6e00] px-7 py-4 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#fffaf2] transition-all hover:bg-[#c6f91f] hover:text-[#4c2b36]"
            >
              Request access →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}