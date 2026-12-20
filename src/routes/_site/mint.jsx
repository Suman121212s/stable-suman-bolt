import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { Check, ChevronDown, Copy, Loader2 } from "lucide-react";

export const Route = createFileRoute("/_site/mint")({
  head: () => ({
    meta: [
      { title: "Mint USDN — community reserve" },
      {
        name: "description",
        content:
          "The initial mint of 2,000,000 USDN is reserved for the community. Send USDT or USDC to the treasury wallet and receive USDN at par.",
      },
    ],
  }),
  component: MintPage,
});

const TREASURY_WALLET = "TREASURY-Wallet-Address-Will-Appear-Here-Update-Before-Launch";

const INITIAL_MINT = 2_000_000;

const STEPS = [
  {
    step: "01",
    title: "Send USDT or USDC",
    body: "Send any amount of USDT or USDC from your wallet to the official USDN community treasury wallet shown below. Double-check the address before sending — transfers on-chain cannot be reversed.",
  },
  {
    step: "02",
    title: "File your claim",
    body: "Submit the form on this page with your transaction details. Include the transaction hash so the desk can match your transfer quickly.",
  },
  {
    step: "03",
    title: "We verify the transfer",
    body: "The issuance desk verifies your transfer against the treasury wallet, usually within one business day.",
  },
  {
    step: "04",
    title: "USDN arrives at par",
    body: "You receive USDN 1:1 — every dollar you sent is one USDN, minted from the community reserve and delivered to the wallet you named.",
  },
];

const FIELD =
  "w-full border border-[#8d6346]/60 bg-[#2e1820] px-4 py-3 text-[15px] text-[#fffaf2] placeholder:text-[#8d6346] transition-colors focus:border-[#c6f91f] focus:outline-none focus:ring-1 focus:ring-[#c6f91f]";
const LABEL =
  "font-mono text-[9px] font-semibold uppercase tracking-[0.24em] text-[#ddf45b]";

const EMPTY = {
  full_name: "",
  email: "",
  wallet_address: "",
  stablecoin: "USDT",
  amount_usd: "",
  tx_hash: "",
};

