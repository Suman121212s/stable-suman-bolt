import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

export default function ClosingCta() {
  return (
    <section className="relative overflow-hidden bg-[#3a2029] text-[#f5f0e8]">
      <div
        aria-hidden
        className="ledger-grid pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#8d634618_1px,transparent_1px),linear-gradient(to_bottom,#8d634618_1px,transparent_1px)] bg-[size:48px_48px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 h-[360px] w-[720px] -translate-x-1/2 rounded-full bg-[#ff6e00]/10 blur-[120px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-0 left-1/2 h-[260px] w-[520px] -translate-x-1/2 rounded-full bg-[#c6f91f]/6 blur-[110px]"
      />

      <div className="relative mx-auto max-w-[1400px] px-6 py-24 text-center lg:px-10 lg:py-32">
        <div className="inline-flex items-center gap-2.5 border border-[#8d6346]/50 bg-[#4c2b36] px-3.5 py-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-[#c6f91f]" />
          <p className="font-mono text-[10px] font-medium uppercase tracking-[0.26em] text-[#ddf45b]">
            For exchanges, market makers and treasuries
          </p>
        </div>

        <h2 className="mx-auto mt-7 max-w-3xl font-display text-3xl leading-[1.08] tracking-tight text-[#fffaf2] text-balance sm:text-4xl lg:text-[52px]">
          Bring USDN to your venue{" "}
          <span className="text-[#c6f91f] underline decoration-[#ff6e00] decoration-2 underline-offset-8">
            before
          </span>{" "}
          the market does.
        </h2>

        <p className="mx-auto mt-6 max-w-xl text-[17px] leading-[1.7] text-[#e6d5c3]">
          Design partners get the production contracts, settlement terms and a direct line to the
          issuance desk ahead of public launch.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            to="/contact"
            className="bevel group inline-flex items-center gap-2 bg-[#ff6e00] px-8 py-4 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#fffaf2] transition-all hover:bg-[#c6f91f] hover:text-[#4c2b36]"
          >
            Apply for design-partner access
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
          <Link
            to="/faq"
            className="bevel inline-flex items-center border border-[#8d6346]/60 bg-[#4c2b36] px-8 py-4 font-mono text-[11px] uppercase tracking-[0.2em] text-[#ff6e00] transition-colors hover:border-[#c6f91f]/60 hover:text-[#c6f91f]"
          >
            Read the FAQ
          </Link>
        </div>
      </div>
    </section>
  );
}