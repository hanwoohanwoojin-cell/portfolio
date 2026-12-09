import { useEffect, useState, type FormEvent } from 'react';
import { Plus, RotateCcw, Save, Trash2 } from 'lucide-react';
import type {
  CareerEntry,
  MatchHighlight,
  SeasonStat,
  SkillCategory,
  SkillItem,
} from '../../../types/portfolio';

/* -------------------------------------------------------------------------- */
/* 1. Season Stats KPI Cards Editor                                           */
/* -------------------------------------------------------------------------- */
interface SeasonStatsEditorProps {
  stats: SeasonStat[];
  saving: boolean;
  onSave: (next: SeasonStat[]) => Promise<void>;
}

export function SeasonStatsEditor({
  stats,
  saving,
  onSave,
}: SeasonStatsEditorProps) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [draft, setDraft] = useState<SeasonStat | null>(stats[0] ?? null);
  const [isCreating, setIsCreating] = useState(false);

  useEffect(() => {
    if (isCreating) return;
    const item = stats[selectedIdx] ?? stats[0] ?? null;
    setDraft(item ? { ...item } : null);
  }, [stats, selectedIdx, isCreating]);

  const handleSelect = (idx: number) => {
    setIsCreating(false);
    setSelectedIdx(idx);
    setDraft({ ...stats[idx] });
  };

  const handleAdd = () => {
    setIsCreating(true);
    setDraft({
      label: 'NEW METRIC',
      value: '100',
      unit: '%',
      accent: 'red',
      subtext: '지표 설명을 입력하세요',
    });
  };

  const handleCancel = () => {
    setIsCreating(false);
    const fallback = stats[selectedIdx] ?? stats[0] ?? null;
    setDraft(fallback ? { ...fallback } : null);
  };

  const handleDelete = async (idx: number) => {
    if (!window.confirm('이 스탯 카드를 삭제하시겠습니까?')) return;
    const next = stats.filter((_, i) => i !== idx);
    setSelectedIdx(0);
    setIsCreating(false);
    await onSave(next);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!draft) return;
    const next = isCreating
      ? [...stats, draft]
      : stats.map((item, idx) => (idx === selectedIdx ? draft : item));
    await onSave(next);
    if (isCreating) {
      setSelectedIdx(next.length - 1);
      setIsCreating(false);
    }
  };

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <div className="border border-kl-border bg-white shadow-sm lg:col-span-4">
        <div className="flex items-center justify-between border-b border-kl-border bg-kl-surface/70 px-5 py-4">
          <div>
            <span className="font-mono-num text-[10px] font-bold tracking-widest text-kl-blue uppercase">
              HERO KPI CARDS ({stats.length})
            </span>
            <h3 className="font-display text-xl font-extrabold text-kl-navy">
              시즌 스탯 목록
            </h3>
          </div>
          <button
            type="button"
            onClick={handleAdd}
            className="inline-flex items-center gap-1 bg-kl-navy px-3 py-1.5 font-display text-xs font-bold tracking-wider text-white uppercase hover:bg-kl-red"
          >
            <Plus className="h-3.5 w-3.5" />
            추가
          </button>
        </div>

        <div className="divide-y divide-kl-border">
          {stats.map((stat, idx) => {
            const active = !isCreating && idx === selectedIdx;
            return (
              <button
                key={`${stat.label}-${idx}`}
                type="button"
                onClick={() => handleSelect(idx)}
                className={`flex w-full items-center justify-between p-4 text-left transition-colors ${
                  active
                    ? 'border-l-4 border-kl-red bg-kl-navy/5'
                    : 'hover:bg-kl-surface/70'
                }`}
              >
                <div className="min-w-0">
                  <div className="font-mono-num text-[10px] font-bold text-kl-muted">
                    {stat.label}
                  </div>
                  <div className="mt-0.5 truncate text-xs text-kl-ink">
                    {stat.subtext}
                  </div>
                </div>
                <div className="shrink-0 pl-3 font-display text-2xl font-extrabold text-kl-navy">
                  {stat.value}
                  <span className="ml-0.5 text-sm text-kl-red">{stat.unit}</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <div className="lg:col-span-8">
        {draft && (
          <form
            onSubmit={handleSubmit}
            className="border border-kl-border bg-white shadow-sm"
          >
            <div className="flex items-center justify-between border-b border-kl-border bg-kl-surface/70 px-6 py-4">
              <div>
                <span className="font-mono-num text-[11px] font-bold tracking-widest text-kl-blue uppercase">
                  {isCreating ? 'NEW STAT CARD' : `STAT CARD #0${selectedIdx + 1}`}
                </span>
                <h2 className="mt-0.5 font-display text-2xl font-extrabold text-kl-navy">
                  {isCreating ? '새 시즌 스탯 카드' : draft.label}
                </h2>
              </div>
              {!isCreating && (
                <button
                  type="button"
                  onClick={() => handleDelete(selectedIdx)}
                  className="inline-flex items-center gap-1.5 border border-kl-red/30 bg-kl-red/5 px-3 py-1.5 text-xs font-bold text-kl-red hover:bg-kl-red hover:text-white"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  삭제
                </button>
              )}
            </div>

            <div className="grid gap-4 p-6 sm:grid-cols-2">
              <div>
                <label className="block font-display text-xs font-bold tracking-widest text-kl-navy uppercase">
                  라벨 (LABEL)
                </label>
                <input
                  type="text"
                  required
                  value={draft.label}
                  onChange={(e) => setDraft({ ...draft, label: e.target.value })}
                  className="mt-1.5 w-full border border-kl-border bg-kl-surface/60 px-3.5 py-2.5 text-sm focus:border-kl-navy focus:bg-white"
                />
              </div>
              <div>
                <label className="block font-display text-xs font-bold tracking-widest text-kl-navy uppercase">
                  강조 컬러 (ACCENT)
                </label>
                <select
                  value={draft.accent}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      accent: e.target.value as 'red' | 'blue' | 'navy',
                    })
                  }
                  className="mt-1.5 w-full border border-kl-border bg-kl-surface/60 px-3.5 py-2.5 text-sm focus:border-kl-navy focus:bg-white"
                >
                  <option value="red">RED</option>
                  <option value="blue">BLUE</option>
                  <option value="navy">NAVY</option>
                </select>
              </div>
              <div>
                <label className="block font-display text-xs font-bold tracking-widest text-kl-navy uppercase">
                  수치 (VALUE)
                </label>
                <input
                  type="text"
                  required
                  value={draft.value}
                  onChange={(e) => setDraft({ ...draft, value: e.target.value })}
                  className="mt-1.5 w-full border border-kl-border bg-kl-surface/60 px-3.5 py-2.5 font-mono-num text-sm focus:border-kl-navy focus:bg-white"
                />
              </div>
              <div>
                <label className="block font-display text-xs font-bold tracking-widest text-kl-navy uppercase">
                  단위 (UNIT)
                </label>
                <input
                  type="text"
                  value={draft.unit ?? ''}
                  onChange={(e) => setDraft({ ...draft, unit: e.target.value })}
                  placeholder="+, YRS, PTS 등"
                  className="mt-1.5 w-full border border-kl-border bg-kl-surface/60 px-3.5 py-2.5 font-mono-num text-sm focus:border-kl-navy focus:bg-white"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block font-display text-xs font-bold tracking-widest text-kl-navy uppercase">
                  보조 설명 (SUBTEXT)
                </label>
                <input
                  type="text"
                  value={draft.subtext}
                  onChange={(e) => setDraft({ ...draft, subtext: e.target.value })}
                  className="mt-1.5 w-full border border-kl-border bg-kl-surface/60 px-3.5 py-2.5 text-sm focus:border-kl-navy focus:bg-white"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 border-t border-kl-border bg-kl-surface/70 px-6 py-4">
              <button
                type="button"
                onClick={handleCancel}
                disabled={saving}
                className="inline-flex items-center gap-2 border border-kl-border bg-white px-5 py-2.5 font-display text-sm font-bold tracking-widest text-kl-navy uppercase hover:border-kl-navy"
              >
                <RotateCcw className="h-4 w-4" />
                취소
              </button>
              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center gap-2 bg-kl-red px-6 py-2.5 font-display text-sm font-bold tracking-widest text-white uppercase hover:bg-[#ff4234] clip-slant-button"
              >
                <Save className="h-4 w-4" />
                {saving ? '저장 중...' : '저장'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. Match Highlights Strip Editor                                           */
/* -------------------------------------------------------------------------- */
interface HighlightsEditorProps {
  highlights: MatchHighlight[];
  saving: boolean;
  onSave: (next: MatchHighlight[]) => Promise<void>;
}

export function HighlightsEditor({
  highlights,
  saving,
  onSave,
}: HighlightsEditorProps) {
  const [selectedId, setSelectedId] = useState(highlights[0]?.id ?? '');
  const [draft, setDraft] = useState<MatchHighlight | null>(highlights[0] ?? null);
  const [isCreating, setIsCreating] = useState(false);

  useEffect(() => {
    if (isCreating) return;
    const found = highlights.find((h) => h.id === selectedId) ?? highlights[0] ?? null;
    if (found) {
      setSelectedId(found.id);
      setDraft({ ...found });
    } else {
      setDraft(null);
    }
  }, [highlights, selectedId, isCreating]);

  const handleSelect = (item: MatchHighlight) => {
    setIsCreating(false);
    setSelectedId(item.id);
    setDraft({ ...item });
  };

  const handleAdd = () => {
    const fresh: MatchHighlight = {
      id: `hl-${Date.now()}`,
      round: `R.${highlights.length + 27}`,
      date: '2026.12',
      category: 'WEB APP',
      title: '새 하이라이트 성과 제목을 입력하세요',
      metricLabel: 'SCORE',
      metricValue: '99+',
      status: 'LIVE',
    };
    setIsCreating(true);
    setSelectedId(fresh.id);
    setDraft(fresh);
  };

  const handleCancel = () => {
    setIsCreating(false);
    const found = highlights.find((h) => h.id === selectedId) ?? highlights[0] ?? null;
    setDraft(found ? { ...found } : null);
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('이 하이라이트 카드를 삭제하시겠습니까?')) return;
    setIsCreating(false);
    await onSave(highlights.filter((h) => h.id !== id));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!draft) return;
    const next = isCreating
      ? [...highlights, draft]
      : highlights.map((h) => (h.id === draft.id ? draft : h));
    await onSave(next);
    setIsCreating(false);
    setSelectedId(draft.id);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <div className="border border-kl-border bg-white shadow-sm lg:col-span-4">
        <div className="flex items-center justify-between border-b border-kl-border bg-kl-surface/70 px-5 py-4">
          <div>
            <span className="font-mono-num text-[10px] font-bold tracking-widest text-kl-blue uppercase">
              HIGHLIGHT CARDS ({highlights.length})
            </span>
            <h3 className="font-display text-xl font-extrabold text-kl-navy">
              하이라이트 목록
            </h3>
          </div>
          <button
            type="button"
            onClick={handleAdd}
            className="inline-flex items-center gap-1 bg-kl-navy px-3 py-1.5 font-display text-xs font-bold tracking-wider text-white uppercase hover:bg-kl-red"
          >
            <Plus className="h-3.5 w-3.5" />
            추가
          </button>
        </div>

        <div className="divide-y divide-kl-border">
          {highlights.map((item) => {
            const active = !isCreating && item.id === selectedId;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item)}
                className={`w-full p-4 text-left transition-colors ${
                  active
                    ? 'border-l-4 border-kl-red bg-kl-navy/5'
                    : 'hover:bg-kl-surface/70'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-display text-xs font-extrabold text-kl-navy">
                    {item.round} · {item.date}
                  </span>
                  <span className="bg-kl-navy px-1.5 py-0.5 font-mono-num text-[9px] font-bold text-white">
                    {item.status}
                  </span>
                </div>
                <p className="mt-1 line-clamp-2 text-xs font-semibold text-kl-ink">
                  {item.title}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      <div className="lg:col-span-8">
        {draft && (
          <form
            onSubmit={handleSubmit}
            className="border border-kl-border bg-white shadow-sm"
          >
            <div className="flex items-center justify-between border-b border-kl-border bg-kl-surface/70 px-6 py-4">
              <div>
                <span className="font-mono-num text-[11px] font-bold tracking-widest text-kl-blue uppercase">
                  {isCreating ? 'NEW HIGHLIGHT' : `HIGHLIGHT · ${draft.round}`}
                </span>
                <h2 className="mt-0.5 font-display text-2xl font-extrabold text-kl-navy">
                  하이라이트 카드 수정
                </h2>
              </div>
              {!isCreating && (
                <button
                  type="button"
                  onClick={() => handleDelete(draft.id)}
                  className="inline-flex items-center gap-1.5 border border-kl-red/30 bg-kl-red/5 px-3 py-1.5 text-xs font-bold text-kl-red hover:bg-kl-red hover:text-white"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  삭제
                </button>
              )}
            </div>

            <div className="grid gap-4 p-6 sm:grid-cols-2">
              <div>
                <label className="block font-display text-xs font-bold tracking-widest text-kl-navy uppercase">
                  라운드 태그 (ROUND)
                </label>
                <input
                  type="text"
                  value={draft.round}
                  onChange={(e) => setDraft({ ...draft, round: e.target.value })}
                  className="mt-1.5 w-full border border-kl-border bg-kl-surface/60 px-3.5 py-2.5 font-mono-num text-sm focus:border-kl-navy focus:bg-white"
                />
              </div>
              <div>
                <label className="block font-display text-xs font-bold tracking-widest text-kl-navy uppercase">
                  날짜 (DATE)
                </label>
                <input
                  type="text"
                  value={draft.date}
                  onChange={(e) => setDraft({ ...draft, date: e.target.value })}
                  className="mt-1.5 w-full border border-kl-border bg-kl-surface/60 px-3.5 py-2.5 font-mono-num text-sm focus:border-kl-navy focus:bg-white"
                />
              </div>
              <div>
                <label className="block font-display text-xs font-bold tracking-widest text-kl-navy uppercase">
                  카테고리
                </label>
                <input
                  type="text"
                  value={draft.category}
                  onChange={(e) => setDraft({ ...draft, category: e.target.value })}
                  className="mt-1.5 w-full border border-kl-border bg-kl-surface/60 px-3.5 py-2.5 text-sm focus:border-kl-navy focus:bg-white"
                />
              </div>
              <div>
                <label className="block font-display text-xs font-bold tracking-widest text-kl-navy uppercase">
                  상태 배지 (STATUS)
                </label>
                <select
                  value={draft.status}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      status: e.target.value as 'LIVE' | 'SHIPPED' | 'AWARD',
                    })
                  }
                  className="mt-1.5 w-full border border-kl-border bg-kl-surface/60 px-3.5 py-2.5 text-sm focus:border-kl-navy focus:bg-white"
                >
                  <option value="LIVE">LIVE</option>
                  <option value="SHIPPED">SHIPPED</option>
                  <option value="AWARD">AWARD</option>
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="block font-display text-xs font-bold tracking-widest text-kl-navy uppercase">
                  제목 *
                </label>
                <input
                  type="text"
                  required
                  value={draft.title}
                  onChange={(e) => setDraft({ ...draft, title: e.target.value })}
                  className="mt-1.5 w-full border border-kl-border bg-kl-surface/60 px-3.5 py-2.5 text-sm focus:border-kl-navy focus:bg-white"
                />
              </div>
              <div>
                <label className="block font-display text-xs font-bold tracking-widest text-kl-navy uppercase">
                  지표 라벨
                </label>
                <input
                  type="text"
                  value={draft.metricLabel}
                  onChange={(e) => setDraft({ ...draft, metricLabel: e.target.value })}
                  className="mt-1.5 w-full border border-kl-border bg-kl-surface/60 px-3.5 py-2.5 font-mono-num text-sm focus:border-kl-navy focus:bg-white"
                />
              </div>
              <div>
                <label className="block font-display text-xs font-bold tracking-widest text-kl-navy uppercase">
                  지표 값
                </label>
                <input
                  type="text"
                  value={draft.metricValue}
                  onChange={(e) => setDraft({ ...draft, metricValue: e.target.value })}
                  className="mt-1.5 w-full border border-kl-border bg-kl-surface/60 px-3.5 py-2.5 font-mono-num text-sm focus:border-kl-navy focus:bg-white"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 border-t border-kl-border bg-kl-surface/70 px-6 py-4">
              <button
                type="button"
                onClick={handleCancel}
                disabled={saving}
                className="inline-flex items-center gap-2 border border-kl-border bg-white px-5 py-2.5 font-display text-sm font-bold tracking-widest text-kl-navy uppercase hover:border-kl-navy"
              >
                <RotateCcw className="h-4 w-4" />
                취소
              </button>
              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center gap-2 bg-kl-red px-6 py-2.5 font-display text-sm font-bold tracking-widest text-white uppercase hover:bg-[#ff4234] clip-slant-button"
              >
                <Save className="h-4 w-4" />
                {saving ? '저장 중...' : '저장'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. Skills Standings Editor                                                 */
/* -------------------------------------------------------------------------- */
interface SkillsEditorProps {
  skills: SkillItem[];
  saving: boolean;
  onSave: (next: SkillItem[]) => Promise<void>;
}

const SKILL_CATEGORIES: SkillCategory[] = [
  'FRONTEND',
  'BACKEND & DB',
  'TOOLS & DEVOPS',
];

export function SkillsEditor({ skills, saving, onSave }: SkillsEditorProps) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [draft, setDraft] = useState<SkillItem | null>(skills[0] ?? null);
  const [isCreating, setIsCreating] = useState(false);

  useEffect(() => {
    if (isCreating) return;
    const found = skills[selectedIdx] ?? skills[0] ?? null;
    setDraft(found ? { ...found } : null);
  }, [skills, selectedIdx, isCreating]);

  const handleSelect = (idx: number) => {
    setIsCreating(false);
    setSelectedIdx(idx);
    setDraft({ ...skills[idx] });
  };

  const handleAdd = () => {
    setIsCreating(true);
    setDraft({
      rank: skills.length + 1,
      name: 'New Skill / Framework',
      category: 'FRONTEND',
      level: 85,
      years: '2.0 YRS',
      projectsCount: 5,
      note: '실무 활용 내용을 입력하세요',
    });
  };

  const handleCancel = () => {
    setIsCreating(false);
    const found = skills[selectedIdx] ?? skills[0] ?? null;
    setDraft(found ? { ...found } : null);
  };

  const handleDelete = async (idx: number) => {
    if (!window.confirm('이 기술 스택 항목을 삭제하시겠습니까?')) return;
    const next = skills
      .filter((_, i) => i !== idx)
      .map((item, i) => ({ ...item, rank: i + 1 }));
    setSelectedIdx(0);
    setIsCreating(false);
    await onSave(next);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!draft) return;
    const next = isCreating
      ? [...skills, { ...draft, rank: skills.length + 1 }]
      : skills.map((item, idx) => (idx === selectedIdx ? draft : item));
    await onSave(next);
    if (isCreating) {
      setSelectedIdx(next.length - 1);
      setIsCreating(false);
    }
  };

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <div className="border border-kl-border bg-white shadow-sm lg:col-span-4">
        <div className="flex items-center justify-between border-b border-kl-border bg-kl-surface/70 px-5 py-4">
          <div>
            <span className="font-mono-num text-[10px] font-bold tracking-widest text-kl-blue uppercase">
              DATA PORTAL ({skills.length})
            </span>
            <h3 className="font-display text-xl font-extrabold text-kl-navy">
              기술 스택 목록
            </h3>
          </div>
          <button
            type="button"
            onClick={handleAdd}
            className="inline-flex items-center gap-1 bg-kl-navy px-3 py-1.5 font-display text-xs font-bold tracking-wider text-white uppercase hover:bg-kl-red"
          >
            <Plus className="h-3.5 w-3.5" />
            추가
          </button>
        </div>

        <div className="max-h-[540px] divide-y divide-kl-border overflow-y-auto">
          {skills.map((skill, idx) => {
            const active = !isCreating && idx === selectedIdx;
            return (
              <button
                key={`${skill.name}-${idx}`}
                type="button"
                onClick={() => handleSelect(idx)}
                className={`flex w-full items-center justify-between gap-3 p-4 text-left transition-colors ${
                  active
                    ? 'border-l-4 border-kl-red bg-kl-navy/5'
                    : 'hover:bg-kl-surface/70'
                }`}
              >
                <div className="min-w-0">
                  <div className="truncate text-sm font-bold text-kl-navy">
                    {skill.name}
                  </div>
                  <div className="mt-0.5 font-mono-num text-[10px] text-kl-muted">
                    {skill.category} · {skill.years}
                  </div>
                </div>
                <span className="shrink-0 font-display text-xl font-extrabold text-kl-red">
                  {skill.level}%
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="lg:col-span-8">
        {draft && (
          <form
            onSubmit={handleSubmit}
            className="border border-kl-border bg-white shadow-sm"
          >
            <div className="flex items-center justify-between border-b border-kl-border bg-kl-surface/70 px-6 py-4">
              <div>
                <span className="font-mono-num text-[11px] font-bold tracking-widest text-kl-blue uppercase">
                  {isCreating ? 'NEW SKILL' : `RANK #${String(selectedIdx + 1).padStart(2, '0')}`}
                </span>
                <h2 className="mt-0.5 font-display text-2xl font-extrabold text-kl-navy">
                  {isCreating ? '새 기술 스택 추가' : draft.name}
                </h2>
              </div>
              {!isCreating && (
                <button
                  type="button"
                  onClick={() => handleDelete(selectedIdx)}
                  className="inline-flex items-center gap-1.5 border border-kl-red/30 bg-kl-red/5 px-3 py-1.5 text-xs font-bold text-kl-red hover:bg-kl-red hover:text-white"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  삭제
                </button>
              )}
            </div>

            <div className="grid gap-4 p-6 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="block font-display text-xs font-bold tracking-widest text-kl-navy uppercase">
                  기술명 (SKILL NAME) *
                </label>
                <input
                  type="text"
                  required
                  value={draft.name}
                  onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                  className="mt-1.5 w-full border border-kl-border bg-kl-surface/60 px-3.5 py-2.5 text-sm focus:border-kl-navy focus:bg-white"
                />
              </div>
              <div>
                <label className="block font-display text-xs font-bold tracking-widest text-kl-navy uppercase">
                  카테고리
                </label>
                <select
                  value={draft.category}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      category: e.target.value as SkillCategory,
                    })
                  }
                  className="mt-1.5 w-full border border-kl-border bg-kl-surface/60 px-3.5 py-2.5 text-sm focus:border-kl-navy focus:bg-white"
                >
                  {SKILL_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block font-display text-xs font-bold tracking-widest text-kl-navy uppercase">
                  경력 기간 (EXP)
                </label>
                <input
                  type="text"
                  value={draft.years}
                  onChange={(e) => setDraft({ ...draft, years: e.target.value })}
                  className="mt-1.5 w-full border border-kl-border bg-kl-surface/60 px-3.5 py-2.5 font-mono-num text-sm focus:border-kl-navy focus:bg-white"
                />
              </div>
              <div>
                <label className="block font-display text-xs font-bold tracking-widest text-kl-navy uppercase">
                  투입 프로젝트 수 (PROJ)
                </label>
                <input
                  type="number"
                  min={0}
                  value={draft.projectsCount}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      projectsCount: Number(e.target.value) || 0,
                    })
                  }
                  className="mt-1.5 w-full border border-kl-border bg-kl-surface/60 px-3.5 py-2.5 font-mono-num text-sm focus:border-kl-navy focus:bg-white"
                />
              </div>
              <div>
                <label className="block font-display text-xs font-bold tracking-widest text-kl-navy uppercase">
                  숙련도 ({draft.level}%)
                </label>
                <input
                  type="range"
                  min={10}
                  max={100}
                  value={draft.level}
                  onChange={(e) =>
                    setDraft({ ...draft, level: Number(e.target.value) })
                  }
                  className="mt-3.5 w-full accent-kl-red"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block font-display text-xs font-bold tracking-widest text-kl-navy uppercase">
                  상세 메모 (NOTE)
                </label>
                <input
                  type="text"
                  value={draft.note}
                  onChange={(e) => setDraft({ ...draft, note: e.target.value })}
                  className="mt-1.5 w-full border border-kl-border bg-kl-surface/60 px-3.5 py-2.5 text-sm focus:border-kl-navy focus:bg-white"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 border-t border-kl-border bg-kl-surface/70 px-6 py-4">
              <button
                type="button"
                onClick={handleCancel}
                disabled={saving}
                className="inline-flex items-center gap-2 border border-kl-border bg-white px-5 py-2.5 font-display text-sm font-bold tracking-widest text-kl-navy uppercase hover:border-kl-navy"
              >
                <RotateCcw className="h-4 w-4" />
                취소
              </button>
              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center gap-2 bg-kl-red px-6 py-2.5 font-display text-sm font-bold tracking-widest text-white uppercase hover:bg-[#ff4234] clip-slant-button"
              >
                <Save className="h-4 w-4" />
                {saving ? '저장 중...' : '저장'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. Career & Awards Timeline Editor                                         */
/* -------------------------------------------------------------------------- */
interface CareerEditorProps {
  careerHistory: CareerEntry[];
  saving: boolean;
  onSave: (next: CareerEntry[]) => Promise<void>;
}

export function CareerEditor({
  careerHistory,
  saving,
  onSave,
}: CareerEditorProps) {
  const [selectedId, setSelectedId] = useState(careerHistory[0]?.id ?? '');
  const [draft, setDraft] = useState<CareerEntry | null>(careerHistory[0] ?? null);
  const [achievementsText, setAchievementsText] = useState('');
  const [isCreating, setIsCreating] = useState(false);

  useEffect(() => {
    if (isCreating) return;
    const found =
      careerHistory.find((c) => c.id === selectedId) ?? careerHistory[0] ?? null;
    if (found) {
      setSelectedId(found.id);
      setDraft({ ...found });
      setAchievementsText(found.achievements.join('\n'));
    } else {
      setDraft(null);
    }
  }, [careerHistory, selectedId, isCreating]);

  const handleSelect = (entry: CareerEntry) => {
    setIsCreating(false);
    setSelectedId(entry.id);
    setDraft({ ...entry });
    setAchievementsText(entry.achievements.join('\n'));
  };

  const handleAdd = () => {
    const fresh: CareerEntry = {
      id: `career-${Date.now()}`,
      season: '2026 - PRESENT',
      organization: 'NEW ORGANIZATION',
      role: 'Frontend Engineer',
      type: 'EXPERIENCE',
      location: 'Seoul, KR',
      summary: '역할 및 주요 담당 업무를 입력하세요.',
      achievements: ['주요 성과 항목을 입력하세요.'],
    };
    setIsCreating(true);
    setSelectedId(fresh.id);
    setDraft(fresh);
    setAchievementsText(fresh.achievements.join('\n'));
  };

  const handleCancel = () => {
    setIsCreating(false);
    const found =
      careerHistory.find((c) => c.id === selectedId) ?? careerHistory[0] ?? null;
    if (found) {
      handleSelect(found);
    } else {
      setDraft(null);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('이 경력/수상 항목을 삭제하시겠습니까?')) return;
    setIsCreating(false);
    await onSave(careerHistory.filter((c) => c.id !== id));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!draft) return;

    const prepared: CareerEntry = {
      ...draft,
      achievements: achievementsText
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean),
    };

    const next = isCreating
      ? [prepared, ...careerHistory]
      : careerHistory.map((item) => (item.id === prepared.id ? prepared : item));

    await onSave(next);
    setIsCreating(false);
    setSelectedId(prepared.id);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <div className="border border-kl-border bg-white shadow-sm lg:col-span-4">
        <div className="flex items-center justify-between border-b border-kl-border bg-kl-surface/70 px-5 py-4">
          <div>
            <span className="font-mono-num text-[10px] font-bold tracking-widest text-kl-blue uppercase">
              TIMELINE CARDS ({careerHistory.length})
            </span>
            <h3 className="font-display text-xl font-extrabold text-kl-navy">
              경력 및 수상 목록
            </h3>
          </div>
          <button
            type="button"
            onClick={handleAdd}
            className="inline-flex items-center gap-1 bg-kl-navy px-3 py-1.5 font-display text-xs font-bold tracking-wider text-white uppercase hover:bg-kl-red"
          >
            <Plus className="h-3.5 w-3.5" />
            추가
          </button>
        </div>

        <div className="divide-y divide-kl-border">
          {careerHistory.map((entry) => {
            const active = !isCreating && entry.id === selectedId;
            return (
              <button
                key={entry.id}
                type="button"
                onClick={() => handleSelect(entry)}
                className={`w-full p-4 text-left transition-colors ${
                  active
                    ? 'border-l-4 border-kl-red bg-kl-navy/5'
                    : 'hover:bg-kl-surface/70'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="bg-kl-navy px-1.5 py-0.5 font-mono-num text-[9px] font-bold text-white">
                    {entry.type}
                  </span>
                  <span className="font-mono-num text-[10px] text-kl-muted">
                    {entry.season}
                  </span>
                </div>
                <div className="mt-1 truncate font-display text-base font-bold text-kl-navy">
                  {entry.organization}
                </div>
                <div className="truncate text-xs text-kl-muted">{entry.role}</div>
              </button>
            );
          })}
        </div>
      </div>

      <div className="lg:col-span-8">
        {draft && (
          <form
            onSubmit={handleSubmit}
            className="border border-kl-border bg-white shadow-sm"
          >
            <div className="flex items-center justify-between border-b border-kl-border bg-kl-surface/70 px-6 py-4">
              <div>
                <span className="font-mono-num text-[11px] font-bold tracking-widest text-kl-blue uppercase">
                  {isCreating ? 'NEW TIMELINE ENTRY' : `EDITING · ${draft.type}`}
                </span>
                <h2 className="mt-0.5 font-display text-2xl font-extrabold text-kl-navy">
                  {isCreating ? '새 경력/수상 추가' : draft.organization}
                </h2>
              </div>
              {!isCreating && (
                <button
                  type="button"
                  onClick={() => handleDelete(draft.id)}
                  className="inline-flex items-center gap-1.5 border border-kl-red/30 bg-kl-red/5 px-3 py-1.5 text-xs font-bold text-kl-red hover:bg-kl-red hover:text-white"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  삭제
                </button>
              )}
            </div>

            <div className="grid gap-4 p-6 sm:grid-cols-2">
              <div>
                <label className="block font-display text-xs font-bold tracking-widest text-kl-navy uppercase">
                  유형 (TYPE)
                </label>
                <select
                  value={draft.type}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      type: e.target.value as 'EXPERIENCE' | 'EDUCATION' | 'AWARD',
                    })
                  }
                  className="mt-1.5 w-full border border-kl-border bg-kl-surface/60 px-3.5 py-2.5 text-sm focus:border-kl-navy focus:bg-white"
                >
                  <option value="EXPERIENCE">EXPERIENCE</option>
                  <option value="AWARD">AWARD</option>
                  <option value="EDUCATION">EDUCATION</option>
                </select>
              </div>
              <div>
                <label className="block font-display text-xs font-bold tracking-widest text-kl-navy uppercase">
                  기간 / 시즌
                </label>
                <input
                  type="text"
                  value={draft.season}
                  onChange={(e) => setDraft({ ...draft, season: e.target.value })}
                  className="mt-1.5 w-full border border-kl-border bg-kl-surface/60 px-3.5 py-2.5 font-mono-num text-sm focus:border-kl-navy focus:bg-white"
                />
              </div>
              <div>
                <label className="block font-display text-xs font-bold tracking-widest text-kl-navy uppercase">
                  기관 / 회사명 *
                </label>
                <input
                  type="text"
                  required
                  value={draft.organization}
                  onChange={(e) =>
                    setDraft({ ...draft, organization: e.target.value })
                  }
                  className="mt-1.5 w-full border border-kl-border bg-kl-surface/60 px-3.5 py-2.5 text-sm focus:border-kl-navy focus:bg-white"
                />
              </div>
              <div>
                <label className="block font-display text-xs font-bold tracking-widest text-kl-navy uppercase">
                  직책 / 수상명 / 전공
                </label>
                <input
                  type="text"
                  value={draft.role}
                  onChange={(e) => setDraft({ ...draft, role: e.target.value })}
                  className="mt-1.5 w-full border border-kl-border bg-kl-surface/60 px-3.5 py-2.5 text-sm focus:border-kl-navy focus:bg-white"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block font-display text-xs font-bold tracking-widest text-kl-navy uppercase">
                  위치 (LOCATION)
                </label>
                <input
                  type="text"
                  value={draft.location}
                  onChange={(e) => setDraft({ ...draft, location: e.target.value })}
                  className="mt-1.5 w-full border border-kl-border bg-kl-surface/60 px-3.5 py-2.5 text-sm focus:border-kl-navy focus:bg-white"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block font-display text-xs font-bold tracking-widest text-kl-navy uppercase">
                  요약 설명 (SUMMARY)
                </label>
                <textarea
                  rows={2}
                  value={draft.summary}
                  onChange={(e) => setDraft({ ...draft, summary: e.target.value })}
                  className="mt-1.5 w-full border border-kl-border bg-kl-surface/60 px-3.5 py-2.5 text-sm focus:border-kl-navy focus:bg-white"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block font-display text-xs font-bold tracking-widest text-kl-navy uppercase">
                  세부 성과 (줄바꿈으로 구분)
                </label>
                <textarea
                  rows={4}
                  value={achievementsText}
                  onChange={(e) => setAchievementsText(e.target.value)}
                  className="mt-1.5 w-full border border-kl-border bg-kl-surface/60 px-3.5 py-2.5 text-sm focus:border-kl-navy focus:bg-white"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 border-t border-kl-border bg-kl-surface/70 px-6 py-4">
              <button
                type="button"
                onClick={handleCancel}
                disabled={saving}
                className="inline-flex items-center gap-2 border border-kl-border bg-white px-5 py-2.5 font-display text-sm font-bold tracking-widest text-kl-navy uppercase hover:border-kl-navy"
              >
                <RotateCcw className="h-4 w-4" />
                취소
              </button>
              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center gap-2 bg-kl-red px-6 py-2.5 font-display text-sm font-bold tracking-widest text-white uppercase hover:bg-[#ff4234] clip-slant-button"
              >
                <Save className="h-4 w-4" />
                {saving ? '저장 중...' : '저장'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
