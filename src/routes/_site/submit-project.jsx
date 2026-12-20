import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { Check, ChevronDown, Loader2 } from "lucide-react";
import { slugify } from "@/components/meme/MemeProjects";

export const Route = createFileRoute("/_site/submit-project")({
  head: () => ({ meta: [{ title: "Submit a meme project — USDN community launchpad" }] }),
  component: SubmitProjectPage,
});

const BLOCKCHAINS = [
  "Ethereum",
  "BNB Chain",
  "Solana",
  "Base",
  "Polygon",
  "Arbitrum",
  "Other",
];

const EMPTY = {
  name: "",
  ticker: "",
  description: "",
  about: "",
  image_url: "",
  website: "",
  twitter: "",
  telegram: "",
  blockchain: "Ethereum",
  supply: "",
  tokenomics: "",
  roadmap: "",
  future: "",
  team_name: "",
  team_info: "",
  funding_goal_usdn: "20000",
  email: "",
};

const FIELD =
  "w-full border border-[#8d6346]/60 bg-[#2e1820] px-4 py-3 text-[15px] text-[#fffaf2] placeholder:text-[#8d6346] transition-colors focus:border-[#c6f91f] focus:outline-none focus:ring-1 focus:ring-[#c6f91f]";
const LABEL =
  "font-mono text-[9px] font-semibold uppercase tracking-[0.24em] text-[#ddf45b]";

function Field({ id, label, required, children }) {
  return (
    <div>
      <label className={LABEL} htmlFor={id}>
        {label}
        {required ? " *" : ""}
      </label>
      <div className="mt-2">{children}</div>
    </div>
  );
}

