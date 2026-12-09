import { useEffect, useState, type FormEvent } from 'react';
import { Image as ImageIcon, Plus, RotateCcw, Save, Star, Trash2 } from 'lucide-react';
import { ImageUploadField } from '../ImageUploadField';
import type { ProjectCategory, ProjectItem } from '../../../types/portfolio';

interface ProjectsEditorProps {
  projects: ProjectItem[];
  saving: boolean;
  onSave: (nextProjects: ProjectItem[]) => Promise<void>;
}

const PROJECT_CATEGORIES: Exclude<ProjectCategory, 'ALL'>[] = [
  'WEB APP',
  'FRONTEND',
  'DESIGN SYSTEM',
  'FULL-STACK',
];

function createNewProject(index: number): ProjectItem {
  const num = String(index + 1).padStart(2, '0');
  return {
    id: `project-${Date.now()}`,
    number: num,
    title: 'NEW PROJECT TITLE',
    subtitle: '프로젝트 한 줄 설명을 입력하세요',
    category: 'WEB APP',
    season: '2026 SEASON',
    role: 'Frontend Engineer',
    summary: '프로젝트 카드에 표시되는 요약 설명입니다.',
    description: '상세 모달에 표시되는 프로젝트 개요 및 구현 내용입니다.',
    keyMetric: {
      label: 'IMPACT',
      value: '+50%',
    },
    techStack: ['React', 'TypeScript', 'Tailwind CSS'],
    highlights: ['핵심 성과 항목을 입력하세요.'],
    themeAccent: 'blue',
    imageUrl: '',
    demoUrl: 'https://example.com',
    repoUrl: 'https://github.com/username',
    featured: false,
  };
}

