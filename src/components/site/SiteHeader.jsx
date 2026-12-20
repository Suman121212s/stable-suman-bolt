import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";

const NAV = [
  { label: "About", to: "/about" },
  { label: "USDN", to: "/usdn" },
  { label: "Transparency", to: "/transparency" },
  { label: "Ecosystem", to: "/ecosystem" },
  { label: "News", to: "/news" },
  { label: "FAQ", to: "/faq" },
];

function TickerStrip() {
  const items = [
    ["Stage", "Pre-launch"],
    ["Target launch", "Q2 2027"],
    ["Backing", "1:1 cash & T-bills"],
    ["Attestation", "Monthly"],
  ];
  return (
    <div className="hidden border-b border-[#8d6346]/40 bg-[#2e1820] md:block">
      <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-8 px-6 py-2 lg:px-10">
        <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-[#c49f83]">
          NIS Tech · Issuance status
        </span>
        <div aria-live="polite" className="flex items-center gap-7">
          {items.map(([label, value]) => (
            <span key={label} className="flex items-baseline gap-2 font-mono text-[11px]">
              <span className="uppercase tracking-[0.16em] text-[#8d6346]">{label}</span>
              <span className="text-[#f5f0e8]">{value}</span>
            </span>
          ))}
          <span className="flex items-center gap-1.5 border border-[#8d6346]/40 bg-[#3a2029] px-2.5 py-0.5 font-mono text-[10px] text-[#ddf45b]">
            <span className="pulse-dot inline-block h-1.5 w-1.5 rounded-full bg-[#c6f91f]" />
            1 USDN = $1.00
          </span>
        </div>
      </div>
    </div>
  );
}

export default function SiteHeader() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-[#8d6346]/40 bg-[#4c2b36]/90 text-[#f5f0e8] backdrop-blur-xl">
      <TickerStrip />
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-4 lg:px-10">
        {/* Brand */}
        <Link to="/" className="group flex items-center gap-3" onClick={() => setOpen(false)}>
          <span className="relative grid h-9 w-9 place-items-center border border-[#c6f91f]/50 bg-[#3a2029] font-display text-sm font-bold text-[#c6f91f]">
            N
            <span className="absolute inset-0 border border-[#ff6e00]/30 transition-transform duration-500 group-hover:rotate-45" />
          </span>
          <span className="leading-none">
            <span className="block font-display text-[15px] font-bold tracking-tight text-[#fffaf2]">
              USDN
            </span>
            <span className="mt-1 block font-mono text-[9px] uppercase tracking-[0.3em] text-[#c49f83]">
              NIS Tech
            </span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-8 lg:flex">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#e6d5c3] transition-colors hover:text-[#c6f91f] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c6f91f] focus-visible:ring-offset-4 focus-visible:ring-offset-[#4c2b36]"
              activeProps={{ className: "text-[#c6f91f] font-semibold" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 lg:flex">
          <Link
            to="/contact"
            className="bevel border border-[#8d6346]/60 px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#e6d5c3] transition-colors hover:border-[#ddf45b] hover:text-[#ddf45b]"
          >
            Contact
          </Link>
          <Link
            to="/login"
            className="bevel border border-[#c6f91f]/50 bg-[#3a2029] px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#c6f91f] transition-colors hover:bg-[#c6f91f]/15"
          >
            Sign in
          </Link>
          <Link
            to="/contact"
            className="bevel bg-[#ff6e00] px-5 py-2.5 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#fffaf2] transition-colors hover:bg-[#c6f91f] hover:text-[#4c2b36]"
          >
            Mint USDN
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className="grid h-10 w-10 place-items-center border border-[#8d6346]/60 bg-[#3a2029] text-[#fffaf2] transition-colors hover:border-[#c6f91f] hover:text-[#c6f91f] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c6f91f] lg:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {open && (
        <div className="absolute inset-x-0 top-full z-40 max-h-[85vh] overflow-y-auto border-t border-[#8d6346]/50 bg-[#3a2029] px-6 pb-16 pt-8 lg:hidden">
          <nav className="flex flex-col">
            {[...NAV, { label: "Contact", to: "/contact" }, { label: "Legal", to: "/legal" }].map(
              (item, i) => (
                <Link
                  key={`${item.to}-${item.label}`}
                  to={item.to}
                  onClick={() => setOpen(false)}
                  className="flex items-baseline justify-between border-b border-[#8d6346]/30 py-5 font-display text-2xl tracking-tight text-[#fffaf2] transition-colors hover:text-[#c6f91f]"
                >
                  {item.label}
                  <span className="font-mono text-[10px] text-[#c49f83]">0{i + 1}</span>
                </Link>
              )
            )}
          </nav>
          <div className="mt-8 grid grid-cols-2 gap-3">
            <Link
              to="/login"
              onClick={() => setOpen(false)}
              className="border border-[#c6f91f]/50 bg-[#4c2b36] px-5 py-4 text-center font-mono text-xs uppercase tracking-[0.2em] text-[#c6f91f] transition-colors hover:bg-[#c6f91f]/15"
            >
              Sign in
            </Link>
            <Link
              to="/contact"
              onClick={() => setOpen(false)}
              className="bg-[#ff6e00] px-5 py-4 text-center font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#fffaf2] transition-colors hover:bg-[#c6f91f] hover:text-[#4c2b36]"
            >
              Mint USDN
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}