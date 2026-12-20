import { createFileRoute, Link } from "@tanstack/react-router";
import PageHero from "@/components/site/PageHero";
import { updates } from "@/lib/siteData";

export const Route = createFileRoute("/_site/news")({
  head: () => ({
    meta: [
      { title: "Newsroom & updates — USDN by NIS Tech" },
      {
        name: "description",
        content:
          "Announcements from NIS Tech: reserve policy, attestation appointments, network deployments and the USDN launch plan.",
      },
    ],
  }),
  component: NewsPage,
});

function NewsPage() {
  return (
    <div className="min-h-screen bg-[#4c2b36] text-[#f5f0e8] selection:bg-[#c6f91f] selection:text-[#4c2b36]">
      <PageHero
        eyebrow="Newsroom"
        title="What changed, and when."
        intro="Policy decisions, operational appointments and launch milestones, published as they happen rather than collected into a quarterly update."
        meta={["Updated 12 Dec 2026", "Pre-launch"]}
      />

      <section className="relative border-b border-[#8d6346]/40 bg-[#4c2b36]">
        {/* Subtle institutional grid sheen */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#8d634614_1px,transparent_1px),linear-gradient(to_bottom,#8d634614_1px,transparent_1px)] bg-[size:48px_48px]"
        />

        <div className="relative mx-auto max-w-[1400px] px-6 py-20 lg:px-10 lg:py-28">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="inline-flex items-center gap-2.5 border border-[#8d6346]/50 bg-[#3a2029] px-3 py-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-[#c6f91f]" />
                <p className="font-mono text-[10px] font-medium uppercase tracking-[0.26em] text-[#c6f91f]">
                  Dispatch log
                </p>
              </div>
              <h2 className="mt-5 font-display text-2xl leading-tight tracking-tight text-[#fffaf2] sm:text-3xl">
                Chronological{" "}
                <span className="text-[#c6f91f] underline decoration-[#ff6e00] decoration-2 underline-offset-8">
                  announcements
                </span>
                .
              </h2>
            </div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#c49f83]">
              {updates.length} published entries
            </p>
          </div>

          <div className="divide-y divide-[#8d6346]/40 overflow-hidden border border-[#8d6346]/60 bg-[#3a2029]">
            {updates.map((item, i) => (
              <article
                key={item.title}
                className="group relative p-7 transition-colors duration-200 hover:bg-[#42252f] lg:p-10"
              >
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                    <span className="font-mono text-[11px] font-semibold tracking-[0.22em] text-[#c6f91f]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#c49f83]">
                      {item.date}
                    </span>
                    <span className="inline-flex items-center border border-[#c6f91f]/40 bg-[#c6f91f]/10 px-2.5 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-[0.18em] text-[#ddf45b]">
                      {item.tag}
                    </span>
                  </div>
                  <span className="h-1 w-6 bg-[#8d6346]/50 transition-all duration-200 group-hover:w-10 group-hover:bg-[#ff6e00]" />
                </div>

                <h3 className="mt-5 max-w-3xl font-display text-xl leading-snug tracking-tight text-[#fffaf2] transition-colors group-hover:text-[#c6f91f] lg:text-2xl">
                  {item.title}
                </h3>
                <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-[#e6d5c3]">
                  {item.body}
                </p>
              </article>
            ))}
          </div>

          {/* Media Enquiries Callout */}
          <div className="mt-14 flex flex-col items-start justify-between gap-6 border border-[#c6f91f]/40 bg-[#3a2029] p-8 sm:flex-row sm:items-center lg:p-10">
            <div>
              <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.26em] text-[#ddf45b]">
                Media enquiries
              </p>
              <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-[#e6d5c3]">
                For interviews, statements or diligence materials, contact the NIS Tech
                communications desk through the contact page and note “media” in your message.
              </p>
            </div>
            <Link
              to="/contact"
              className="bevel shrink-0 bg-[#ff6e00] px-7 py-4 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#fffaf2] transition-all hover:bg-[#c6f91f] hover:text-[#4c2b36]"
            >
              Contact desk →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}