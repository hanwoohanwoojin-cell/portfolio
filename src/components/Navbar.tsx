import { useEffect, useState } from 'react';
import { Mail, Menu, X, ArrowUpRight } from 'lucide-react';
import { BrandEmblem, GitHubIcon, LinkedInIcon } from './SocialIcons';
import { usePortfolio } from '../context/PortfolioContext';

const NAV_LINKS = [
  { id: 'profile', label: 'PROFILE', href: '#profile' },
  { id: 'projects', label: 'PROJECTS', href: '#projects' },
  { id: 'stats', label: 'DATA PORTAL', href: '#stats' },
  { id: 'career', label: 'CAREER', href: '#career' },
  { id: 'contact', label: 'CONTACT', href: '#contact' },
];

export function Navbar() {
  const {
    content: { profile: PROFILE },
  } = usePortfolio();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('profile');

  // Track active section via IntersectionObserver
  useEffect(() => {
    const sections = NAV_LINKS.map((link) => document.getElementById(link.id)).filter(
      (el): el is HTMLElement => Boolean(el),
    );

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.3, 0.6],
      },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  // Close mobile drawer on Escape
  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-50 w-full shadow-lg">
      {/* Skip to Main Content (Keyboard Accessibility) */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-2 focus:z-[60] focus:bg-kl-red focus:px-4 focus:py-2 focus:text-xs focus:font-bold focus:text-white"
      >
        본문으로 바로가기
      </a>

      {/* Top Broadcast Utility & Ticker Bar */}
      <div className="bg-kl-navy-deep text-white/85 border-b border-white/10">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-1.5 text-xs sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5 shrink-0">
            <span className="inline-flex items-center gap-1.5 bg-kl-red px-2 py-0.5 text-[10px] font-bold tracking-wider text-white uppercase clip-slant-badge">
              <span className="h-1.5 w-1.5 rounded-full bg-white animate-pulse" />
              LIVE
            </span>
            <span className="font-display text-xs font-bold tracking-widest text-white uppercase">
              {PROFILE.availability}
            </span>
          </div>

          {/* Scrolling Ticker (Desktop) */}
          <div
            className="hidden lg:block relative mx-6 flex-1 overflow-hidden"
            aria-hidden="true"
          >
            <div className="flex w-max animate-ticker gap-8 whitespace-nowrap font-mono-num text-[11px] tracking-wider text-white/70">
              {[...PROFILE.tickerItems, ...PROFILE.tickerItems].map((item, idx) => (
                <span key={idx} className="inline-flex items-center gap-3">
                  <span className="h-1 w-1 rotate-45 bg-kl-red" />
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* Quick Social Links */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub 프로필 열기"
              className="text-white/75 transition-colors hover:text-white"
            >
              <GitHubIcon className="h-3.5 w-3.5" />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn 프로필 열기"
              className="text-white/75 transition-colors hover:text-white"
            >
              <LinkedInIcon className="h-3.5 w-3.5" />
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="이메일 보내기"
              className="text-white/75 transition-colors hover:text-kl-red"
            >
              <Mail className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Header */}
      <div className="bg-kl-navy text-white relative">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Dynamic Pitch Custom Emblem */}
          <a href="#profile" className="group flex items-center gap-3">
            <div className="relative flex h-10 w-10 items-center justify-center">
              <BrandEmblem className="h-10 w-10 transition-transform duration-300 group-hover:scale-105" />
            </div>
            <div className="leading-none">
              <div className="font-display text-2xl font-extrabold tracking-wider text-white">
                {PROFILE.englishName}
              </div>
              <div className="font-mono-num text-[10px] tracking-[0.2em] text-kl-blue-light uppercase">
                DYNAMIC PORTFOLIO
              </div>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1" aria-label="주 메뉴">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? 'location' : undefined}
                  className={`group relative px-4 py-2 font-display text-base font-bold tracking-wider transition-colors ${
                    isActive ? 'text-white' : 'text-white/75 hover:text-white'
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute bottom-0 left-4 right-4 h-[3px] origin-left bg-kl-red transition-transform duration-200 ${
                      isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 bg-kl-red px-5 py-2 font-display text-sm font-bold tracking-widest text-white uppercase transition-all hover:bg-[#ff4234] clip-slant-button"
            >
              SCOUT / CONTACT
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center p-2 text-white md:hidden hover:bg-white/10"
            aria-label={mobileOpen ? '메뉴 닫기' : '메뉴 열기'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Signature K League Red/Blue Dynamic Accent Line */}
        <div className="flex h-[3px] w-full">
          <div className="h-full w-2/3 bg-kl-red" />
          <div className="h-full w-1/3 bg-kl-blue" />
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div
            id="mobile-nav-drawer"
            className="border-t border-white/10 bg-kl-navy-deep px-4 py-4 md:hidden"
          >
            <nav className="flex flex-col gap-1" aria-label="모바일 주 메뉴">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    aria-current={isActive ? 'location' : undefined}
                    onClick={() => setMobileOpen(false)}
                    className={`border-l-2 px-3 py-2.5 font-display text-lg font-bold tracking-wider transition-colors ${
                      isActive
                        ? 'border-kl-red bg-white/10 text-white'
                        : 'border-transparent text-white/85 hover:border-kl-red hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="mt-3 inline-flex items-center justify-center gap-2 bg-kl-red px-4 py-2.5 font-display text-base font-bold tracking-widest text-white uppercase"
              >
                SCOUT / CONTACT
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
