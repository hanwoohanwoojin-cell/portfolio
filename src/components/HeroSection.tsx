import { useState } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import type { ProjectItem } from '../types/portfolio';

interface HeroSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function HeroSection({ onSelectProject }: HeroSectionProps) {
  const {
    content: { profile: PROFILE, projects: PROJECTS, seasonStats: SEASON_STATS },
  } = usePortfolio();
  const featuredProjects = PROJECTS.filter((p) => p.featured);
  const [spotlightIndex, setSpotlightIndex] = useState(0);
  const safeIndex =
    featuredProjects.length > 0 ? spotlightIndex % featuredProjects.length : 0;
  const activeProject = featuredProjects[safeIndex] ?? PROJECTS[0];

  const handlePrev = () => {
    if (featuredProjects.length === 0) return;
    setSpotlightIndex((prev) =>
      prev === 0 ? featuredProjects.length - 1 : prev - 1,
    );
  };

  const handleNext = () => {
    if (featuredProjects.length === 0) return;
    setSpotlightIndex((prev) => (prev + 1) % featuredProjects.length);
  };

  return (
    <section
      id="profile"
      className="relative scroll-mt-24 overflow-hidden bg-kl-navy text-white pitch-bg-grid"
    >
      {/* Dynamic Diagonal Stadium Slashes */}
      <div
        className="pointer-events-none absolute -right-24 top-0 h-full w-[42%] -skew-x-12 bg-gradient-to-b from-kl-blue/20 via-kl-navy-soft/40 to-kl-red/15"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-[12%] top-0 h-full w-2 -skew-x-12 bg-kl-red/70"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-[10.5%] top-0 h-full w-1 -skew-x-12 bg-kl-blue/80"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7">
            <div className="mb-5 inline-flex items-center gap-2">
              <span className="bg-kl-red px-3 py-1 font-display text-xs font-bold tracking-[0.18em] text-white uppercase clip-slant-badge">
                {PROFILE.seasonTag}
              </span>
              <span className="inline-flex items-center gap-1.5 border border-white/20 bg-white/5 px-3 py-1 font-mono-num text-[11px] text-white/80">
                <MapPin className="h-3 w-3 text-kl-blue-light" />
                {PROFILE.location}
              </span>
            </div>

            <p className="font-display text-sm font-bold tracking-[0.22em] text-kl-blue-light uppercase sm:text-base">
              {PROFILE.subHeadline}
            </p>

            <h1 className="mt-3 whitespace-pre-line text-4xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-6xl">
              {PROFILE.headline}
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg">
              {PROFILE.bio}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 bg-kl-red px-7 py-3.5 font-display text-base font-bold tracking-widest text-white uppercase shadow-lg shadow-kl-red/25 transition-all hover:bg-[#ff4234] clip-slant-button"
              >
                VIEW PROJECTS
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="#stats"
                className="inline-flex items-center gap-2 border border-white/30 bg-white/5 px-6 py-3.5 font-display text-base font-bold tracking-widest text-white uppercase transition-colors hover:border-kl-blue hover:bg-kl-blue/20"
              >
                <Terminal className="h-4 w-4 text-kl-blue-light" />
                DATA PORTAL
              </a>
            </div>

            {/* Bottom Key Traits */}
            <div className="mt-10 grid grid-cols-3 gap-4 border-t border-white/15 pt-6 max-w-lg">
              <div>
                <div className="font-mono-num text-xs text-white/50">POSITION</div>
                <div className="mt-1 font-display text-lg font-bold tracking-wide text-white">
                  FRONTEND LEAD
                </div>
              </div>
              <div>
                <div className="font-mono-num text-xs text-white/50">CORE STACK</div>
                <div className="mt-1 font-display text-lg font-bold tracking-wide text-white">
                  REACT · TS
                </div>
              </div>
              <div>
                <div className="font-mono-num text-xs text-white/50">BACKEND</div>
                <div className="mt-1 font-display text-lg font-bold tracking-wide text-kl-red">
                  API READY
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: K League Broadcast Player & Scoreboard Card */}
          <div className="lg:col-span-5">
            <div className="relative border border-white/15 bg-kl-navy-deep/90 shadow-2xl backdrop-blur-sm">
              {/* Top Red/Blue Split Header */}
              <div className="flex h-1.5 w-full">
                <div className="w-3/5 bg-kl-red" />
                <div className="w-2/5 bg-kl-blue" />
              </div>

              {/* Player Identity Header */}
              <div className="flex items-center justify-between gap-4 border-b border-white/10 p-6">
                <div className="flex items-center gap-3.5 min-w-0">
                  {PROFILE.avatarUrl && (
                    <img
                      src={PROFILE.avatarUrl}
                      alt={`${PROFILE.name} 프로필 이미지`}
                      className="h-14 w-14 shrink-0 border-2 border-kl-red/80 object-cover"
                    />
                  )}
                  <div className="min-w-0">
                    <div className="inline-flex items-center gap-1.5 font-mono-num text-[11px] font-bold tracking-widest text-kl-red uppercase">
                      <Sparkles className="h-3.5 w-3.5" />
                      PLAYER PROFILE
                    </div>
                    <div className="mt-1 flex items-baseline gap-2.5">
                      <h2 className="truncate text-2xl font-extrabold text-white">
                        {PROFILE.name}
                      </h2>
                      <span className="truncate font-display text-lg font-bold tracking-wider text-white/60">
                        {PROFILE.englishName}
                      </span>
                    </div>
                    <p className="mt-0.5 truncate font-mono-num text-xs text-kl-blue-light">
                      {PROFILE.role}
                    </p>
                  </div>
                </div>

                {/* Big Squad Number */}
                <div className="flex shrink-0 flex-col items-end">
                  <span className="font-mono-num text-[10px] tracking-widest text-white/45">
                    NO.
                  </span>
                  <span className="font-display text-6xl font-extrabold leading-none text-white/95">
                    {PROFILE.squadNumber}
                  </span>
                </div>
              </div>

              {/* 2x2 Season KPI Scoreboard */}
              <div className="grid grid-cols-2 gap-px border-b border-white/10 bg-white/10">
                {SEASON_STATS.map((stat) => (
                  <div
                    key={stat.label}
                    className="bg-kl-navy-deep p-5 transition-colors hover:bg-kl-navy-soft/40"
                  >
                    <div className="font-mono-num text-[10px] tracking-widest text-white/60">
                      {stat.label}
                    </div>
                    <div className="mt-1.5 flex items-baseline gap-1">
                      <span className="font-display text-4xl font-extrabold leading-none text-white">
                        {stat.value}
                      </span>
                      {stat.unit && (
                        <span
                          className={`font-display text-lg font-bold ${
                            stat.accent === 'red' ? 'text-kl-red' : 'text-kl-blue-light'
                          }`}
                        >
                          {stat.unit}
                        </span>
                      )}
                    </div>
                    <p className="mt-1.5 text-[11px] leading-snug text-white/65">
                      {stat.subtext}
                    </p>
                  </div>
                ))}
              </div>

              {/* Featured Match / Project Spotlight Switcher */}
              {activeProject && (
                <div className="bg-kl-navy-soft/50 p-5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="font-display text-xs font-bold tracking-[0.2em] text-white/75 uppercase">
                        FEATURED MATCH · {activeProject.number}
                      </span>
                      <span className="font-mono-num text-[10px] text-white/50">
                        ({safeIndex + 1}/{Math.max(featuredProjects.length, 1)})
                      </span>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={handlePrev}
                        aria-label="Previous Featured Project"
                        className="flex h-7 w-7 items-center justify-center border border-white/15 bg-white/5 text-white/80 transition-colors hover:border-kl-red hover:bg-kl-red hover:text-white"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={handleNext}
                        aria-label="Next Featured Project"
                        className="flex h-7 w-7 items-center justify-center border border-white/15 bg-white/5 text-white/80 transition-colors hover:border-kl-red hover:bg-kl-red hover:text-white"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  <div className="mt-3 flex items-center justify-between gap-4">
                    <div className="min-w-0">
                      <div className="truncate font-display text-xl font-bold tracking-wide text-white">
                        {activeProject.title}
                      </div>
                      <p className="mt-0.5 truncate text-xs text-white/65">
                        {activeProject.subtitle}
                      </p>
                    </div>
                    <div className="shrink-0 text-right">
                      <div className="font-mono-num text-[10px] text-white/50">
                        {activeProject.keyMetric.label}
                      </div>
                      <div className="font-display text-2xl font-extrabold text-kl-red">
                        {activeProject.keyMetric.value}
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectProject(activeProject)}
                    className="mt-4 flex w-full items-center justify-between border border-white/15 bg-kl-navy-deep px-4 py-2.5 text-xs font-bold tracking-wider text-white uppercase transition-colors hover:border-kl-red hover:bg-kl-red"
                  >
                    <span>MATCH REPORT 상세 보기</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
