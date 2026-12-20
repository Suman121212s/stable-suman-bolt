import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { Check, ChevronDown, Loader2 } from "lucide-react";

const INTERESTS = [
  { value: "exchange", label: "Exchange / venue listing" },
  { value: "market_maker", label: "Market making & liquidity" },
  { value: "payments", label: "Payments or custody" },
  { value: "treasury", label: "Corporate treasury" },
  { value: "other", label: "Something else" },
];

const EMPTY = { name: "", email: "", organization: "", interest: "exchange", message: "" };

const FIELD =
  "w-full border border-[#8d6346]/60 bg-[#2e1820] px-4 py-3 text-[15px] text-[#fffaf2] placeholder:text-[#8d6346] transition-colors focus:border-[#c6f91f] focus:outline-none focus:ring-1 focus:ring-[#c6f91f]";
const LABEL = "font-mono text-[9px] font-semibold uppercase tracking-[0.24em] text-[#ddf45b]";

export default function ContactForm() {
  const [form, setForm] = useState(EMPTY);
  const [state, setState] = useState("idle");
  const [error, setError] = useState("");

  const set = (key) => (event) => setForm((prev) => ({ ...prev, [key]: event.target.value }));

  async function handleSubmit(event) {
    event.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError("Name, email and message are required.");
      setState("error");
      return;
    }
    setState("sending");
    setError("");
    try {
      const { error: dbError } = await supabase.from("contact_messages").insert({
        name: form.name.trim(),
        email: form.email.trim(),
        organization: form.organization.trim(),
        interest: form.interest,
        message: form.message.trim(),
      });
      if (dbError) throw dbError;
      setForm(EMPTY);
      setState("sent");
    } catch (err) {
      setError("We could not send that. Please try again.");
      setState("error");
    }
  }

  if (state === "sent") {
    return (
      <div className="border border-[#c6f91f]/40 bg-[#2e1820] p-8 lg:p-10">
        <span className="grid h-11 w-11 place-items-center border border-[#c6f91f]/50 bg-[#c6f91f]/10 text-[#c6f91f]">
          <Check className="h-5 w-5" />
        </span>
        <h3 className="mt-6 font-display text-2xl tracking-tight text-[#fffaf2]">
          Enquiry received.
        </h3>
        <p className="mt-3 max-w-md text-[15px] leading-relaxed text-[#e6d5c3]">
          The issuance desk reviews every request. Expect a reply from a named contact within two
          business days.
        </p>
        <button
          type="button"
          onClick={() => setState("idle")}
          className="mt-7 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#ff6e00] transition-colors hover:text-[#c6f91f]"
        >
          Send another enquiry →
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className={LABEL} htmlFor="cf-name">
            Full name *
          </label>
          <input
            id="cf-name"
            className={`mt-2 ${FIELD}`}
            value={form.name}
            onChange={set("name")}
            placeholder="Alex Moreau"
            autoComplete="name"
          />
        </div>
        <div>
          <label className={LABEL} htmlFor="cf-email">
            Work email *
          </label>
          <input
            id="cf-email"
            type="email"
            className={`mt-2 ${FIELD}`}
            value={form.email}
            onChange={set("email")}
            placeholder="alex@venue.com"
            autoComplete="email"
          />
        </div>
        <div>
          <label className={LABEL} htmlFor="cf-org">
            Organisation
          </label>
          <input
            id="cf-org"
            className={`mt-2 ${FIELD}`}
            value={form.organization}
            onChange={set("organization")}
            placeholder="Exchange, fund or company"
            autoComplete="organization"
          />
        </div>
        <div>
          <label className={LABEL} htmlFor="cf-interest">
            I am enquiring about
          </label>
          <div className="relative mt-2">
            <select
              id="cf-interest"
              className={`${FIELD} appearance-none pr-10`}
              value={form.interest}
              onChange={set("interest")}
            >
              {INTERESTS.map((option) => (
                <option
                  key={option.value}
                  value={option.value}
                  className="bg-[#2e1820] text-[#fffaf2]"
                >
                  {option.label}
                </option>
              ))}
            </select>
            <ChevronDown
              aria-hidden
              className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#ff6e00]"
            />
          </div>
        </div>
      </div>

      <div>
        <label className={LABEL} htmlFor="cf-message">
          Message *
        </label>
        <textarea
          id="cf-message"
          rows={5}
          className={`mt-2 ${FIELD} resize-none`}
          value={form.message}
          onChange={set("message")}
          placeholder="Networks you settle on, expected volume, and what you need from the issuer."
        />
      </div>

      {state === "error" && (
        <p className="border border-[#ff6e00]/60 bg-[#ff6e00]/10 px-4 py-3 text-[13px] text-[#fffaf2]">
          {error}
        </p>
      )}

      <div className="flex flex-col gap-4 border-t border-[#8d6346]/30 pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-xs text-[12px] leading-relaxed text-[#c49f83]">
          Submitted enquiries are reviewed by the NIS Tech issuance desk. We do not share them.
        </p>
        <button
          type="submit"
          disabled={state === "sending"}
          className="bevel inline-flex items-center justify-center gap-2 bg-[#ff6e00] px-7 py-4 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#fffaf2] transition-all hover:bg-[#c6f91f] hover:text-[#4c2b36] disabled:opacity-50"
        >
          {state === "sending" && <Loader2 className="h-4 w-4 animate-spin" />}
          {state === "sending" ? "Sending" : "Send enquiry →"}
        </button>
      </div>
    </form>
  );
}