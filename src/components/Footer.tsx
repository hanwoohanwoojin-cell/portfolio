import { ArrowUp, Shield } from 'lucide-react';
import { BrandEmblem } from './SocialIcons';
import { usePortfolio } from '../context/PortfolioContext';

interface FooterProps {
  onOpenAdmin: () => void;
}

export function Footer({ onOpenAdmin }: FooterProps) {
  const {
    content: { profile },
  } = usePortfolio();

  return (
    <footer className="bg-kl-navy-deep text-white">
      <div className="flex h-1 w-full">
        <div className="w-2/3 bg-kl-red" />
        <div className="w-1/3 bg-kl-blue" />
      </div>

      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 py-10 sm:flex-row sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <BrandEmblem className="h-8 w-8 shrink-0" />
          <div>
            <div className="font-display text-lg font-extrabold tracking-wider text-white">
              {profile.englishName} · PORTFOLIO
            </div>
            <p className="font-mono-num text-[11px] text-white/60">
              © 2026 {profile.name}. Inspired by Dynamic Pitch Aesthetic.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <a
            href="#/admin"
            onClick={(e) => {
              e.preventDefault();
              onOpenAdmin();
            }}
            aria-label="관리자 페이지로 이동"
            className="inline-flex items-center gap-2 border border-white/15 bg-white/5 px-4 py-2 font-display text-xs font-bold tracking-widest text-white/80 uppercase transition-colors hover:border-kl-blue hover:bg-kl-blue hover:text-white"
          >
            <Shield className="h-3.5 w-3.5" />
            ADMIN
          </a>
          <a
            href="#profile"
            aria-label="페이지 최상단으로 이동"
            className="inline-flex items-center gap-2 border border-white/15 bg-white/5 px-4 py-2 font-display text-xs font-bold tracking-widest text-white uppercase transition-colors hover:border-kl-red hover:bg-kl-red"
          >
            TOP
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
