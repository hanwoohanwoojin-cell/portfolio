import { useEffect, useRef } from 'react';
import { CheckCircle2, ExternalLink, X } from 'lucide-react';
import { GitHubIcon } from './SocialIcons';
import type { ProjectItem } from '../types/portfolio';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
      previouslyFocused?.focus();
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-kl-navy-deep/80 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto border border-white/15 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Accent Strip */}
        <div className="flex h-1.5 w-full">
          <div className="w-2/3 bg-kl-red" />
          <div className="w-1/3 bg-kl-blue" />
        </div>

        {/* Modal Header */}
        <div className="bg-kl-navy p-6 text-white pitch-bg-grid sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="bg-kl-red px-2.5 py-0.5 font-display text-xs font-bold tracking-widest uppercase clip-slant-badge">
                  MATCH REPORT · {project.number}
                </span>
                <span className="font-mono-num text-xs text-white/75">
                  {project.category} / {project.season}
                </span>
              </div>
              <h3
                id="project-modal-title"
                className="mt-3 font-display text-3xl font-extrabold tracking-wide text-white sm:text-4xl"
              >
                {project.title}
              </h3>
              <p className="mt-1 text-sm text-white/80">{project.subtitle}</p>
            </div>

            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="프로젝트 상세 모달 닫기"
              className="flex h-9 w-9 shrink-0 items-center justify-center border border-white/20 bg-white/5 text-white transition-colors hover:border-kl-red hover:bg-kl-red"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Role & Key Metric Bar */}
          <div className="mt-6 grid grid-cols-2 gap-4 border-t border-white/15 pt-4">
            <div>
              <div className="font-mono-num text-[10px] tracking-widest text-white/60">
                POSITION / ROLE
              </div>
              <div className="mt-0.5 text-sm font-bold text-white">{project.role}</div>
            </div>
            <div className="text-right">
              <div className="font-mono-num text-[10px] tracking-widest text-white/60">
                {project.keyMetric.label}
              </div>
              <div className="font-display text-2xl font-extrabold text-kl-red">
                {project.keyMetric.value}
              </div>
            </div>
          </div>
        </div>

        {/* Modal Body */}
        <div className="space-y-6 p-6 sm:p-8">
          {project.imageUrl && (
            <div className="overflow-hidden border border-kl-border bg-kl-surface">
              <img
                src={project.imageUrl}
                alt={`${project.title} 대표 이미지`}
                className="max-h-64 w-full object-cover"
              />
            </div>
          )}
          <div>
            <h4 className="font-display text-sm font-extrabold tracking-[0.18em] text-kl-navy uppercase">
              OVERVIEW
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-kl-muted sm:text-base">
              {project.description}
            </p>
          </div>

          <div>
            <h4 className="font-display text-sm font-extrabold tracking-[0.18em] text-kl-navy uppercase">
              KEY ACHIEVEMENTS
            </h4>
            <ul className="mt-3 space-y-2.5">
              {project.highlights.map((item, index) => (
                <li
                  key={index}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-kl-ink"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-kl-red" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-extrabold tracking-[0.18em] text-kl-navy uppercase">
              TECH LINEUP
            </h4>
            <div className="mt-3 flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="border border-kl-border bg-kl-surface px-3 py-1 font-mono-num text-xs font-semibold text-kl-navy"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* External Links */}
          <div className="flex flex-wrap items-center gap-3 border-t border-kl-border pt-6">
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-kl-red px-5 py-2.5 font-display text-sm font-bold tracking-widest text-white uppercase transition-colors hover:bg-[#ff4234] clip-slant-button"
            >
              LIVE DEMO
              <ExternalLink className="h-4 w-4" />
            </a>
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-kl-navy bg-white px-5 py-2.5 font-display text-sm font-bold tracking-widest text-kl-navy uppercase transition-colors hover:bg-kl-navy hover:text-white"
            >
              <GitHubIcon className="h-4 w-4" />
              SOURCE CODE
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