export function ProjectsEditor({
  projects,
  saving,
  onSave,
}: ProjectsEditorProps) {
  const [selectedId, setSelectedId] = useState<string>(projects[0]?.id ?? '');
  const [draft, setDraft] = useState<ProjectItem | null>(projects[0] ?? null);
  const [techStackText, setTechStackText] = useState('');
  const [highlightsText, setHighlightsText] = useState('');
  const [isCreating, setIsCreating] = useState(false);

  const selectedOriginal = projects.find((p) => p.id === selectedId) ?? null;

  useEffect(() => {
    if (isCreating) return;
    const found = projects.find((p) => p.id === selectedId) ?? projects[0] ?? null;
    if (found) {
      setSelectedId(found.id);
      setDraft({ ...found, keyMetric: { ...found.keyMetric } });
      setTechStackText(found.techStack.join(', '));
      setHighlightsText(found.highlights.join('\n'));
    } else {
      setDraft(null);
    }
  }, [projects, selectedId, isCreating]);

  const handleSelect = (item: ProjectItem) => {
    setIsCreating(false);
    setSelectedId(item.id);
    setDraft({ ...item, keyMetric: { ...item.keyMetric } });
    setTechStackText(item.techStack.join(', '));
    setHighlightsText(item.highlights.join('\n'));
  };

  const handleAddNew = () => {
    const fresh = createNewProject(projects.length);
    setIsCreating(true);
    setSelectedId(fresh.id);
    setDraft(fresh);
    setTechStackText(fresh.techStack.join(', '));
    setHighlightsText(fresh.highlights.join('\n'));
  };

  const handleCancel = () => {
    if (isCreating) {
      setIsCreating(false);
      const first = projects[0];
      if (first) {
        handleSelect(first);
      } else {
        setDraft(null);
      }
      return;
    }
    if (selectedOriginal) {
      handleSelect(selectedOriginal);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('이 프로젝트 카드를 삭제하시겠습니까?')) return;
    const next = projects.filter((item) => item.id !== id);
    setIsCreating(false);
    await onSave(next);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!draft) return;

    const prepared: ProjectItem = {
      ...draft,
      techStack: techStackText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      highlights: highlightsText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
    };

    const next = isCreating
      ? [...projects, prepared]
      : projects.map((item) => (item.id === prepared.id ? prepared : item));

    await onSave(next);
    setIsCreating(false);
    setSelectedId(prepared.id);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      {/* Left Content List */}
      <div className="border border-kl-border bg-white shadow-sm lg:col-span-4">
        <div className="flex items-center justify-between border-b border-kl-border bg-kl-surface/70 px-5 py-4">
          <div>
            <span className="font-mono-num text-[10px] font-bold tracking-widest text-kl-blue uppercase">
              CONTENT LIST ({projects.length})
            </span>
            <h3 className="font-display text-xl font-extrabold text-kl-navy">
              프로젝트 목록
            </h3>
          </div>
          <button
            type="button"
            onClick={handleAddNew}
            className="inline-flex items-center gap-1 bg-kl-navy px-3 py-1.5 font-display text-xs font-bold tracking-wider text-white uppercase transition-colors hover:bg-kl-red"
          >
            <Plus className="h-3.5 w-3.5" />
            추가
          </button>
        </div>

        <div className="divide-y divide-kl-border">
          {projects.map((project) => {
            const isActive = !isCreating && selectedId === project.id;
            return (
              <button
                key={project.id}
                type="button"
                onClick={() => handleSelect(project)}
                className={`flex w-full items-start gap-3 p-4 text-left transition-colors ${
                  isActive
                    ? 'border-l-4 border-kl-red bg-kl-navy/5'
                    : 'hover:bg-kl-surface/70'
                }`}
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden border border-kl-border bg-kl-navy text-white">
                  {project.imageUrl ? (
                    <img
                      src={project.imageUrl}
                      alt={project.title}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <span className="font-display text-lg font-extrabold">
                      {project.number}
                    </span>
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <span className="bg-kl-navy px-1.5 py-0.5 font-mono-num text-[9px] font-bold text-white">
                      {project.category}
                    </span>
                    {project.featured && (
                      <Star className="h-3 w-3 fill-kl-red text-kl-red" />
                    )}
                    {project.imageUrl && (
                      <ImageIcon className="h-3 w-3 text-kl-blue" />
                    )}
                  </div>
                  <div className="mt-1 truncate font-display text-base font-bold text-kl-navy">
                    {project.title}
                  </div>
                  <p className="truncate text-xs text-kl-muted">{project.subtitle}</p>
                </div>
              </button>
            );
          })}
          {projects.length === 0 && (
            <div className="p-6 text-center text-xs text-kl-muted">
              등록된 프로젝트가 없습니다. 우측 상단 &ldquo;추가&rdquo; 버튼을 눌러 새
              프로젝트를 만드세요.
            </div>
          )}
        </div>
      </div>

      {/* Right Edit Form */}
      <div className="lg:col-span-8">
        {draft ? (
          <form
            onSubmit={handleSubmit}
            className="border border-kl-border bg-white shadow-sm"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-kl-border bg-kl-surface/70 px-6 py-4">
              <div>
                <span className="font-mono-num text-[11px] font-bold tracking-widest text-kl-blue uppercase">
                  {isCreating ? 'NEW PROJECT CARD' : `EDITING · #${draft.number}`}
                </span>
                <h2 className="mt-0.5 font-display text-2xl font-extrabold text-kl-navy">
                  {isCreating ? '새 프로젝트 추가' : draft.title}
                </h2>
              </div>
              {!isCreating && (
                <button
                  type="button"
                  onClick={() => handleDelete(draft.id)}
                  className="inline-flex items-center gap-1.5 border border-kl-red/30 bg-kl-red/5 px-3 py-1.5 text-xs font-bold text-kl-red transition-colors hover:bg-kl-red hover:text-white"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  삭제
                </button>
              )}
            </div>

            <div className="space-y-5 p-6">
              {/* Project Cover Image */}
              <ImageUploadField
                label="PROJECT COVER IMAGE (카드 & 상세 모달 이미지)"
                value={draft.imageUrl ?? ''}
                onChange={(url) => setDraft({ ...draft, imageUrl: url })}
                folder="portfolio/projects"
                helperText="프로젝트 카드 배너 배경 및 상세 리포트 모달 상단에 표시됩니다."
              />

              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="block font-display text-xs font-bold tracking-widest text-kl-navy uppercase">
                    번호 (NUMBER)
                  </label>
                  <input
                    type="text"
                    value={draft.number}
                    onChange={(e) => setDraft({ ...draft, number: e.target.value })}
                    className="mt-1.5 w-full border border-kl-border bg-kl-surface/60 px-3 py-2 font-mono-num text-sm focus:border-kl-navy focus:bg-white"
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
                        category: e.target.value as Exclude<ProjectCategory, 'ALL'>,
                      })
                    }
                    className="mt-1.5 w-full border border-kl-border bg-kl-surface/60 px-3 py-2 text-sm focus:border-kl-navy focus:bg-white"
                  >
                    {PROJECT_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block font-display text-xs font-bold tracking-widest text-kl-navy uppercase">
                    테마 포인트 컬러
                  </label>
                  <select
                    value={draft.themeAccent}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        themeAccent: e.target.value as 'red' | 'blue' | 'navy',
                      })
                    }
                    className="mt-1.5 w-full border border-kl-border bg-kl-surface/60 px-3 py-2 text-sm focus:border-kl-navy focus:bg-white"
                  >
                    <option value="red">RED (K-Red)</option>
                    <option value="blue">BLUE (K-Blue)</option>
                    <option value="navy">NAVY (Deep Navy)</option>
                  </select>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block font-display text-xs font-bold tracking-widest text-kl-navy uppercase">
                    프로젝트 제목 *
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
                    부제목 (SUBTITLE)
                  </label>
                  <input
                    type="text"
                    value={draft.subtitle}
                    onChange={(e) => setDraft({ ...draft, subtitle: e.target.value })}
                    className="mt-1.5 w-full border border-kl-border bg-kl-surface/60 px-3.5 py-2.5 text-sm focus:border-kl-navy focus:bg-white"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <div>
                  <label className="block font-display text-xs font-bold tracking-widest text-kl-navy uppercase">
                    시즌 / 연도
                  </label>
                  <input
                    type="text"
                    value={draft.season}
                    onChange={(e) => setDraft({ ...draft, season: e.target.value })}
                    className="mt-1.5 w-full border border-kl-border bg-kl-surface/60 px-3 py-2 text-sm focus:border-kl-navy focus:bg-white"
                  />
                </div>
                <div>
                  <label className="block font-display text-xs font-bold tracking-widest text-kl-navy uppercase">
                    담당 역할 (ROLE)
                  </label>
                  <input
                    type="text"
                    value={draft.role}
                    onChange={(e) => setDraft({ ...draft, role: e.target.value })}
                    className="mt-1.5 w-full border border-kl-border bg-kl-surface/60 px-3 py-2 text-sm focus:border-kl-navy focus:bg-white"
                  />
                </div>
                <div>
                  <label className="block font-display text-xs font-bold tracking-widest text-kl-navy uppercase">
                    핵심 지표 라벨
                  </label>
                  <input
                    type="text"
                    value={draft.keyMetric.label}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        keyMetric: { ...draft.keyMetric, label: e.target.value },
                      })
                    }
                    className="mt-1.5 w-full border border-kl-border bg-kl-surface/60 px-3 py-2 font-mono-num text-sm focus:border-kl-navy focus:bg-white"
                  />
                </div>
                <div>
                  <label className="block font-display text-xs font-bold tracking-widest text-kl-navy uppercase">
                    핵심 지표 수치
                  </label>
                  <input
                    type="text"
                    value={draft.keyMetric.value}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        keyMetric: { ...draft.keyMetric, value: e.target.value },
                      })
                    }
                    className="mt-1.5 w-full border border-kl-border bg-kl-surface/60 px-3 py-2 font-mono-num text-sm focus:border-kl-navy focus:bg-white"
                  />
                </div>
              </div>

              <div>
                <label className="block font-display text-xs font-bold tracking-widest text-kl-navy uppercase">
                  카드 요약 설명 (SUMMARY)
                </label>
                <textarea
                  rows={2}
                  value={draft.summary}
                  onChange={(e) => setDraft({ ...draft, summary: e.target.value })}
                  className="mt-1.5 w-full border border-kl-border bg-kl-surface/60 px-3.5 py-2.5 text-sm focus:border-kl-navy focus:bg-white"
                />
              </div>

              <div>
                <label className="block font-display text-xs font-bold tracking-widest text-kl-navy uppercase">
                  상세 설명 (OVERVIEW)
                </label>
                <textarea
                  rows={3}
                  value={draft.description}
                  onChange={(e) => setDraft({ ...draft, description: e.target.value })}
                  className="mt-1.5 w-full border border-kl-border bg-kl-surface/60 px-3.5 py-2.5 text-sm focus:border-kl-navy focus:bg-white"
                />
              </div>

              <div>
                <label className="block font-display text-xs font-bold tracking-widest text-kl-navy uppercase">
                  기술 스택 (쉼표로 구분)
                </label>
                <input
                  type="text"
                  value={techStackText}
                  onChange={(e) => setTechStackText(e.target.value)}
                  placeholder="React, TypeScript, Tailwind CSS"
                  className="mt-1.5 w-full border border-kl-border bg-kl-surface/60 px-3.5 py-2.5 font-mono-num text-xs focus:border-kl-navy focus:bg-white"
                />
              </div>

              <div>
                <label className="block font-display text-xs font-bold tracking-widest text-kl-navy uppercase">
                  주요 성과 (줄바꿈으로 구분)
                </label>
                <textarea
                  rows={3}
                  value={highlightsText}
                  onChange={(e) => setHighlightsText(e.target.value)}
                  className="mt-1.5 w-full border border-kl-border bg-kl-surface/60 px-3.5 py-2.5 text-sm focus:border-kl-navy focus:bg-white"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block font-display text-xs font-bold tracking-widest text-kl-navy uppercase">
                    DEMO URL
                  </label>
                  <input
                    type="url"
                    value={draft.demoUrl}
                    onChange={(e) => setDraft({ ...draft, demoUrl: e.target.value })}
                    className="mt-1.5 w-full border border-kl-border bg-kl-surface/60 px-3.5 py-2.5 text-sm focus:border-kl-navy focus:bg-white"
                  />
                </div>
                <div>
                  <label className="block font-display text-xs font-bold tracking-widest text-kl-navy uppercase">
                    GITHUB REPO URL
                  </label>
                  <input
                    type="url"
                    value={draft.repoUrl}
                    onChange={(e) => setDraft({ ...draft, repoUrl: e.target.value })}
                    className="mt-1.5 w-full border border-kl-border bg-kl-surface/60 px-3.5 py-2.5 text-sm focus:border-kl-navy focus:bg-white"
                  />
                </div>
              </div>

              <label className="inline-flex cursor-pointer items-center gap-2.5 border border-kl-border bg-kl-surface/60 px-4 py-2.5 text-xs font-bold text-kl-navy">
                <input
                  type="checkbox"
                  checked={Boolean(draft.featured)}
                  onChange={(e) => setDraft({ ...draft, featured: e.target.checked })}
                  className="h-4 w-4 accent-kl-red"
                />
                히어로 섹션 FEATURED MATCH 스포트라이트에 노출
              </label>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-3 border-t border-kl-border bg-kl-surface/70 px-6 py-4">
              <button
                type="button"
                onClick={handleCancel}
                disabled={saving}
                className="inline-flex items-center gap-2 border border-kl-border bg-white px-5 py-2.5 font-display text-sm font-bold tracking-widest text-kl-navy uppercase transition-colors hover:border-kl-navy disabled:opacity-50"
              >
                <RotateCcw className="h-4 w-4" />
                취소
              </button>
              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center gap-2 bg-kl-red px-6 py-2.5 font-display text-sm font-bold tracking-widest text-white uppercase shadow-md shadow-kl-red/20 transition-all hover:bg-[#ff4234] disabled:opacity-50 clip-slant-button"
              >
                <Save className="h-4 w-4" />
                {saving ? '저장 중...' : isCreating ? '프로젝트 등록' : '저장'}
              </button>
            </div>
          </form>
        ) : (
          <div className="border border-kl-border bg-white p-10 text-center text-sm text-kl-muted">
            좌측 목록에서 수정할 프로젝트를 선택하거나 새 프로젝트를 추가하세요.
          </div>
        )}
      </div>
    </div>
  );
}
