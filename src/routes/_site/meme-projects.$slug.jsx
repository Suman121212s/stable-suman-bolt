import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export const Route = createFileRoute("/_site/meme-projects/$slug")({
  head: () => ({ meta: [{ title: "Meme project — USDN community launchpad" }] }),
  component: MemeProjectDetail,
});

function Meta({ label, value }) {
  if (!value) return null;
  return (
    <div>
      <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.24em] text-[#ddf45b]">
        {label}
      </p>
      <p className="mt-2 text-[15px] leading-relaxed text-[#e6d5c3]">{value}</p>
    </div>
  );
}

function MemeProjectDetail() {
  const { slug } = Route.useParams();
  const [project, setProject] = useState(null);
  const [state, setState] = useState("loading");

  useEffect(() => {
    let active = true;
    supabase
      .from("meme_projects")
      .select("*")
      .eq("slug", slug)
      .eq("status", "approved")
      .maybeSingle()
      .then(({ data, error }) => {
        if (!active) return;
        if (error) setState("error");
        else if (!data) setState("missing");
        else {
          setProject(data);
          setState("done");
        }
      });
    return () => {
      active = false;
    };
  }, [slug]);

  if (state === "loading") {
    return (
      <div className="min-h-screen bg-[#4c2b36] px-6 py-28 text-center font-mono text-[11px] uppercase tracking-[0.22em] text-[#c49f83]">
        Loading project…
      </div>
    );
  }

  if (state === "error") {
    return (
      <div className="min-h-screen bg-[#4c2b36] px-6 py-28 text-center text-[#e6d5c3]">
        <p>We could not load this project. Please try again later.</p>
        <Link to="/ecosystem" className="mt-6 inline-block font-mono text-[11px] uppercase tracking-[0.2em] text-[#c6f91f]">
          ← Back to ecosystem
        </Link>
      </div>
    );
  }

  if (state === "missing" || !project) {
    return (
      <div className="min-h-screen bg-[#4c2b36] px-6 py-28 text-center text-[#e6d5c3]">
        <h1 className="font-display text-3xl text-[#fffaf2]">Project not found</h1>
        <p className="mt-3">This meme project is not listed yet — it may still be in review.</p>
        <Link
          to="/ecosystem"
          className="mt-8 inline-block bg-[#ff6e00] px-7 py-4 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#fffaf2] transition-colors hover:bg-[#c6f91f] hover:text-[#4c2b36]"
        >
          Back to ecosystem →
        </Link>
      </div>
    );
  }

  const links = [
    { label: "Website", url: project.website },
    { label: "Twitter / X", url: project.twitter },
    { label: "Telegram", url: project.telegram },
  ].filter((l) => l.url);

  return (
    <div className="min-h-screen bg-[#4c2b36] text-[#f5f0e8] selection:bg-[#c6f91f] selection:text-[#4c2b36]">
      {/* Hero */}
      <section className="relative border-b border-[#8d6346]/40 bg-[#3a2029]">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#8d634614_1px,transparent_1px),linear-gradient(to_bottom,#8d634614_1px,transparent_1px)] bg-[size:48px_48px]"
        />
        <div className="relative mx-auto max-w-[1400px] px-6 py-16 lg:px-10 lg:py-24">
          <Link
            to="/ecosystem"
            className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#c49f83] transition-colors hover:text-[#c6f91f]"
          >
            ← Meme launchpad
          </Link>

          <div className="mt-8 grid items-center gap-10 lg:grid-cols-[1.1fr_1fr]">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <span className="border border-[#c6f91f]/50 bg-[#2e1820] px-3 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#c6f91f]">
                  ${project.ticker}
                </span>
                {project.blockchain && (
                  <span className="border border-[#8d6346]/60 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#ddf45b]">
                    {project.blockchain}
                  </span>
                )}
              </div>
              <h1 className="mt-6 font-display text-4xl leading-[1.1] tracking-tight text-[#fffaf2] sm:text-5xl lg:text-6xl">
                {project.name}
              </h1>
              <p className="mt-5 max-w-xl text-[16px] leading-relaxed text-[#e6d5c3]">
                {project.description}
              </p>
              {project.funding_goal_usdn && (
                <p className="mt-6 inline-flex items-center gap-2 border border-[#c6f91f]/40 bg-[#4c2b36] px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#c6f91f]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#c6f91f]" />
                  USDN liquidity backing up to {Number(project.funding_goal_usdn).toLocaleString()} USDN
                </p>
              )}
              {links.length > 0 && (
                <div className="mt-8 flex flex-wrap gap-3">
                  {links.map((l) => (
                    <a
                      key={l.label}
                      href={l.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="border border-[#8d6346]/60 px-5 py-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#e6d5c3] transition-colors hover:border-[#ddf45b] hover:text-[#ddf45b]"
                    >
                      {l.label} ↗
                    </a>
                  ))}
                </div>
              )}
            </div>
            <div className="overflow-hidden border border-[#8d6346]/60">
              {project.image_url ? (
                <img
                  src={project.image_url}
                  alt={`${project.name} artwork`}
                  className="aspect-[16/10] w-full object-cover"
                />
              ) : (
                <div className="grid aspect-[16/10] place-items-center bg-[#2e1820] font-display text-6xl text-[#c6f91f]">
                  {project.ticker?.slice(0, 2)}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Detail sections */}
      <section className="border-b border-[#8d6346]/40 bg-[#4c2b36]">
        <div className="mx-auto max-w-[1400px] space-y-px px-6 py-16 lg:px-10 lg:py-20">
          <div className="grid gap-px border border-[#8d6346]/60 bg-[#8d6346]/50 lg:grid-cols-2">
            {[
              { title: "About the project", body: project.about },
              { title: "Tokenomics", body: project.tokenomics },
              { title: "Roadmap", body: project.roadmap },
              { title: "The future", body: project.future },
            ]
              .filter((s) => s.body)
              .map((section) => (
                <article key={section.title} className="bg-[#3a2029] p-8 lg:p-10">
                  <h2 className="font-display text-2xl tracking-tight text-[#ff6e00]">
                    {section.title}
                  </h2>
                  <p className="mt-4 whitespace-pre-line text-[15px] leading-relaxed text-[#e6d5c3]">
                    {section.body}
                  </p>
                </article>
              ))}
          </div>

          <div className="grid gap-px border border-[#8d6346]/60 bg-[#8d6346]/50 mt-0 lg:grid-cols-2">
            <article className="bg-[#3a2029] p-8 lg:p-10">
              <h2 className="font-display text-2xl tracking-tight text-[#ff6e00]">Supply</h2>
              <p className="mt-4 font-mono text-lg text-[#c6f91f]">{project.supply || "—"}</p>
              {(project.team_name || project.team_info) && (
                <>
                  <h2 className="mt-10 font-display text-2xl tracking-tight text-[#ff6e00]">
                    Team
                  </h2>
                  {project.team_name && (
                    <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.18em] text-[#ddf45b]">
                      {project.team_name}
                    </p>
                  )}
                  <p className="mt-3 text-[15px] leading-relaxed text-[#e6d5c3]">
                    {project.team_info}
                  </p>
                </>
              )}
            </article>
            <article className="bg-[#3a2029] p-8 lg:p-10">
              <h2 className="font-display text-2xl tracking-tight text-[#ff6e00]">
                Liquidity backed by USDN
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-[#e6d5c3]">
                This project's liquidity pool is supported by USDN — a reserve-backed dollar token
                with published attestations. That means the pool settles at a real dollar, the
                community's trades don't depend on bridge risk, and reward payouts hold their
                value. It is the same infrastructure the whole USDN ecosystem uses.
              </p>
              <Link
                to="/usdn"
                className="mt-6 inline-block font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#c6f91f] transition-colors hover:text-[#ff6e00]"
              >
                How USDN works →
              </Link>
            </article>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#3a2029]">
        <div className="mx-auto flex max-w-[1400px] flex-col items-start justify-between gap-6 px-6 py-16 sm:flex-row sm:items-center lg:px-10">
          <div>
            <p className="font-mono text-[9px] uppercase tracking-[0.24em] text-[#ddf45b]">
              Your project next?
            </p>
            <p className="mt-2 font-display text-2xl tracking-tight text-[#fffaf2]">
              Submit your meme coin for review.
            </p>
          </div>
          <Link
            to="/submit-project"
            className="bevel shrink-0 bg-[#ff6e00] px-7 py-4 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#fffaf2] transition-all hover:bg-[#c6f91f] hover:text-[#4c2b36]"
          >
            Submit a project →
          </Link>
        </div>
      </section>
    </div>
  );
}
