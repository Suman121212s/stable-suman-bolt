import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { supabase } from "@/lib/supabase";

// Community meme-coin launchpad: approved projects are read live from the database.

function slugify(text) {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export { slugify };

export default function MemeProjects() {
  const [projects, setProjects] = useState([]);
  const [state, setState] = useState("loading");

  useEffect(() => {
    let active = true;
    supabase
      .from("meme_projects")
      .select("id, slug, name, ticker, description, image_url, blockchain, funding_goal_usdn")
      .eq("status", "approved")
      .order("created_at", { ascending: false })
      .then(({ data, error }) => {
        if (!active) return;
        if (error) {
          setState("error");
          return;
        }
        setProjects(data ?? []);
        setState("done");
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <section className="border-b border-[#8d6346]/40 bg-[#3a2029]">
      <div className="mx-auto max-w-[1400px] px-6 py-20 lg:px-10 lg:py-28">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <div className="inline-flex items-center gap-2.5 border border-[#8d6346]/50 bg-[#4c2b36] px-3 py-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#c6f91f]" />
              <p className="font-mono text-[10px] font-medium uppercase tracking-[0.26em] text-[#c6f91f]">
                Meme launchpad
              </p>
            </div>
            <h2 className="mt-7 max-w-2xl font-display text-3xl leading-[1.15] tracking-tight text-[#fffaf2] sm:text-4xl lg:text-[42px]">
              We are launching{" "}
              <span className="text-[#c6f91f] underline decoration-[#ff6e00] decoration-2 underline-offset-8">
                meme coins
              </span>{" "}
              with our community.
            </h2>
          </div>
          <p className="max-w-sm text-[15px] leading-relaxed text-[#e6d5c3]">
            The meme community is the fastest-growing community in crypto — and the loudest
            marketing channel USDN could ask for. Every launch below settles its liquidity in
            USDN, so the community grows every time a meme flies.
          </p>
        </div>

        {state === "loading" && (
          <p className="mt-12 font-mono text-[11px] uppercase tracking-[0.22em] text-[#c49f83]">
            Loading projects…
          </p>
        )}

        {state === "error" && (
          <p className="mt-12 border border-[#ff6e00]/60 bg-[#ff6e00]/10 px-4 py-3 text-[13px] text-[#fffaf2]">
            Projects could not be loaded right now. Please refresh and try again.
          </p>
        )}

        {state === "done" && projects.length === 0 && (
          <p className="mt-12 border border-[#8d6346]/60 bg-[#4c2b36] px-4 py-6 text-[14px] text-[#e6d5c3]">
            No meme projects are live yet. The first launches are in review — submit yours below.
          </p>
        )}

        {state === "done" && projects.length > 0 && (
          <div className="mt-12 grid gap-px border border-[#8d6346]/60 bg-[#8d6346]/50 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <Link
                key={project.id}
                to="/meme-projects/$slug"
                params={{ slug: project.slug }}
                className="group flex flex-col bg-[#4c2b36] transition-colors duration-200 hover:bg-[#53303b]"
              >
                <div className="relative aspect-[16/10] overflow-hidden border-b border-[#8d6346]/40">
                  {project.image_url ? (
                    <img
                      src={project.image_url}
                      alt={`${project.name} artwork`}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="grid h-full place-items-center bg-[#2e1820] font-display text-4xl text-[#c6f91f]">
                      {project.ticker?.slice(0, 2)}
                    </div>
                  )}
                  <span className="absolute bottom-3 left-3 border border-[#c6f91f]/50 bg-[#2e1820]/90 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#c6f91f]">
                    ${project.ticker}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-xl tracking-tight text-[#fffaf2] group-hover:text-[#c6f91f] transition-colors">
                    {project.name}
                  </h3>
                  <p className="mt-2.5 flex-1 text-[14px] leading-relaxed text-[#c49f83]">
                    {project.description?.slice(0, 120)}
                    {(project.description?.length ?? 0) > 120 ? "…" : ""}
                  </p>
                  <div className="mt-5 flex items-center justify-between border-t border-[#8d6346]/30 pt-4">
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#ddf45b]">
                      {project.funding_goal_usdn
                        ? `Backed up to ${Number(project.funding_goal_usdn).toLocaleString()} USDN`
                        : "Community project"}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#ff6e00] group-hover:text-[#c6f91f] transition-colors">
                      View →
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}

        <div className="mt-12 flex flex-col items-start justify-between gap-6 border border-[#c6f91f]/40 bg-[#4c2b36] p-8 sm:flex-row sm:items-center lg:p-10">
          <div>
            <p className="font-mono text-[9px] uppercase tracking-[0.24em] text-[#ddf45b]">
              Submit your meme coin
            </p>
            <p className="mt-2 font-display text-2xl tracking-tight text-[#fffaf2]">
              Building a meme project? The pack wants you.
            </p>
            <p className="mt-2 max-w-lg text-[15px] leading-relaxed text-[#e6d5c3]">
              Approved projects can receive USDN liquidity backing of 20,000 to 100,000 USDN.
            </p>
          </div>
          <Link
            to="/submit-project"
            className="bevel shrink-0 bg-[#ff6e00] px-7 py-4 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#fffaf2] transition-all hover:bg-[#c6f91f] hover:text-[#4c2b36]"
          >
            Submit a project →
          </Link>
        </div>
      </div>
    </section>
  );
}