function MintPage() {
  const [form, setForm] = useState(EMPTY);
  const [state, setState] = useState("idle");
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const set = (key) => (event) => setForm((prev) => ({ ...prev, [key]: event.target.value }));

  async function copyWallet() {
    try {
      await navigator.clipboard.writeText(TREASURY_WALLET);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable (e.g. http); user can select the text manually.
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    const amount = Number(form.amount_usd);
    if (!form.full_name.trim() || !form.email.trim() || !form.wallet_address.trim()) {
      setError("Name, email and receiving wallet address are required.");
      return;
    }
    if (!Number.isFinite(amount) || amount <= 0) {
      setError("Enter the amount of USDT/USDC you sent, as a number.");
      return;
    }
    setState("sending");
    try {
      const { error: dbError } = await supabase.from("mint_requests").insert({
        full_name: form.full_name.trim(),
        email: form.email.trim(),
        wallet_address: form.wallet_address.trim(),
        stablecoin: form.stablecoin,
        amount_usd: amount,
        tx_hash: form.tx_hash.trim() || null,
      });
      if (dbError) throw dbError;
      setForm(EMPTY);
      setState("sent");
    } catch {
      setError("We could not file that claim. Please check the details and try again.");
      setState("error");
    }
  }

  return (
    <div className="min-h-screen bg-[#4c2b36] text-[#f5f0e8] selection:bg-[#c6f91f] selection:text-[#4c2b36]">
      {/* Hero */}
      <section className="relative border-b border-[#8d6346]/40 bg-[#3a2029]">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#8d634614_1px,transparent_1px),linear-gradient(to_bottom,#8d634614_1px,transparent_1px)] bg-[size:48px_48px]"
        />
        <div className="relative mx-auto max-w-[1400px] px-6 py-20 lg:px-10 lg:py-28">
          <div className="inline-flex items-center gap-2.5 border border-[#8d6346]/50 bg-[#4c2b36] px-3 py-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#c6f91f]" />
            <p className="font-mono text-[10px] font-medium uppercase tracking-[0.26em] text-[#c6f91f]">
              Community reserve
            </p>
          </div>
          <h1 className="mt-7 max-w-3xl font-display text-4xl leading-[1.1] tracking-tight text-[#fffaf2] sm:text-5xl lg:text-6xl">
            The initial mint of{" "}
            <span className="text-[#c6f91f] underline decoration-[#ff6e00] decoration-2 underline-offset-8">
              2,000,000 USDN
            </span>{" "}
            is reserved for the community.
          </h1>
          <p className="mt-6 max-w-2xl text-[16px] leading-relaxed text-[#e6d5c3]">
            Anybody can receive this USDN. Send USDT or USDC to the USDN community treasury
            wallet, file your claim below, and the desk mints USDN to your wallet at par — 1
            dollar of stablecoin in, 1 USDN out, no fees, no minimum beyond what you are
            comfortable with.
          </p>

          <div className="mt-12 grid gap-px border border-[#8d6346]/60 bg-[#8d6346]/50 sm:grid-cols-3">
            {[
              ["Initial community mint", `${INITIAL_MINT.toLocaleString()} USDN`],
              ["Exchange rate", "1 USDT/USDC = 1 USDN"],
              ["Mint fee", "0.00%"],
            ].map(([label, value]) => (
              <div key={label} className="bg-[#4c2b36] p-6">
                <p className="font-mono text-[9px] uppercase tracking-[0.24em] text-[#c49f83]">
                  {label}
                </p>
                <p className="mt-2.5 font-display text-xl tracking-tight text-[#c6f91f]">
                  {value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Treasury wallet */}
      <section className="border-b border-[#8d6346]/40 bg-[#4c2b36]">
        <div className="mx-auto max-w-[1400px] px-6 py-16 lg:px-10 lg:py-20">
          <p className="font-mono text-[10px] font-medium uppercase tracking-[0.28em] text-[#c6f91f]">
            Step one — where to send
          </p>
          <h2 className="mt-5 font-display text-3xl tracking-tight text-[#fffaf2]">
            The USDN community treasury wallet
          </h2>
          <div className="mt-8 flex flex-col gap-4 border border-[#c6f91f]/40 bg-[#3a2029] p-6 sm:flex-row sm:items-center sm:justify-between lg:p-8">
            <code className="break-all font-mono text-[13px] leading-relaxed text-[#ddf45b]">
              {TREASURY_WALLET}
            </code>
            <button
              type="button"
              onClick={copyWallet}
              className="bevel inline-flex shrink-0 items-center justify-center gap-2 border border-[#8d6346]/60 px-5 py-3 font-mono text-[10px] uppercase tracking-[0.18em] text-[#e6d5c3] transition-colors hover:border-[#ddf45b] hover:text-[#ddf45b]"
            >
              {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              {copied ? "Copied" : "Copy address"}
            </button>
          </div>
          <p className="mt-4 max-w-2xl text-[13px] leading-relaxed text-[#c49f83]">
            Send only USDT or USDC to this address. Anything else sent to the treasury wallet
            cannot be recovered. Beware of copycat addresses — compare every character.
          </p>

          <ol className="mt-12 grid gap-px border border-[#8d6346]/60 bg-[#8d6346]/50 md:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((item) => (
              <li key={item.step} className="group bg-[#3a2029] p-7 transition-colors hover:bg-[#42252f]">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] font-semibold tracking-[0.22em] text-[#c6f91f]">
                    {item.step}
                  </span>
                  <span className="h-1 w-6 bg-[#8d6346]/50 transition-all duration-200 group-hover:w-10 group-hover:bg-[#ff6e00]" />
                </div>
                <h3 className="mt-6 font-display text-[18px] leading-snug tracking-tight text-[#ff6e00]">
                  {item.title}
                </h3>
                <p className="mt-3 text-[14px] leading-relaxed text-[#e6d5c3]">{item.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Claim form */}
      <section className="bg-[#3a2029]">
        <div className="mx-auto max-w-3xl px-6 py-16 lg:px-10 lg:py-20">
          {state === "sent" ? (
            <div className="border border-[#c6f91f]/40 bg-[#4c2b36] p-8 lg:p-10">
              <span className="grid h-11 w-11 place-items-center border border-[#c6f91f]/50 bg-[#c6f91f]/10 text-[#c6f91f]">
                <Check className="h-5 w-5" />
              </span>
              <h2 className="mt-6 font-display text-3xl tracking-tight text-[#fffaf2]">
                Claim received.
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-[#e6d5c3]">
                The issuance desk will verify your transfer to the treasury wallet and mint USDN
                to the wallet you named, usually within one business day. Keep your transaction
                hash until the USDN arrives.
              </p>
              <Link
                to="/ecosystem"
                className="mt-8 inline-block bg-[#ff6e00] px-7 py-4 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#fffaf2] transition-all hover:bg-[#c6f91f] hover:text-[#4c2b36]"
              >
                Explore the ecosystem →
              </Link>
            </div>
          ) : (
            <>
              <p className="font-mono text-[10px] font-medium uppercase tracking-[0.28em] text-[#c6f91f]">
                Step two — file your claim
              </p>
              <h2 className="mt-5 font-display text-3xl tracking-tight text-[#fffaf2]">
                Claim your USDN.
              </h2>
              <form onSubmit={handleSubmit} className="mt-10 space-y-5" noValidate>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className={LABEL} htmlFor="mint-name">
                      Full name *
                    </label>
                    <input id="mint-name" className={`mt-2 ${FIELD}`} value={form.full_name} onChange={set("full_name")} placeholder="Alex Moreau" autoComplete="name" />
                  </div>
                  <div>
                    <label className={LABEL} htmlFor="mint-email">
                      Email *
                    </label>
                    <input id="mint-email" type="email" className={`mt-2 ${FIELD}`} value={form.email} onChange={set("email")} placeholder="you@example.com" autoComplete="email" />
                  </div>
                </div>

                <div>
                  <label className={LABEL} htmlFor="mint-wallet">
                    Receiving wallet address (USDN network) *
                  </label>
                  <input id="mint-wallet" className={`mt-2 ${FIELD}`} value={form.wallet_address} onChange={set("wallet_address")} placeholder="0x… or your chain's address format" />
                </div>

                <div className="grid gap-5 sm:grid-cols-3">
                  <div>
                    <label className={LABEL} htmlFor="mint-stablecoin">
                      Stablecoin sent *
                    </label>
                    <div className="relative mt-2">
                      <select id="mint-stablecoin" className={`${FIELD} appearance-none pr-10`} value={form.stablecoin} onChange={set("stablecoin")}>
                        <option value="USDT" className="bg-[#2e1820] text-[#fffaf2]">USDT</option>
                        <option value="USDC" className="bg-[#2e1820] text-[#fffaf2]">USDC</option>
                        <option value="USDN" className="bg-[#2e1820] text-[#fffaf2]">USDN</option>
                      </select>
                      <ChevronDown aria-hidden className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#ff6e00]" />
                    </div>
                  </div>
                  <div>
                    <label className={LABEL} htmlFor="mint-amount">
                      Amount sent *
                    </label>
                    <input id="mint-amount" type="number" min="1" step="any" className={`mt-2 ${FIELD}`} value={form.amount_usd} onChange={set("amount_usd")} placeholder="1000" />
                  </div>
                  <div>
                    <label className={LABEL} htmlFor="mint-tx">
                      Transaction hash
                    </label>
                    <input id="mint-tx" className={`mt-2 ${FIELD}`} value={form.tx_hash} onChange={set("tx_hash")} placeholder="0x…" />
                  </div>
                </div>

                {error && (
                  <p className="border border-[#ff6e00]/60 bg-[#ff6e00]/10 px-4 py-3 text-[13px] text-[#fffaf2]">
                    {error}
                  </p>
                )}

                <div className="flex flex-col gap-4 border-t border-[#8d6346]/30 pt-6 sm:flex-row sm:items-center sm:justify-between">
                  <p className="max-w-xs text-[12px] leading-relaxed text-[#c49f83]">
                    Claims are verified against the treasury wallet by the NIS Tech issuance desk.
                    You receive 1 USDN per 1 USDT/USDC.
                  </p>
                  <button
                    type="submit"
                    disabled={state === "sending"}
                    className="bevel inline-flex items-center justify-center gap-2 bg-[#ff6e00] px-7 py-4 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#fffaf2] transition-all hover:bg-[#c6f91f] hover:text-[#4c2b36] disabled:opacity-50"
                  >
                    {state === "sending" && <Loader2 className="h-4 w-4 animate-spin" />}
                    {state === "sending" ? "Filing" : "File claim →"}
                  </button>
                </div>
              </form>
            </>
          )}
        </div>
      </section>
    </div>
  );
}
