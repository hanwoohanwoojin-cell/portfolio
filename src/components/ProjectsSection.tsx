import { useState } from 'react';
import { ArrowUpRight, ExternalLink, Layers } from 'lucide-react';
import { GitHubIcon } from './SocialIcons';
import { usePortfolio } from '../context/PortfolioContext';
import type { ProjectCategory, ProjectItem } from '../types/portfolio';

const CATEGORIES: ProjectCategory[] = [
  'ALL',
  'WEB APP',
  'FRONTEND',
  'DESIGN SYSTEM',
  'FULL-STACK',
];

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const {
    content: { projects: PROJECTS },
  } = usePortfolio();
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('ALL');

  const filteredProjects =
    activeCategory === 'ALL'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  return (
    <section id="projects" className="scroll-mt-24 bg-kl-surface py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="inline-flex items-center gap-2">
              <span className="h-3.5 w-1.5 -skew-x-12 bg-kl-red" />
              <span className="h-3.5 w-1 -skew-x-12 bg-kl-blue" />
              <span className="font-display text-sm font-bold tracking-[0.22em] text-kl-blue uppercase">
                MATCH REPORTS · ARCHIVE
              </span>
            </div>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-kl-navy sm:text-4xl">
              주요 프로젝트
            </h2>
            <p className="mt-2 max-w-xl text-sm text-kl-muted sm:text-base">
              실제 서비스 환경에서 성능과 사용자 경험을 개선한 핵심 프로젝트 기록입니다.
              카드를 클릭하면 상세 리포트를 확인할 수 있습니다.
            </p>
          </div>

          {/* K League Style Category Filter Tabs */}
          <div
            className="flex flex-wrap gap-1.5"
            role="tablist"
            aria-label="Project Categories"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`relative px-4 py-2 font-display text-sm font-bold tracking-wider uppercase transition-all ${
                    isActive
                      ? 'bg-kl-navy text-white shadow-sm'
                      : 'border border-kl-border bg-white text-kl-muted hover:border-kl-navy hover:text-kl-navy'
                  }`}
                >
                  {category}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-[3px] bg-kl-red" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Cards Grid */}
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {filteredProjects.map((project) => {
            const bannerAccent =
              project.themeAccent === 'red'
                ? 'from-kl-navy via-[#141E46] to-kl-red-deep'
                : project.themeAccent === 'blue'
                  ? 'from-kl-navy-deep via-kl-navy to-kl-blue'
                  : 'from-kl-navy-deep via-kl-navy-soft to-[#16346B]';

            const tagAccent =
              project.themeAccent === 'red'
                ? 'bg-kl-red'
                : project.themeAccent === 'blue'
                  ? 'bg-kl-blue'
                  : 'bg-kl-navy-soft';

            return (
              <article
                key={project.id}
                className="group flex flex-col overflow-hidden border border-kl-border bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-kl-navy/40 hover:shadow-xl"
              >
                {/* Dynamic Pitch Visual Header */}
                <div
                  onClick={() => onSelectProject(project)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectProject(project);
                    }
                  }}
                  className={`relative cursor-pointer overflow-hidden bg-gradient-to-br ${bannerAccent} p-6 text-white pitch-bg-grid`}
                >
                  {/* Optional Cover Image Background */}
                  {project.imageUrl && (
                    <>
                      <img
                        src={project.imageUrl}
                        alt={project.title}
                        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-35 transition-transform duration-500 group-hover:scale-105"
                      />
                      <div
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-kl-navy-deep/90 via-kl-navy-deep/55 to-kl-navy-deep/40"
                        aria-hidden="true"
                      />
                    </>
                  )}
                  {/* Diagonal Accent Stripe */}
                  <div
                    className="pointer-events-none absolute -right-10 top-0 h-full w-28 -skew-x-12 bg-white/5 transition-transform duration-500 group-hover:translate-x-2"
                    aria-hidden="true"
                  />

                  <div className="relative flex items-start justify-between gap-4">
                    <div className="flex items-center gap-2">
                      <span
                        className={`px-2.5 py-0.5 font-display text-xs font-bold tracking-widest text-white uppercase clip-slant-badge ${tagAccent}`}
                      >
                        {project.category}
                      </span>
                      <span className="font-mono-num text-[11px] text-white/70">
                        {project.season}
                      </span>
                    </div>

                    {/* Scoreboard Key Metric Box */}
                    <div className="border border-white/20 bg-kl-navy-deep/75 px-3 py-1.5 text-right backdrop-blur-xs">
                      <div className="font-mono-num text-[9px] tracking-widest text-white/60 uppercase">
                        {project.keyMetric.label}
                      </div>
                      <div className="font-display text-xl font-extrabold leading-none text-white">
                        {project.keyMetric.value}
                      </div>
                    </div>
                  </div>

                  {/* Big Translucent Squad/Match Number + Title */}
                  <div className="relative mt-6 flex items-end justify-between gap-4">
                    <div>
                      <h3 className="font-display text-2xl font-extrabold tracking-wide text-white sm:text-3xl">
                        {project.title}
                      </h3>
                      <p className="mt-1 text-sm text-white/80">{project.subtitle}</p>
                    </div>
                    <span className="select-none font-display text-6xl font-extrabold leading-none text-white/15 transition-colors group-hover:text-white/25">
                      {project.number}
                    </span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center gap-2 font-mono-num text-xs font-semibold text-kl-blue">
                      <Layers className="h-3.5 w-3.5" />
                      <span>ROLE · {project.role}</span>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-kl-muted">
                      {project.summary}
                    </p>

                    {/* Tech Stack Tags */}
                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="border border-kl-border bg-kl-surface px-2.5 py-1 font-mono-num text-[11px] font-medium text-kl-navy"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Footer Actions */}
                  <div className="mt-6 flex items-center justify-between border-t border-kl-border pt-4">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="inline-flex items-center gap-1.5 font-display text-sm font-extrabold tracking-widest text-kl-navy uppercase transition-colors hover:text-kl-red"
                    >
                      MATCH REPORT 보기
                      <ArrowUpRight className="h-4 w-4" />
                    </button>

                    <div className="flex items-center gap-2">
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} GitHub`}
                        className="inline-flex h-8 w-8 items-center justify-center border border-kl-border text-kl-muted transition-colors hover:border-kl-navy hover:bg-kl-navy hover:text-white"
                      >
                        <GitHubIcon className="h-4 w-4" />
                      </a>
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} Live Demo`}
                        className="inline-flex h-8 w-8 items-center justify-center border border-kl-border text-kl-muted transition-colors hover:border-kl-red hover:bg-kl-red hover:text-white"
                      >
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
