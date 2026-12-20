import { Link } from "@tanstack/react-router";

const STACK_IMAGE =
  "https://images.pexels.com/photos/4800693/pexels-photo-4800693.jpeg?auto=compress&cs=tinysrgb&h=650&w=940";

const FACTS = [
  ["Mint fee", "0.00%"],
  ["Redemption fee", "0.10%"],
  ["Settlement", "T+0"],
];

export default function Intro() {
  return (
    <section className="border-b border-[#8d6346]/40 bg-[#3a2029] text-[#f5f0e8]">
      <div className="mx-auto max-w-[1400px] px-6 py-20 lg:px-10 lg:py-28">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2.5 border border-[#8d6346]/50 bg-[#4c2b36] px-3 py-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#c6f91f]" />
              <p className="font-mono text-[10px] font-medium uppercase tracking-[0.26em] text-[#c6f91f]">
                What USDN is
              </p>
            </div>

            <h2 className="mt-7 font-display text-3xl leading-[1.15] tracking-tight text-[#fffaf2] sm:text-4xl lg:text-[44px]">
              A dollar on-chain, with a{" "}
              <span className="text-[#c6f91f] underline decoration-[#ff6e00] decoration-2 underline-offset-8">
                balance sheet
              </span>{" "}
              you can read.
            </h2>

            <div className="mt-8 space-y-5 text-[17px] leading-[1.7] text-[#e6d5c3]">
              <p>
                USDN is issued by NIS Tech against a reserve basket of cash, overnight reverse repo
                and short-dated U.S. Treasury bills. One token, one dollar, held in segregated
                accounts with qualified custodians.
              </p>
              <p>
                For a venue, that means a settlement asset that does not need a credit opinion of
                its issuer: the reserve policy is published, the basket is attested monthly, and
                redemption is a contractual right rather than a market.
              </p>
            </div>

            <dl className="mt-9 grid grid-cols-3 gap-px border border-[#ff6e00]/60 bg-[#8d6346]/40">
              {FACTS.map(([label, value]) => (
                <div
                  key={label}
                  className="bg-[#4c2b36] px-4 py-5 transition-colors hover:bg-[#53303b]"
                >
                  <dt className="font-mono text-[9px] uppercase tracking-[0.22em] text-[#fffaf2]">
                    {label}
                  </dt>
                  <dd className="mt-1.5 font-mono text-lg font-medium tracking-tight text-[#c6f91f]">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>

            <Link
              to="/usdn"
              className="mt-9 inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#ff6e00] transition-colors hover:text-[#c6f91f]"
            >
              Full token specification →
            </Link>
          </div>

          <div className="lg:col-span-6">
            <div className="relative overflow-hidden border border-[#8d6346]/60 bg-[#4c2b36]">
              <img
                src={STACK_IMAGE}
                alt="Layered glass blocks representing the USDN reserve ledger"
                className="h-[320px] w-full object-cover sm:h-[420px]"
              />
              <div className="absolute inset-x-0 bottom-0 border-t border-[#8d6346]/50 bg-[#2e1820]/85 px-5 py-4 backdrop-blur">
                <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.26em] text-[#ddf45b]">
                  Reserve model
                </p>
                <p className="mt-1.5 text-sm text-[#fffaf2]">
                  100% cash &amp; short-dated Treasuries · no lending, no rehypothecation
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}