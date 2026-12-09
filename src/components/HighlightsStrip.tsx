import { usePortfolio } from '../context/PortfolioContext';

export function HighlightsStrip() {
  const {
    content: { matchHighlights: MATCH_HIGHLIGHTS },
  } = usePortfolio();
  return (
    <section
      aria-label="Recent Career Highlights"
      className="border-b border-kl-border bg-white shadow-sm"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-px bg-kl-border sm:grid-cols-2 lg:grid-cols-4 border-x border-kl-border">
          {MATCH_HIGHLIGHTS.map((item) => {
            const badgeStyle =
              item.status === 'LIVE'
                ? 'bg-kl-red text-white'
                : item.status === 'AWARD'
                  ? 'bg-kl-navy text-white'
                  : 'bg-kl-blue text-white';

            return (
              <div
                key={item.id}
                className="group relative flex flex-col justify-between bg-white p-5 transition-colors hover:bg-kl-surface"
              >
                <div className="absolute left-0 top-0 h-[3px] w-0 bg-kl-red transition-all duration-300 group-hover:w-full" />

                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="font-display text-sm font-extrabold tracking-wider text-kl-navy">
                      {item.round}
                    </span>
                    <span className="font-mono-num text-[11px] text-kl-muted">
                      {item.date}
                    </span>
                  </div>
                  <span
                    className={`px-2 py-0.5 font-display text-[10px] font-bold tracking-widest uppercase ${badgeStyle}`}
                  >
                    {item.status}
                  </span>
                </div>

                <h3 className="mt-3 text-sm font-bold leading-snug text-kl-ink">
                  {item.title}
                </h3>

                <div className="mt-4 flex items-end justify-between border-t border-kl-border/80 pt-3">
                  <span className="font-mono-num text-[10px] font-semibold tracking-wider text-kl-muted uppercase">
                    {item.category}
                  </span>
                  <div className="flex items-baseline gap-1.5">
                    <span className="font-mono-num text-[10px] text-kl-muted">
                      {item.metricLabel}
                    </span>
                    <span className="font-display text-xl font-extrabold leading-none text-kl-navy">
                      {item.metricValue}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