function SubmitProjectPage() {
  const [form, setForm] = useState(EMPTY);
  const [state, setState] = useState("idle");
  const [error, setError] = useState("");

  const set = (key) => (event) => setForm((prev) => ({ ...prev, [key]: event.target.value }));

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    if (!form.name.trim() || !form.ticker.trim() || !form.email.trim()) {
      setError("Project name, ticker and your email are required.");
      return;
    }
    const goal = Number(form.funding_goal_usdn);
    if (!Number.isFinite(goal) || goal < 20000 || goal > 100000) {
      setError("Requested USDN backing must be between 20,000 and 100,000.");
      return;
    }
    setState("sending");
    try {
      const { error: dbError } = await supabase.from("meme_projects").insert({
        slug: slugify(form.name) || `project-${Date.now()}`,
        name: form.name.trim(),
        ticker: form.ticker.trim().replace(/^\$/, ""),
        description: form.description.trim() || null,
        about: form.about.trim() || null,
        image_url: form.image_url.trim() || null,
        website: form.website.trim() || null,
        twitter: form.twitter.trim() || null,
        telegram: form.telegram.trim() || null,
        blockchain: form.blockchain,
        supply: form.supply.trim() || null,
        tokenomics: form.tokenomics.trim() || null,
        roadmap: form.roadmap.trim() || null,
        future: form.future.trim() || null,
        team_name: form.team_name.trim() || null,
        team_info: form.team_info.trim() || null,
        funding_goal_usdn: goal,
        submitted_by_email: form.email.trim(),
        status: "pending",
      });
      if (dbError) throw dbError;
      setState("sent");
    } catch {
      setError("We could not submit that. Please check the details and try again.");
      setState("error");
    }
  }

  if (state === "sent") {
    return (
      <div className="min-h-screen bg-[#4c2b36] px-6 py-24 text-[#f5f0e8]">
        <div className="mx-auto max-w-2xl border border-[#c6f91f]/40 bg-[#3a2029] p-8 lg:p-10">
          <span className="grid h-11 w-11 place-items-center border border-[#c6f91f]/50 bg-[#c6f91f]/10 text-[#c6f91f]">
            <Check className="h-5 w-5" />
          </span>
          <h1 className="mt-6 font-display text-3xl tracking-tight text-[#fffaf2]">
            Submission received.
          </h1>
          <p className="mt-3 text-[15px] leading-relaxed text-[#e6d5c3]">
            Our team reviews every project — the website, socials, tokenomics and team. If the
            project is a fit, we back it with USDN liquidity (typically 20,000 to 100,000 USDN)
            and it goes live on the ecosystem page. You'll hear back at{" "}
            <span className="text-[#fffaf2]">{form.email}</span>.
          </p>
          <Link
            to="/ecosystem"
            className="mt-8 inline-block bg-[#ff6e00] px-7 py-4 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#fffaf2] transition-all hover:bg-[#c6f91f] hover:text-[#4c2b36]"
          >
            Back to ecosystem →
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#4c2b36] text-[#f5f0e8] selection:bg-[#c6f91f] selection:text-[#4c2b36]">
      <section className="border-b border-[#8d6346]/40 bg-[#3a2029]">
        <div className="mx-auto max-w-3xl px-6 py-16 lg:px-10 lg:py-20">
          <Link
            to="/ecosystem"
            className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#c49f83] transition-colors hover:text-[#c6f91f]"
          >
            ← Meme launchpad
          </Link>
          <h1 className="mt-8 font-display text-4xl leading-[1.1] tracking-tight text-[#fffaf2] sm:text-5xl">
            Submit your meme project.
          </h1>
          <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-[#e6d5c3]">
            Tell us everything a listing would need — the same detail a coin listing site asks
            for. Our team reviews the project website, socials, tokenomics and team, then decides
            on USDN liquidity backing between 20,000 and 100,000 USDN.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-6 py-14 lg:px-10">
        <form onSubmit={handleSubmit} className="space-y-8" noValidate>
          <fieldset className="space-y-5 border border-[#8d6346]/60 bg-[#3a2029] p-6 lg:p-8">
            <legend className="px-2 font-mono text-[10px] font-bold uppercase tracking-[0.24em] text-[#c6f91f]">
              1 · The coin
            </legend>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field id="sp-name" label="Coin name" required>
                <input id="sp-name" className={FIELD} value={form.name} onChange={set("name")} placeholder="Doge Runner" required />
              </Field>
              <Field id="sp-ticker" label="Ticker" required>
                <input id="sp-ticker" className={FIELD} value={form.ticker} onChange={set("ticker")} placeholder="DRUN" required />
              </Field>
            </div>
            <Field id="sp-desc" label="Short description (one or two sentences)">
              <textarea id="sp-desc" rows={2} className={`${FIELD} resize-none`} value={form.description} onChange={set("description")} placeholder="What is the coin about, in words a newcomer gets instantly?" />
            </Field>
            <Field id="sp-about" label="About the project">
              <textarea id="sp-about" rows={4} className={`${FIELD} resize-none`} value={form.about} onChange={set("about")} placeholder="Origin story, community, what makes it different…" />
            </Field>
            <Field id="sp-image" label="Project image URL">
              <input id="sp-image" type="url" className={FIELD} value={form.image_url} onChange={set("image_url")} placeholder="https://…/logo.png" />
            </Field>
          </fieldset>

          <fieldset className="space-y-5 border border-[#8d6346]/60 bg-[#3a2029] p-6 lg:p-8">
            <legend className="px-2 font-mono text-[10px] font-bold uppercase tracking-[0.24em] text-[#c6f91f]">
              2 · Links & blockchain
            </legend>
            <div className="grid gap-5 sm:grid-cols-3">
              <Field id="sp-website" label="Website">
                <input id="sp-website" type="url" className={FIELD} value={form.website} onChange={set("website")} placeholder="https://…" />
              </Field>
              <Field id="sp-twitter" label="Twitter / X">
                <input id="sp-twitter" type="url" className={FIELD} value={form.twitter} onChange={set("twitter")} placeholder="https://x.com/…" />
              </Field>
              <Field id="sp-telegram" label="Telegram">
                <input id="sp-telegram" type="url" className={FIELD} value={form.telegram} onChange={set("telegram")} placeholder="https://t.me/…" />
              </Field>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field id="sp-chain" label="Blockchain">
                <div className="relative">
                  <select id="sp-chain" className={`${FIELD} appearance-none pr-10`} value={form.blockchain} onChange={set("blockchain")}>
                    {BLOCKCHAINS.map((chain) => (
                      <option key={chain} value={chain} className="bg-[#2e1820] text-[#fffaf2]">
                        {chain}
                      </option>
                    ))}
                  </select>
                  <ChevronDown aria-hidden className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#ff6e00]" />
                </div>
              </Field>
              <Field id="sp-supply" label="Total supply">
                <input id="sp-supply" className={FIELD} value={form.supply} onChange={set("supply")} placeholder="1,000,000,000" />
              </Field>
            </div>
          </fieldset>

          <fieldset className="space-y-5 border border-[#8d6346]/60 bg-[#3a2029] p-6 lg:p-8">
            <legend className="px-2 font-mono text-[10px] font-bold uppercase tracking-[0.24em] text-[#c6f91f]">
              3 · Tokenomics & plan
            </legend>
            <Field id="sp-tokenomics" label="Tokenomics (allocations, taxes, liquidity plan)">
              <textarea id="sp-tokenomics" rows={4} className={`${FIELD} resize-none`} value={form.tokenomics} onChange={set("tokenomics")} placeholder="40% liquidity, 25% community rewards, 20% treasury…" />
            </Field>
            <Field id="sp-roadmap" label="Roadmap">
              <textarea id="sp-roadmap" rows={4} className={`${FIELD} resize-none`} value={form.roadmap} onChange={set("roadmap")} placeholder="Phase 1: … Phase 2: …" />
            </Field>
            <Field id="sp-future" label="The future — where is this going?">
              <textarea id="sp-future" rows={3} className={`${FIELD} resize-none`} value={form.future} onChange={set("future")} />
            </Field>
          </fieldset>

          <fieldset className="space-y-5 border border-[#8d6346]/60 bg-[#3a2029] p-6 lg:p-8">
            <legend className="px-2 font-mono text-[10px] font-bold uppercase tracking-[0.24em] text-[#c6f91f]">
              4 · Team & funding
            </legend>
            <Field id="sp-team-name" label="Team / project name">
              <input id="sp-team-name" className={FIELD} value={form.team_name} onChange={set("team_name")} placeholder="Pack Council" />
            </Field>
            <Field id="sp-team-info" label="About the team">
              <textarea id="sp-team-info" rows={3} className={`${FIELD} resize-none`} value={form.team_info} onChange={set("team_info")} placeholder="Who is building this? Prior projects, doxxed or pseudonymous…" />
            </Field>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field id="sp-goal" label="Requested USDN backing (20,000 – 100,000)" required>
                <input id="sp-goal" type="number" min="20000" max="100000" step="1000" className={FIELD} value={form.funding_goal_usdn} onChange={set("funding_goal_usdn")} required />
              </Field>
              <Field id="sp-email" label="Your contact email" required>
                <input id="sp-email" type="email" className={FIELD} value={form.email} onChange={set("email")} placeholder="you@project.xyz" required />
              </Field>
            </div>
          </fieldset>

          {error && (
            <p className="border border-[#ff6e00]/60 bg-[#ff6e00]/10 px-4 py-3 text-[13px] text-[#fffaf2]">
              {error}
            </p>
          )}

          <div className="flex flex-col gap-4 border-t border-[#8d6346]/30 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-xs text-[12px] leading-relaxed text-[#c49f83]">
              Submissions go to the NIS Tech review desk. Approved projects appear on the
              ecosystem page with their own page.
            </p>
            <button
              type="submit"
              disabled={state === "sending"}
              className="bevel inline-flex items-center justify-center gap-2 bg-[#ff6e00] px-7 py-4 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#fffaf2] transition-all hover:bg-[#c6f91f] hover:text-[#4c2b36] disabled:opacity-50"
            >
              {state === "sending" && <Loader2 className="h-4 w-4 animate-spin" />}
              {state === "sending" ? "Submitting" : "Submit for review →"}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
