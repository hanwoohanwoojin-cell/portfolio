import { useState } from 'react';
import { ArrowLeft, Lock, ShieldCheck } from 'lucide-react';
import { BrandEmblem } from '../SocialIcons';
import { authService } from '../../services/authService';
import { ALLOWED_ADMIN_EMAIL } from '../../services/firebase';
import type { AdminUser } from '../../types/portfolio';

interface AdminLoginPageProps {
  onLoginSuccess: (user: AdminUser) => void;
  onBackToSite: () => void;
}

function GoogleIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.51h6.47a5.53 5.53 0 0 1-2.4 3.63v3h3.88c2.27-2.09 3.54-5.17 3.54-8.87Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.07 7.94-2.91l-3.88-3c-1.07.72-2.45 1.15-4.06 1.15-3.12 0-5.77-2.11-6.72-4.95H1.27v3.1A12 12 0 0 0 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.29A7.2 7.2 0 0 1 4.9 12c0-.8.14-1.57.38-2.29V6.61H1.27A12 12 0 0 0 0 12c0 1.94.46 3.77 1.27 5.39l4.01-3.1Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.76c1.76 0 3.34.61 4.58 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.27 6.61l4.01 3.1C6.23 6.87 8.88 4.76 12 4.76Z"
      />
    </svg>
  );
}

export function AdminLoginPage({
  onLoginSuccess,
  onBackToSite,
}: AdminLoginPageProps) {
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGoogleLogin = async () => {
    setError(null);
    setSubmitting(true);
    try {
      const user = await authService.loginWithGoogle();
      onLoginSuccess(user);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Google 로그인 처리 중 오류가 발생했습니다.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-kl-navy text-white pitch-bg-grid">
      {/* Top Red/Blue Split Accent */}
      <div className="flex h-1.5 w-full">
        <div className="w-2/3 bg-kl-red" />
        <div className="w-1/3 bg-kl-blue" />
      </div>

      {/* Diagonal Stadium Slash Accents */}
      <div
        className="pointer-events-none absolute -right-24 top-0 h-full w-[38%] -skew-x-12 bg-gradient-to-b from-kl-blue/20 via-kl-navy-soft/30 to-kl-red/15"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-[10%] top-0 h-full w-1.5 -skew-x-12 bg-kl-red/60"
        aria-hidden="true"
      />

      {/* Top Return Bar */}
      <div className="relative mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-6 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={onBackToSite}
          className="inline-flex items-center gap-2 border border-white/15 bg-white/5 px-4 py-2 font-display text-xs font-bold tracking-widest text-white/85 uppercase transition-colors hover:border-kl-blue hover:bg-kl-blue hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          PORTFOLIO로 돌아가기
        </button>

        <span className="font-mono-num text-[11px] tracking-widest text-white/55 uppercase">
          AUTH · {authService.providerName}
        </span>
      </div>

      {/* Main Centered Login Card */}
      <main className="relative mx-auto flex w-full max-w-md flex-1 items-center px-4 py-8">
        <div className="w-full border border-white/15 bg-kl-navy-deep/95 shadow-2xl backdrop-blur-sm">
          <div className="flex h-1 w-full">
            <div className="w-3/5 bg-kl-red" />
            <div className="w-2/5 bg-kl-blue" />
          </div>

          <div className="p-7 sm:p-9">
            <div className="flex items-center gap-3">
              <BrandEmblem className="h-11 w-11 shrink-0" />
              <div>
                <div className="inline-flex items-center gap-1.5 bg-kl-red px-2.5 py-0.5 font-display text-[11px] font-bold tracking-widest text-white uppercase clip-slant-badge">
                  <ShieldCheck className="h-3 w-3" />
                  ADMIN ACCESS
                </div>
                <h1 className="mt-1 font-display text-3xl font-extrabold tracking-wide text-white">
                  CONTROL ROOM LOGIN
                </h1>
              </div>
            </div>

            <p className="mt-4 text-xs leading-relaxed text-white/70">
              포트폴리오의 텍스트, 이미지, 프로젝트 및 경력 카드를 관리하는 대시보드에
              접속합니다.
            </p>

            {/* Authorized Account Notice */}
            <div className="mt-5 border border-kl-blue/40 bg-kl-blue/10 p-3.5 text-xs">
              <div className="flex items-center gap-1.5 font-display text-xs font-bold tracking-wider text-kl-blue-light uppercase">
                <Lock className="h-3.5 w-3.5" />
                AUTHORIZED ADMIN ONLY
              </div>
              <p className="mt-1.5 leading-relaxed text-white/75">
                허용된 Google 관리자 계정으로만 로그인할 수 있습니다. 그 외 계정으로
                시도하면 자동으로 차단됩니다.
              </p>
              <div className="mt-2 font-mono-num text-[11px] font-semibold text-white">
                {ALLOWED_ADMIN_EMAIL}
              </div>
            </div>

            <div className="mt-6 space-y-4">
              {error && (
                <div
                  role="alert"
                  className="border-l-4 border-kl-red bg-kl-red/15 px-3.5 py-2.5 text-xs font-medium leading-relaxed text-red-200"
                >
                  {error}
                </div>
              )}

              <button
                type="button"
                onClick={handleGoogleLogin}
                disabled={submitting}
                className="flex w-full items-center justify-center gap-3 bg-white px-6 py-3.5 text-sm font-bold text-kl-ink shadow-lg transition-all hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <GoogleIcon className="h-5 w-5 shrink-0" />
                <span>
                  {submitting ? 'Google 계정 확인 중...' : 'Google 계정으로 로그인'}
                </span>
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* Bottom Notice */}
      <footer className="relative border-t border-white/10 bg-kl-navy-deep/70 py-4 text-center font-mono-num text-[11px] text-white/50">
        DYNAMIC PITCH CMS · FIREBASE AUTH, FIRESTORE &amp; CLOUDINARY CONNECTED
      </footer>
    </div>
  );
}
