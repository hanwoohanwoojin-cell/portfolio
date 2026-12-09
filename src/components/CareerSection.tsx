import { Award, Briefcase, GraduationCap, MapPin } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

export function CareerSection() {
  const {
    content: { careerHistory: CAREER_HISTORY },
  } = usePortfolio();
  return (
    <section id="career" className="scroll-mt-24 bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2">
            <span className="h-3.5 w-1.5 -skew-x-12 bg-kl-red" />
            <span className="h-3.5 w-1 -skew-x-12 bg-kl-blue" />
            <span className="font-display text-sm font-bold tracking-[0.22em] text-kl-blue uppercase">
              SEASON HISTORY · TIMELINE
            </span>
          </div>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-kl-navy sm:text-4xl">
            경력 및 수상 이력
          </h2>
          <p className="mt-2 text-sm text-kl-muted sm:text-base">
            실무 프로젝트 리딩부터 수상 및 학력까지, 시즌별 성장 기록을 정리했습니다.
          </p>
        </div>

        {/* Career Timeline Cards */}
        <div className="mt-12 space-y-5">
          {CAREER_HISTORY.map((entry) => {
            const Icon =
              entry.type === 'EXPERIENCE'
                ? Briefcase
                : entry.type === 'AWARD'
                  ? Award
                  : GraduationCap;

            const badgeColor =
              entry.type === 'EXPERIENCE'
                ? 'bg-kl-navy text-white'
                : entry.type === 'AWARD'
                  ? 'bg-kl-red text-white'
                  : 'bg-kl-blue text-white';

            const borderHover =
              entry.type === 'AWARD'
                ? 'hover:border-kl-red/50'
                : 'hover:border-kl-navy/40';

            return (
              <div
                key={entry.id}
                className={`group grid gap-6 border border-kl-border bg-kl-surface/60 p-6 transition-all hover:bg-white hover:shadow-md md:grid-cols-12 md:p-8 ${borderHover}`}
              >
                {/* Left Season & Badge Column */}
                <div className="md:col-span-4 lg:col-span-3">
                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 font-display text-xs font-bold tracking-widest uppercase clip-slant-badge ${badgeColor}`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    {entry.type}
                  </span>

                  <div className="mt-3 font-display text-2xl font-extrabold tracking-wide text-kl-navy">
                    {entry.season}
                  </div>

                  <div className="mt-1 inline-flex items-center gap-1 font-mono-num text-xs text-kl-muted">
                    <MapPin className="h-3.5 w-3.5 text-kl-blue" />
                    {entry.location}
                  </div>
                </div>

                {/* Right Content Column */}
                <div className="md:col-span-8 lg:col-span-9 md:border-l md:border-kl-border md:pl-8">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-2xl font-extrabold tracking-wide text-kl-navy">
                      {entry.organization}
                    </h3>
                    <span className="font-mono-num text-xs font-bold text-kl-red uppercase">
                      {entry.role}
                    </span>
                  </div>

                  <p className="mt-2.5 text-sm leading-relaxed text-kl-muted">
                    {entry.summary}
                  </p>

                  <ul className="mt-4 grid gap-2 sm:grid-cols-1">
                    {entry.achievements.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-sm font-medium text-kl-ink"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-kl-red" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
