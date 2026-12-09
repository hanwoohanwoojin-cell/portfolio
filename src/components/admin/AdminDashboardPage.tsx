import { useState } from 'react';
import {
  AlertCircle,
  Award,
  BarChart3,
  Briefcase,
  CheckCircle2,
  Cloud,
  Database,
  ExternalLink,
  FolderKanban,
  LayoutDashboard,
  LogOut,
  Menu,
  RefreshCw,
  Sparkles,
  UserCircle2,
  X,
} from 'lucide-react';
import { BrandEmblem } from '../SocialIcons';
import { usePortfolio } from '../../context/PortfolioContext';
import { mediaService } from '../../services/mediaService';
import { ProfileEditor } from './editors/ProfileEditor';
import { ProjectsEditor } from './editors/ProjectsEditor';
import {
  CareerEditor,
  HighlightsEditor,
  SeasonStatsEditor,
  SkillsEditor,
} from './editors/CardsEditor';
import type { AdminUser } from '../../types/portfolio';

type AdminTabId =
  | 'profile'
  | 'projects'
  | 'stats'
  | 'highlights'
  | 'skills'
  | 'career';

interface AdminDashboardPageProps {
  user: AdminUser;
  onLogout: () => void;
  onBackToSite: () => void;
}

const NAV_ITEMS: {
  id: AdminTabId;
  label: string;
  sublabel: string;
  icon: typeof LayoutDashboard;
}[] = [
  {
    id: 'profile',
    label: '프로필 · 텍스트/이미지',
    sublabel: 'HERO & BRAND',
    icon: UserCircle2,
  },
  {
    id: 'projects',
    label: '프로젝트 카드 · 이미지',
    sublabel: 'MATCH REPORTS',
    icon: FolderKanban,
  },
  {
    id: 'stats',
    label: '시즌 스탯 KPI 카드',
    sublabel: 'SCOREBOARD 2x2',
    icon: BarChart3,
  },
  {
    id: 'highlights',
    label: '하이라이트 스트립',
    sublabel: 'MATCH STRIP',
    icon: Sparkles,
  },
  {
    id: 'skills',
    label: '기술 스택 순위표',
    sublabel: 'DATA PORTAL',
    icon: Award,
  },
  {
    id: 'career',
    label: '경력 및 수상 타임라인',
    sublabel: 'SEASON HISTORY',
    icon: Briefcase,
  },
];

