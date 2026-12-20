import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronDown } from "lucide-react";
import PageHero from "@/components/site/PageHero";
import { faqs } from "@/lib/siteData";

export const Route = createFileRoute("/_site/faq")({
  head: () => ({
    meta: [
      { title: "Frequently asked questions — USDN" },
      {
        name: "description",
        content:
          "Answers on USDN's launch timeline, reserve backing, redemption rights, supported networks and jurisdictional availability.",
      },
    ],
  }),
  component: FaqPage,
});

function FaqPage() {
  return (
    <div className="min-h-screen bg-[#4c2b36] text-[#f5f0e8] selection:bg-[#c6f91f] selection:text-[#4c2b36]">
      <PageHero
        eyebrow="FAQ"
        title="The questions a counterparty asks first."
        intro="If something is missing here, the issuance desk will answer it directly — and if the answer matters to more than one party, it gets added to this page."
      />

      <section className="relative border-b border-[#8d6346]/40 bg-[#4c2b36]">
        {/* Subtle institutional grid sheen */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#8d634614_1px,transparent_1px),linear-gradient(to_bottom,#8d634614_1px,transparent_1px)] bg-[size:48px_48px]"
        />

        <div className="relative mx-auto max-w-[1400px] px-6 py-20 lg:px-10 lg:py-28">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Accordion Column */}
            <div className="lg:col-span-8">
              <div className="mb-8 flex items-center justify-between border-b border-[#8d6346]/40 pb-4">
                <div className="inline-flex items-center gap-2.5 border border-[#8d6346]/50 bg-[#3a2029] px-3 py-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#c6f91f]" />
                  <p className="font-mono text-[10px] font-medium uppercase tracking-[0.26em] text-[#c6f91f]">
                    Diligence index
                  </p>
                </div>
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#c49f83]">
                  {faqs.length} items
                </span>
              </div>

              <div className="divide-y divide-[#8d6346]/40 overflow-hidden border border-[#8d6346]/60 bg-[#3a2029]">
                {faqs.map((item, i) => (
                  <details
                    key={item.q}
                    className="group transition-colors open:bg-[#42252f]"
                  >
                    <summary className="flex cursor-pointer list-none items-start justify-between gap-6 px-6 py-6 transition-colors hover:bg-[#42252f] [&::-webkit-details-marker]:hidden lg:px-8">
                      <div className="flex items-baseline gap-4">
                        <span className="font-mono text-[11px] font-semibold tracking-[0.22em] text-[#c6f91f]">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span className="font-display text-[17px] leading-snug tracking-tight text-[#fffaf2] transition-colors group-hover:text-[#c6f91f] lg:text-[19px]">
                          {item.q}
                        </span>
                      </div>
                      <ChevronDown className="mt-1 h-4 w-4 shrink-0 text-[#ff6e00] transition-transform duration-300 group-open:rotate-180 group-open:text-[#c6f91f]" />
                    </summary>
                    <div className="px-6 pb-7 pl-14 pr-10 lg:px-8 lg:pl-16">
                      <p className="max-w-2xl border-l-2 border-[#ff6e00]/70 pl-4 text-[15px] leading-relaxed text-[#e6d5c3]">
                        {item.a}
                      </p>
                    </div>
                  </details>
                ))}
              </div>
            </div>

            {/* Sidebar */}
            <aside className="flex flex-col gap-6 lg:col-span-4">
              <div className="border border-[#c6f91f]/40 bg-[#3a2029] p-7">
                <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.26em] text-[#ddf45b]">
                  Still unresolved
                </p>
                <p className="mt-4 font-display text-2xl leading-snug tracking-tight text-[#fffaf2]">
                  Ask the issuance desk.
                </p>
                <p className="mt-3 text-[14px] leading-relaxed text-[#e6d5c3]">
                  Reserve composition, redemption mechanics, listing terms or diligence packs — one
                  form, routed to the right person.
                </p>
                <Link
                  to="/contact"
                  className="bevel mt-7 inline-flex w-full items-center justify-center bg-[#ff6e00] px-5 py-3.5 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#fffaf2] transition-all hover:bg-[#c6f91f] hover:text-[#4c2b36]"
                >
                  Contact →
                </Link>
              </div>

              <div className="border border-[#8d6346]/60 bg-[#3a2029] p-7">
                <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.26em] text-[#ff6e00]">
                  Read next
                </p>
                <ul className="mt-5 divide-y divide-[#8d6346]/30 text-[15px]">
                  {[
                    { label: "Reserve policy", to: "/transparency" },
                    { label: "Token specification", to: "/usdn" },
                    { label: "Risk disclosures", to: "/legal" },
                  ].map((link) => (
                    <li key={link.to} className="py-3 first:pt-0 last:pb-0">
                      <Link
                        to={link.to}
                        className="group flex items-center justify-between text-[#e6d5c3] transition-colors hover:text-[#c6f91f]"
                      >
                        <span>{link.label}</span>
                        <span className="font-mono text-[11px] text-[#8d6346] transition-transform group-hover:translate-x-1 group-hover:text-[#c6f91f]">
                          →
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}