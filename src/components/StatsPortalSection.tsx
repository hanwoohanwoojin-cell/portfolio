import { useState } from 'react';
import { BarChart3, ShieldCheck, Zap } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import type { SkillCategory } from '../types/portfolio';

type FilterTab = 'ALL' | SkillCategory;

const SKILL_TABS: FilterTab[] = ['ALL', 'FRONTEND', 'BACKEND & DB', 'TOOLS & DEVOPS'];

export function StatsPortalSection() {
  const {
    content: { skills: SKILLS },
  } = usePortfolio();
  const [activeTab, setActiveTab] = useState<FilterTab>('ALL');

  const filteredSkills =
    activeTab === 'ALL'
      ? SKILLS
      : SKILLS.filter((skill) => skill.category === activeTab);

  return (
    <section
      id="stats"
      className="relative scroll-mt-24 overflow-hidden bg-kl-navy py-20 text-white pitch-bg-grid lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header Row */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="inline-flex items-center gap-2">
              <span className="h-3.5 w-1.5 -skew-x-12 bg-kl-red" />
              <span className="h-3.5 w-1 -skew-x-12 bg-kl-blue" />
              <span className="font-display text-sm font-bold tracking-[0.22em] text-kl-blue-light uppercase">
                K-STYLE DATA PORTAL
              </span>
            </div>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              기술 스택 & 역량 지표
            </h2>
            <p className="mt-2 max-w-xl text-sm text-white/70 sm:text-base">
              리그 순위표와 데이터 포털 형식으로 정리한 핵심 기술 숙련도 및 실전 투입 기록입니다.
            </p>
          </div>

          {/* Division-style Filter Tabs */}
          <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Skill Categories">
            {SKILL_TABS.map((tab) => {
              const isActive = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-2 font-display text-sm font-bold tracking-wider uppercase transition-all ${
                    isActive
                      ? 'bg-kl-red text-white shadow-md shadow-kl-red/25'
                      : 'border border-white/15 bg-white/5 text-white/75 hover:border-white/40 hover:text-white'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        {/* Top 3 Core Pillars */}
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          <div className="border border-white/10 bg-kl-navy-deep/80 p-5">
            <div className="flex items-center justify-between">
              <span className="font-mono-num text-[11px] tracking-widest text-kl-red uppercase">
                PILLAR 01
              </span>
              <Zap className="h-5 w-5 text-kl-red" />
            </div>
            <h3 className="mt-2 font-display text-xl font-bold tracking-wide text-white">
              HIGH-SPEED RENDERING
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-white/65">
              코드 스플리팅, 가상화 렌더링, Core Web Vitals 최적화로 즉각적인 반응 속도를 설계합니다.
            </p>
          </div>

          <div className="border border-white/10 bg-kl-navy-deep/80 p-5">
            <div className="flex items-center justify-between">
              <span className="font-mono-num text-[11px] tracking-widest text-kl-blue-light uppercase">
                PILLAR 02
              </span>
              <BarChart3 className="h-5 w-5 text-kl-blue-light" />
            </div>
            <h3 className="mt-2 font-display text-xl font-bold tracking-wide text-white">
              DATA-DRIVEN UI SYSTEM
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-white/65">
              복잡한 실시간 지표와 대규모 테이블을 한눈에 읽히는 스포츠 브로드캐스트 수준의 정보 위계로 정리합니다.
            </p>
          </div>

          <div className="border border-white/10 bg-kl-navy-deep/80 p-5">
            <div className="flex items-center justify-between">
              <span className="font-mono-num text-[11px] tracking-widest text-white/75 uppercase">
                PILLAR 03
              </span>
              <ShieldCheck className="h-5 w-5 text-white/80" />
            </div>
            <h3 className="mt-2 font-display text-xl font-bold tracking-wide text-white">
              BACKEND-READY ARCHITECTURE
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-white/65">
              엄격한 TypeScript 도메인 모델과 분리된 API 어댑터 레이어로 추후 백엔드 연동을 매끄럽게 지원합니다.
            </p>
          </div>
        </div>

        {/* League Standings Style Skill Matrix Table */}
        <div className="mt-8 overflow-hidden border border-white/15 bg-kl-navy-deep/90 shadow-2xl">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-kl-navy-soft/60 px-5 py-3">
            <span className="font-display text-sm font-bold tracking-[0.18em] text-white uppercase">
              TECH STACK STANDINGS · 2026
            </span>
            <div className="flex items-center gap-3">
              <span className="font-mono-num text-[10px] text-kl-blue-light sm:hidden">
                ← 좌우 스크롤 →
              </span>
              <span className="font-mono-num text-[11px] text-white/65">
                TOTAL {filteredSkills.length} SKILLS
              </span>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] text-left border-collapse">
              <thead>
                <tr className="border-b border-white/10 bg-white/[0.03] font-mono-num text-[11px] tracking-wider text-white/55 uppercase">
                  <th className="py-3.5 pl-5 pr-3 w-16">RK</th>
                  <th className="py-3.5 px-3">SKILL / STACK</th>
                  <th className="py-3.5 px-3 w-36">CATEGORY</th>
                  <th className="py-3.5 px-3 w-24 text-center">EXP</th>
                  <th className="py-3.5 px-3 w-24 text-center">PROJ</th>
                  <th className="py-3.5 pl-3 pr-5 w-64">PROFICIENCY</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 text-sm">
                {filteredSkills.map((skill, idx) => {
                  const displayRank = idx + 1;
                  const rankBarColor =
                    displayRank <= 3
                      ? 'bg-kl-red'
                      : displayRank <= 6
                        ? 'bg-kl-blue'
                        : 'bg-white/25';

                  return (
                    <tr
                      key={skill.name}
                      className="group transition-colors hover:bg-white/[0.04]"
                    >
                      <td className="relative py-4 pl-5 pr-3 font-display text-xl font-extrabold text-white">
                        <span
                          className={`absolute left-0 top-1 bottom-1 w-1 ${rankBarColor}`}
                        />
                        {String(displayRank).padStart(2, '0')}
                      </td>
                      <td className="py-4 px-3">
                        <div className="font-bold text-white">{skill.name}</div>
                        <div className="mt-0.5 text-xs text-white/55">{skill.note}</div>
                      </td>
                      <td className="py-4 px-3">
                        <span className="inline-block border border-white/15 bg-white/5 px-2 py-0.5 font-mono-num text-[10px] tracking-wider text-white/80">
                          {skill.category}
                        </span>
                      </td>
                      <td className="py-4 px-3 text-center font-mono-num text-xs text-white/80">
                        {skill.years}
                      </td>
                      <td className="py-4 px-3 text-center font-display text-lg font-bold text-white">
                        {skill.projectsCount}
                      </td>
                      <td className="py-4 pl-3 pr-5">
                        <div className="flex items-center gap-3">
                          <div
                            className="h-2 flex-1 overflow-hidden bg-white/10"
                            role="progressbar"
                            aria-label={`${skill.name} 숙련도`}
                            aria-valuenow={skill.level}
                            aria-valuemin={0}
                            aria-valuemax={100}
                          >
                            <div
                              className={`h-full transition-all duration-500 ${
                                skill.level >= 90 ? 'bg-kl-red' : 'bg-kl-blue-light'
                              }`}
                              style={{ width: `${skill.level}%` }}
                            />
                          </div>
                          <span className="w-10 text-right font-mono-num text-xs font-bold text-white">
                            {skill.level}%
                          </span>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