export function AdminDashboardPage({
  user,
  onLogout,
  onBackToSite,
}: AdminDashboardPageProps) {
  const { content, saving, providerName, saveContent, resetContent } =
    usePortfolio();
  const [activeTab, setActiveTab] = useState<AdminTabId>('profile');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [toast, setToast] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);

  const showToast = (
    message: string,
    type: 'success' | 'error' = 'success',
  ) => {
    setToast({ type, message });
    window.setTimeout(() => {
      setToast((current) => (current?.message === message ? null : current));
    }, 4000);
  };

  const runSave = async (action: () => Promise<unknown>, successMessage: string) => {
    try {
      await action();
      showToast(successMessage, 'success');
    } catch (err) {
      showToast(
        err instanceof Error ? err.message : '저장 중 오류가 발생했습니다.',
        'error',
      );
    }
  };

  const handleResetAll = async () => {
    if (
      !window.confirm(
        '저장된 모든 수정 내역을 초기 기본 데이터로 되돌리시겠습니까?',
      )
    ) {
      return;
    }
    await runSave(
      () => resetContent(),
      '모든 콘텐츠가 초기 기본값으로 복원되었습니다.',
    );
  };

  const activeMeta = NAV_ITEMS.find((item) => item.id === activeTab) ?? NAV_ITEMS[0];
  const updatedTime = new Date(content.updatedAt).toLocaleString('ko-KR', {
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <div className="flex min-h-screen bg-kl-surface text-kl-ink">
      {/* Mobile Sidebar Backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-kl-navy-deep/70 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Left Sidebar Navigation */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col bg-kl-navy-deep text-white transition-transform duration-200 lg:static lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex h-1.5 w-full">
          <div className="w-2/3 bg-kl-red" />
          <div className="w-1/3 bg-kl-blue" />
        </div>

        {/* Brand Header */}
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-5">
          <div className="flex items-center gap-3">
            <BrandEmblem className="h-9 w-9 shrink-0" />
            <div>
              <div className="font-display text-xl font-extrabold tracking-wider text-white">
                ADMIN PORTAL
              </div>
              <div className="font-mono-num text-[10px] tracking-widest text-kl-blue-light">
                DYNAMIC PITCH CMS
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            aria-label="사이드바 닫기"
            className="p-1 text-white/70 hover:text-white lg:hidden"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Navigation Menu */}
        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-5" aria-label="관리자 메뉴">
          <div className="px-3 pb-2 font-mono-num text-[10px] font-bold tracking-widest text-white/45 uppercase">
            CONTENT MANAGEMENT
          </div>
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveTab(item.id);
                  setSidebarOpen(false);
                }}
                className={`group flex w-full items-center gap-3 border-l-3 px-3.5 py-3 text-left transition-colors ${
                  isActive
                    ? 'border-kl-red bg-kl-navy text-white'
                    : 'border-transparent text-white/70 hover:bg-white/5 hover:text-white'
                }`}
              >
                <Icon
                  className={`h-4 w-4 shrink-0 ${
                    isActive ? 'text-kl-red' : 'text-white/50 group-hover:text-kl-blue-light'
                  }`}
                />
                <div className="min-w-0">
                  <div className="truncate text-sm font-bold">{item.label}</div>
                  <div className="font-mono-num text-[10px] tracking-wider text-white/45">
                    {item.sublabel}
                  </div>
                </div>
              </button>
            );
          })}
        </nav>

        {/* Architecture Readiness Status Card */}
        <div className="border-t border-white/10 bg-kl-navy/60 p-4">
          <div className="font-mono-num text-[10px] font-bold tracking-widest text-white/50 uppercase">
            ADAPTER STATUS
          </div>
          <div className="mt-2.5 space-y-2 text-[11px]">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-white/80">
                <Database className="h-3.5 w-3.5 text-kl-blue-light" />
                DB Adapter
              </span>
              <span className="bg-kl-blue/25 px-1.5 py-0.5 font-mono-num text-[10px] font-bold text-kl-blue-light">
                {providerName === 'FIREBASE_FIRESTORE' ? 'FIRESTORE' : 'LOCAL · READY'}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-white/80">
                <Cloud className="h-3.5 w-3.5 text-kl-red" />
                Media CDN
              </span>
              <span className="bg-kl-red/20 px-1.5 py-0.5 font-mono-num text-[10px] font-bold text-red-200">
                {mediaService.providerName === 'CLOUDINARY'
                  ? 'CLOUDINARY'
                  : 'LOCAL · READY'}
              </span>
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between gap-2 border-t border-white/10 pt-3 text-xs">
            <div className="flex min-w-0 items-center gap-2.5">
              {user.photoUrl && (
                <img
                  src={user.photoUrl}
                  alt={user.name}
                  referrerPolicy="no-referrer"
                  className="h-8 w-8 shrink-0 rounded-full border border-white/20 object-cover"
                />
              )}
              <div className="min-w-0">
                <div className="truncate font-bold text-white">{user.name}</div>
                <div className="truncate font-mono-num text-[10px] text-white/55">
                  {user.email}
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={onLogout}
              title="로그아웃"
              className="flex h-8 w-8 shrink-0 items-center justify-center border border-white/15 bg-white/5 text-white/80 transition-colors hover:border-kl-red hover:bg-kl-red hover:text-white"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Dashboard Header */}
        <header className="sticky top-0 z-30 border-b border-kl-border bg-white shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setSidebarOpen(true)}
                aria-label="사이드바 열기"
                className="inline-flex h-9 w-9 items-center justify-center border border-kl-border bg-kl-surface text-kl-navy lg:hidden"
              >
                <Menu className="h-5 w-5" />
              </button>
              <div>
                <div className="flex items-center gap-2">
                  <span className="h-3 w-1 -skew-x-12 bg-kl-red" />
                  <span className="font-mono-num text-[10px] font-bold tracking-widest text-kl-blue uppercase">
                    {activeMeta.sublabel}
                  </span>
                </div>
                <h1 className="font-display text-2xl font-extrabold tracking-wide text-kl-navy">
                  {activeMeta.label}
                </h1>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleResetAll}
                disabled={saving}
                className="inline-flex items-center gap-1.5 border border-kl-border bg-kl-surface px-3.5 py-2 font-display text-xs font-bold tracking-wider text-kl-navy uppercase transition-colors hover:border-kl-navy hover:bg-white disabled:opacity-50"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                초기화
              </button>
              <button
                type="button"
                onClick={onBackToSite}
                className="inline-flex items-center gap-1.5 bg-kl-navy px-4 py-2 font-display text-xs font-bold tracking-widest text-white uppercase transition-colors hover:bg-kl-blue"
              >
                사이트 보기
                <ExternalLink className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={onLogout}
                className="inline-flex items-center gap-1.5 border border-kl-red/40 bg-kl-red/5 px-3.5 py-2 font-display text-xs font-bold tracking-wider text-kl-red uppercase transition-colors hover:bg-kl-red hover:text-white"
              >
                <LogOut className="h-3.5 w-3.5" />
                로그아웃
              </button>
            </div>
          </div>
        </header>

        {/* Dashboard Body */}
        <main className="mx-auto w-full max-w-7xl flex-1 space-y-6 px-4 py-6 sm:px-6 lg:px-8">
          {/* Save / Error Toast */}
          {toast && (
            <div
              role="status"
              aria-live="polite"
              className={`flex items-center gap-2.5 border-l-4 px-4 py-3 text-sm font-semibold text-white shadow-md ${
                toast.type === 'error'
                  ? 'border-kl-red bg-kl-red-deep'
                  : 'border-kl-blue bg-kl-navy'
              }`}
            >
              {toast.type === 'error' ? (
                <AlertCircle className="h-4 w-4 shrink-0 text-red-200" />
              ) : (
                <CheckCircle2 className="h-4 w-4 shrink-0 text-kl-blue-light" />
              )}
              <span>{toast.message}</span>
            </div>
          )}

          {/* Overview KPI Strip */}
          <section
            aria-label="대시보드 요약 지표"
            className="grid grid-cols-2 gap-3 sm:grid-cols-4"
          >
            <div className="border border-kl-border bg-white p-4 shadow-xs">
              <div className="font-mono-num text-[10px] font-bold tracking-widest text-kl-muted uppercase">
                PROJECTS
              </div>
              <div className="mt-1 flex items-baseline justify-between">
                <span className="font-display text-3xl font-extrabold text-kl-navy">
                  {String(content.projects.length).padStart(2, '0')}
                </span>
                <span className="font-mono-num text-[10px] text-kl-red">
                  CARDS
                </span>
              </div>
            </div>

            <div className="border border-kl-border bg-white p-4 shadow-xs">
              <div className="font-mono-num text-[10px] font-bold tracking-widest text-kl-muted uppercase">
                HIGHLIGHTS
              </div>
              <div className="mt-1 flex items-baseline justify-between">
                <span className="font-display text-3xl font-extrabold text-kl-navy">
                  {String(content.matchHighlights.length).padStart(2, '0')}
                </span>
                <span className="font-mono-num text-[10px] text-kl-blue">
                  STRIP
                </span>
              </div>
            </div>

            <div className="border border-kl-border bg-white p-4 shadow-xs">
              <div className="font-mono-num text-[10px] font-bold tracking-widest text-kl-muted uppercase">
                TECH SKILLS
              </div>
              <div className="mt-1 flex items-baseline justify-between">
                <span className="font-display text-3xl font-extrabold text-kl-navy">
                  {String(content.skills.length).padStart(2, '0')}
                </span>
                <span className="font-mono-num text-[10px] text-kl-blue">
                  PORTAL
                </span>
              </div>
            </div>

            <div className="border border-kl-border bg-kl-navy p-4 text-white shadow-xs">
              <div className="font-mono-num text-[10px] font-bold tracking-widest text-white/60 uppercase">
                {providerName === 'FIREBASE_FIRESTORE'
                  ? 'LAST SYNC (FIRESTORE)'
                  : 'LAST SYNC (LOCAL)'}
              </div>
              <div className="mt-1.5 font-mono-num text-sm font-bold text-kl-blue-light">
                {updatedTime}
              </div>
              <div className="mt-0.5 text-[10px] text-white/60">
                {providerName === 'FIREBASE_FIRESTORE'
                  ? 'Firebase Firestore & Cloudinary 연동됨'
                  : 'Firestore / Cloudinary 분리 구조 적용됨'}
              </div>
            </div>
          </section>

          {/* Active Section Editor */}
          {activeTab === 'profile' && (
            <ProfileEditor
              profile={content.profile}
              saving={saving}
              onSave={async (nextProfile) => {
                await runSave(
                  () => saveContent({ ...content, profile: nextProfile }),
                  '프로필 텍스트 및 이미지가 저장되었습니다.',
                );
              }}
            />
          )}

          {activeTab === 'projects' && (
            <ProjectsEditor
              projects={content.projects}
              saving={saving}
              onSave={async (nextProjects) => {
                await runSave(
                  () => saveContent({ ...content, projects: nextProjects }),
                  '프로젝트 카드가 저장되었습니다.',
                );
              }}
            />
          )}

          {activeTab === 'stats' && (
            <SeasonStatsEditor
              stats={content.seasonStats}
              saving={saving}
              onSave={async (nextStats) => {
                await runSave(
                  () => saveContent({ ...content, seasonStats: nextStats }),
                  '시즌 스탯 KPI 카드가 저장되었습니다.',
                );
              }}
            />
          )}

          {activeTab === 'highlights' && (
            <HighlightsEditor
              highlights={content.matchHighlights}
              saving={saving}
              onSave={async (nextHighlights) => {
                await runSave(
                  () =>
                    saveContent({
                      ...content,
                      matchHighlights: nextHighlights,
                    }),
                  '하이라이트 카드가 저장되었습니다.',
                );
              }}
            />
          )}

          {activeTab === 'skills' && (
            <SkillsEditor
              skills={content.skills}
              saving={saving}
              onSave={async (nextSkills) => {
                await runSave(
                  () => saveContent({ ...content, skills: nextSkills }),
                  '기술 스택 순위표가 저장되었습니다.',
                );
              }}
            />
          )}

          {activeTab === 'career' && (
            <CareerEditor
              careerHistory={content.careerHistory}
              saving={saving}
              onSave={async (nextCareer) => {
                await runSave(
                  () => saveContent({ ...content, careerHistory: nextCareer }),
                  '경력 및 수상 이력이 저장되었습니다.',
                );
              }}
            />
          )}
        </main>
      </div>
    </div>
  );
}
