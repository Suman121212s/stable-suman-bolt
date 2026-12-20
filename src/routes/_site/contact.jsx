import { createFileRoute } from "@tanstack/react-router";
import PageHero from "@/components/site/PageHero";
import ContactForm from "@/components/site/ContactForm";

export const Route = createFileRoute("/_site/contact")({
  head: () => ({
    meta: [
      { title: "Contact the NIS Tech issuance desk — USDN" },
      {
        name: "description",
        content:
          "Request USDN design-partner access, listing terms, diligence materials or market-maker arrangements. Every enquiry is answered by a named contact at NIS Tech.",
      },
    ],
  }),
  component: ContactPage,
});

const ROUTES = [
  {
    title: "Exchanges & venues",
    body: "Listing terms, contract addresses, settlement and launch liquidity arrangements.",
  },
  {
    title: "Market makers",
    body: "Quoting arrangements, mint and redemption limits, and direct access to the issuance desk.",
  },
  {
    title: "Institutions & treasury",
    body: "Reserve policy walkthroughs, custody structure and diligence packs for risk committees.",
  },
];

function ContactPage() {
  return (
    <div className="min-h-screen bg-[#4c2b36] text-[#f5f0e8] selection:bg-[#c6f91f] selection:text-[#4c2b36]">
      <PageHero
        eyebrow="Contact"
        title="Talk to the issuance desk."
        intro="Design-partner access, listing terms, diligence materials or a straight question about the reserves — all of it starts here and reaches a named person at NIS Tech."
        meta={["Response within 2 business days", "Pre-launch"]}
      />

      <section className="relative border-b border-[#8d6346]/40 bg-[#4c2b36]">
        {/* Subtle institutional grid sheen */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#8d634614_1px,transparent_1px),linear-gradient(to_bottom,#8d634614_1px,transparent_1px)] bg-[size:48px_48px]"
        />

        <div className="relative mx-auto max-w-[1400px] px-6 py-20 lg:px-10 lg:py-28">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Left Column: Contact Form */}
            <div className="lg:col-span-7">
              <div className="mb-8 flex items-center justify-between border-b border-[#8d6346]/40 pb-4">
                <div className="inline-flex items-center gap-2.5 border border-[#8d6346]/50 bg-[#3a2029] px-3 py-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#c6f91f]" />
                  <p className="font-mono text-[10px] font-medium uppercase tracking-[0.26em] text-[#c6f91f]">
                    Direct enquiry
                  </p>
                </div>
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#c49f83]">
                  Encrypted routing
                </span>
              </div>

              <div className="border border-[#8d6346]/60 bg-[#3a2029] p-6 sm:p-8 lg:p-10">
                <ContactForm />
              </div>
            </div>

            {/* Right Column: Routing & Office Details */}
            <aside className="flex flex-col gap-6 lg:col-span-5">
              {/* Routing Lanes */}
              <div className="divide-y divide-[#8d6346]/40 overflow-hidden border border-[#8d6346]/60 bg-[#3a2029]">
                {ROUTES.map((route, i) => (
                  <div
                    key={route.title}
                    className="group p-6 transition-colors duration-200 hover:bg-[#42252f]"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] font-semibold tracking-[0.22em] text-[#c6f91f]">
                        0{i + 1}
                      </span>
                      <span className="h-1 w-6 bg-[#8d6346]/50 transition-all duration-200 group-hover:w-10 group-hover:bg-[#ff6e00]" />
                    </div>
                    <h2 className="mt-4 font-display text-[18px] tracking-tight text-[#fffaf2] transition-colors group-hover:text-[#c6f91f]">
                      {route.title}
                    </h2>
                    <p className="mt-2 text-[14px] leading-relaxed text-[#e6d5c3]">
                      {route.body}
                    </p>
                  </div>
                ))}
              </div>

              {/* Before You Write */}
              <div className="border border-[#c6f91f]/40 bg-[#3a2029] p-6">
                <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.26em] text-[#ddf45b]">
                  Before you write
                </p>
                <ul className="mt-4 space-y-3 text-[14px] leading-relaxed text-[#e6d5c3]">
                  <li className="flex items-start gap-3">
                    <span className="mt-2 h-1 w-1 shrink-0 bg-[#ff6e00]" />
                    <span>The reserve policy is published in full on the Transparency page.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-2 h-1 w-1 shrink-0 bg-[#ff6e00]" />
                    <span>Token terms and networks are on the USDN page.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-2 h-1 w-1 shrink-0 bg-[#ff6e00]" />
                    <span>USDN is not yet available for retail purchase.</span>
                  </li>
                </ul>
              </div>

              {/* Registered Office */}
              <div className="border border-[#8d6346]/60 bg-[#2e1820] p-6">
                <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.26em] text-[#ff6e00]">
                  Registered office
                </p>
                <p className="mt-3 text-[14px] leading-relaxed text-[#e6d5c3]">
                  NIS Tech Ltd.
                  <br />
                  Trinity Chambers, PO Box 4301
                  <br />
                  Road Town, Tortola VG1110
                  <br />
                  British Virgin Islands
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}