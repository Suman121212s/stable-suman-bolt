import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { statusFacts } from "@/lib/siteData";

const HERO_IMAGE =
  "https://images.pexels.com/photos/32655956/pexels-photo-32655956.jpeg?auto=compress&cs=tinysrgb&h=650&w=940";

export default function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-[#8d6346]/40 bg-[#4c2b36] text-[#f5f0e8] selection:bg-[#c6f91f] selection:text-[#4c2b36]">
      {/* Subtle architectural grid sheen */}
      <div
        aria-hidden
        className="ledger-grid pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#8d634618_1px,transparent_1px),linear-gradient(to_bottom,#8d634618_1px,transparent_1px)] bg-[size:48px_48px]"
      />
      {/* Dual ambient palette glows */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-32 -top-48 h-[520px] w-[520px] rounded-full bg-[#ff6e00]/12 blur-[130px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-32 left-10 h-[360px] w-[360px] rounded-full bg-[#c6f91f]/8 blur-[120px]"
      />

      <div className="relative mx-auto max-w-[1400px] px-6 pb-16 pt-16 lg:px-10 lg:pb-24 lg:pt-24">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Column */}
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2.5 border border-[#8d6346]/60 bg-[#3a2029] px-3.5 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.24em] text-[#ddf45b]">
              <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-[#c6f91f]" />
              Pre-launch · Targeting Q2 2027
            </span>

            <h1 className="mt-8 font-display text-[19vw] font-bold leading-[0.82] tracking-tighter text-[#fffaf2] sm:text-[15vw] lg:text-[10.5rem]">
              USDN<span className="text-[#c6f91f]">—</span>
            </h1>

            <p className="mt-6 max-w-xl font-display text-2xl leading-snug tracking-tight text-[#fffaf2] sm:text-[28px]">
              The dollar your{" "}
              <span className="text-[#c6f91f] underline decoration-[#ff6e00] decoration-2 underline-offset-8">
                order book
              </span>{" "}
              can rely on.
            </p>
            <p className="mt-5 max-w-xl text-[17px] border-l-2 border-[#ff6e00] pl-4 leading-[1.7] text-[#e6d5c3]">
              A fully reserved dollar stablecoin built for venues and market makers: one-to-one cash
              and Treasury backing, native issuance on seven chains, monthly attestation and direct
              redemption with the issuer.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/contact"
                className="bevel group inline-flex items-center justify-center gap-2 bg-[#ff6e00] px-7 py-4 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#fffaf2] transition-all hover:bg-[#c6f91f] hover:text-[#4c2b36] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c6f91f] focus-visible:ring-offset-4 focus-visible:ring-offset-[#4c2b36]"
              >
                Request listing access
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
              <Link
                to="/transparency"
                className="bevel inline-flex items-center justify-center border border-[#8d6346]/60 bg-[#3a2029] px-7 py-4 font-mono text-[11px] uppercase tracking-[0.2em] text-[#ff6e00] transition-colors hover:border-[#c6f91f]/60 hover:text-[#c6f91f] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c6f91f] focus-visible:ring-offset-4 focus-visible:ring-offset-[#4c2b36]"
              >
                Read the reserve policy
              </Link>
            </div>

            <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.22em] text-[#fffaf2]">
              Design partners onboarding now · No mint fee · Settlement T+0
            </p>
          </div>

          {/* Right Column: Vault Visual */}
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden border border-[#8d6346]/60 bg-[#3a2029]">
              <img
                src={HERO_IMAGE}
                alt="Macro rendering of the USDN reserve vault mechanism"
                className="h-[300px] w-full object-cover sm:h-[380px] lg:h-[440px]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2e1820]/95 via-[#4c2b36]/20 to-transparent" />
              <div className="scan-line absolute inset-x-0 top-1/3 h-px bg-[#c6f91f]/50 opacity-70" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 border-t border-[#8d6346]/40 bg-[#2e1820]/80 p-5 backdrop-blur-sm">
                <div>
                  <p className="font-mono text-[9px] uppercase tracking-[0.28em] text-[#c49f83]">
                    Reference rate
                  </p>
                  <p className="mt-1 font-mono text-2xl font-medium tracking-tight text-[#fffaf2]">
                    1 USDN = $1.00
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 border border-[#c6f91f]/50 bg-[#c6f91f]/10 px-2.5 py-1 font-mono text-[9px] font-semibold uppercase tracking-[0.2em] text-[#c6f91f]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#c6f91f]" />
                  Target peg
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Status Facts Strip */}
        <dl className="mt-14 grid grid-cols-2 gap-px border border-[#ff6e00]/60 bg-[#8d6346]/40 lg:mt-16 lg:grid-cols-4">
          {statusFacts.map((fact) => (
            <div
              key={fact.label}
              className="bg-[#3a2029] px-5 py-5 transition-colors hover:bg-[#42252f]"
            >
              <dt className="font-mono text-[9px] uppercase tracking-[0.26em] text-[#fffaf2]">
                {fact.label}
              </dt>
              <dd className="mt-2 font-display text-[17px] font-medium tracking-tight text-[#ff6e00] hover:text-[#c6f91f] transition-colors lg:text-[19px]">
                {fact.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}