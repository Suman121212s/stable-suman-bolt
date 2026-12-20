export default function PageHero({ eyebrow, title, intro, meta }) {
  return (
    <section className="relative overflow-hidden border-b border-[#8d6346]/40 bg-[#4c2b36]">
      {/* Subtle architectural grid */}
      <div
        aria-hidden
        className="ledger-grid pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#8d634618_1px,transparent_1px),linear-gradient(to_bottom,#8d634618_1px,transparent_1px)] bg-[size:48px_48px]"
      />

      {/* Ambient glows using your palette */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/3 h-[420px] w-[420px] rounded-full bg-[#ff6e00]/10 blur-[120px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-32 right-10 h-[320px] w-[320px] rounded-full bg-[#c6f91f]/8 blur-[120px]"
      />

      <div className="relative mx-auto max-w-[1400px] px-6 py-20 lg:px-10 lg:py-28">
        {eyebrow && (
          <div className="inline-flex items-center gap-2.5 border border-[#8d6346]/50 bg-[#3a2029] px-3 py-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#c6f91f]" />
            <p className="font-mono text-[10px] font-medium uppercase tracking-[0.26em] text-[#c6f91f]">
              {eyebrow}
            </p>
          </div>
        )}

        <h1 className="mt-7 max-w-4xl font-display text-4xl leading-[1.06] tracking-tight text-[#fffaf2] text-balance sm:text-5xl lg:text-[62px]">
          {title}
        </h1>

        {intro && (
          <p className="mt-7 max-w-2xl border-l-2 border-[#ff6e00] pl-4 text-[17px] leading-[1.7] text-[#e6d5c3]">
            {intro}
          </p>
        )}

        {meta && meta.length > 0 && (
          <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-[#8d6346]/30 pt-6 font-mono text-[10px] uppercase tracking-[0.22em] text-[#c49f83]">
            {meta.map((item, i) => (
              <span key={item} className="inline-flex items-center gap-6">
                <span className="transition-colors hover:text-[#ddf45b]">{item}</span>
                {i < meta.length - 1 && (
                  <span aria-hidden className="h-1 w-1 rounded-full bg-[#ff6e00]" />
                )}
              </span>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}