import { useEffect, useState, type FormEvent } from 'react';
import { RotateCcw, Save } from 'lucide-react';
import { ImageUploadField } from '../ImageUploadField';
import type { ProfileInfo } from '../../../types/portfolio';

interface ProfileEditorProps {
  profile: ProfileInfo;
  saving: boolean;
  onSave: (nextProfile: ProfileInfo) => Promise<void>;
}

export function ProfileEditor({ profile, saving, onSave }: ProfileEditorProps) {
  const [draft, setDraft] = useState<ProfileInfo>(profile);
  const [tickerText, setTickerText] = useState(profile.tickerItems.join('\n'));

  useEffect(() => {
    setDraft(profile);
    setTickerText(profile.tickerItems.join('\n'));
  }, [profile]);

  const isDirty =
    JSON.stringify({
      ...draft,
      tickerItems: tickerText
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean),
    }) !== JSON.stringify(profile);

  const handleCancel = () => {
    setDraft(profile);
    setTickerText(profile.tickerItems.join('\n'));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const cleanedTickers = tickerText
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);

    await onSave({
      ...draft,
      tickerItems: cleanedTickers,
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="border border-kl-border bg-white shadow-sm"
    >
      {/* Form Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-kl-border bg-kl-surface/70 px-6 py-4">
        <div>
          <span className="font-mono-num text-[11px] font-bold tracking-widest text-kl-blue uppercase">
            HERO &amp; BRANDING CONTENT
          </span>
          <h2 className="mt-0.5 font-display text-2xl font-extrabold tracking-wide text-kl-navy">
            프로필 · 메인 텍스트 &amp; 이미지 수정
          </h2>
        </div>
        {isDirty && (
          <span className="bg-kl-red/10 px-2.5 py-1 font-mono-num text-[11px] font-bold text-kl-red">
            UNSAVED CHANGES
          </span>
        )}
      </div>

      <div className="space-y-6 p-6">
        {/* Profile Image */}
        <ImageUploadField
          label="PROFILE AVATAR IMAGE (히어로 선수 카드)"
          value={draft.avatarUrl ?? ''}
          onChange={(url) => setDraft((prev) => ({ ...prev, avatarUrl: url }))}
          folder="portfolio/profile"
          helperText="이미지를 업로드하거나 URL을 입력하면 히어로 섹션 PLAYER PROFILE 카드에 표시됩니다."
        />

        {/* Identity Fields */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <label className="block font-display text-xs font-bold tracking-widest text-kl-navy uppercase">
              이름 (KO)
            </label>
            <input
              type="text"
              value={draft.name}
              onChange={(e) => setDraft({ ...draft, name: e.target.value })}
              className="mt-1.5 w-full border border-kl-border bg-kl-surface/60 px-3.5 py-2.5 text-sm text-kl-ink focus:border-kl-navy focus:bg-white"
            />
          </div>
          <div>
            <label className="block font-display text-xs font-bold tracking-widest text-kl-navy uppercase">
              영문 이름 (BRAND)
            </label>
            <input
              type="text"
              value={draft.englishName}
              onChange={(e) => setDraft({ ...draft, englishName: e.target.value })}
              className="mt-1.5 w-full border border-kl-border bg-kl-surface/60 px-3.5 py-2.5 text-sm text-kl-ink focus:border-kl-navy focus:bg-white"
            />
          </div>
          <div>
            <label className="block font-display text-xs font-bold tracking-widest text-kl-navy uppercase">
              등번호 (SQUAD NO.)
            </label>
            <input
              type="text"
              value={draft.squadNumber}
              onChange={(e) => setDraft({ ...draft, squadNumber: e.target.value })}
              className="mt-1.5 w-full border border-kl-border bg-kl-surface/60 px-3.5 py-2.5 font-mono-num text-sm text-kl-ink focus:border-kl-navy focus:bg-white"
            />
          </div>
          <div>
            <label className="block font-display text-xs font-bold tracking-widest text-kl-navy uppercase">
              직무 / 포지션
            </label>
            <input
              type="text"
              value={draft.role}
              onChange={(e) => setDraft({ ...draft, role: e.target.value })}
              className="mt-1.5 w-full border border-kl-border bg-kl-surface/60 px-3.5 py-2.5 text-sm text-kl-ink focus:border-kl-navy focus:bg-white"
            />
          </div>
          <div>
            <label className="block font-display text-xs font-bold tracking-widest text-kl-navy uppercase">
              시즌 배지 텍스트
            </label>
            <input
              type="text"
              value={draft.seasonTag}
              onChange={(e) => setDraft({ ...draft, seasonTag: e.target.value })}
              className="mt-1.5 w-full border border-kl-border bg-kl-surface/60 px-3.5 py-2.5 text-sm text-kl-ink focus:border-kl-navy focus:bg-white"
            />
          </div>
          <div>
            <label className="block font-display text-xs font-bold tracking-widest text-kl-navy uppercase">
              상태 배너 (LIVE BAR)
            </label>
            <input
              type="text"
              value={draft.availability}
              onChange={(e) => setDraft({ ...draft, availability: e.target.value })}
              className="mt-1.5 w-full border border-kl-border bg-kl-surface/60 px-3.5 py-2.5 text-sm text-kl-ink focus:border-kl-navy focus:bg-white"
            />
          </div>
        </div>

        {/* Headlines & Bio */}
        <div className="grid gap-4 lg:grid-cols-2">
          <div>
            <label className="block font-display text-xs font-bold tracking-widest text-kl-navy uppercase">
              메인 헤드라인 (줄바꿈 지원)
            </label>
            <textarea
              rows={3}
              value={draft.headline}
              onChange={(e) => setDraft({ ...draft, headline: e.target.value })}
              className="mt-1.5 w-full border border-kl-border bg-kl-surface/60 px-3.5 py-2.5 text-sm text-kl-ink focus:border-kl-navy focus:bg-white"
            />
          </div>
          <div>
            <label className="block font-display text-xs font-bold tracking-widest text-kl-navy uppercase">
              소개 문구 (BIO)
            </label>
            <textarea
              rows={3}
              value={draft.bio}
              onChange={(e) => setDraft({ ...draft, bio: e.target.value })}
              className="mt-1.5 w-full border border-kl-border bg-kl-surface/60 px-3.5 py-2.5 text-sm text-kl-ink focus:border-kl-navy focus:bg-white"
            />
          </div>
        </div>

        <div>
          <label className="block font-display text-xs font-bold tracking-widest text-kl-navy uppercase">
            서브 헤드라인 (영문 슬로건)
          </label>
          <input
            type="text"
            value={draft.subHeadline}
            onChange={(e) => setDraft({ ...draft, subHeadline: e.target.value })}
            className="mt-1.5 w-full border border-kl-border bg-kl-surface/60 px-3.5 py-2.5 text-sm text-kl-ink focus:border-kl-navy focus:bg-white"
          />
        </div>

        {/* Contact & Links */}
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block font-display text-xs font-bold tracking-widest text-kl-navy uppercase">
              위치 (LOCATION)
            </label>
            <input
              type="text"
              value={draft.location}
              onChange={(e) => setDraft({ ...draft, location: e.target.value })}
              className="mt-1.5 w-full border border-kl-border bg-kl-surface/60 px-3.5 py-2.5 text-sm text-kl-ink focus:border-kl-navy focus:bg-white"
            />
          </div>
          <div>
            <label className="block font-display text-xs font-bold tracking-widest text-kl-navy uppercase">
              이메일 (EMAIL)
            </label>
            <input
              type="email"
              value={draft.email}
              onChange={(e) => setDraft({ ...draft, email: e.target.value })}
              className="mt-1.5 w-full border border-kl-border bg-kl-surface/60 px-3.5 py-2.5 text-sm text-kl-ink focus:border-kl-navy focus:bg-white"
            />
          </div>
          <div>
            <label className="block font-display text-xs font-bold tracking-widest text-kl-navy uppercase">
              GITHUB URL
            </label>
            <input
              type="url"
              value={draft.github}
              onChange={(e) => setDraft({ ...draft, github: e.target.value })}
              className="mt-1.5 w-full border border-kl-border bg-kl-surface/60 px-3.5 py-2.5 text-sm text-kl-ink focus:border-kl-navy focus:bg-white"
            />
          </div>
          <div>
            <label className="block font-display text-xs font-bold tracking-widest text-kl-navy uppercase">
              LINKEDIN URL
            </label>
            <input
              type="url"
              value={draft.linkedin}
              onChange={(e) => setDraft({ ...draft, linkedin: e.target.value })}
              className="mt-1.5 w-full border border-kl-border bg-kl-surface/60 px-3.5 py-2.5 text-sm text-kl-ink focus:border-kl-navy focus:bg-white"
            />
          </div>
        </div>

        <div>
          <label className="block font-display text-xs font-bold tracking-widest text-kl-navy uppercase">
            상단 티커 항목 (줄바꿈으로 구분)
          </label>
          <textarea
            rows={4}
            value={tickerText}
            onChange={(e) => setTickerText(e.target.value)}
            className="mt-1.5 w-full border border-kl-border bg-kl-surface/60 px-3.5 py-2.5 font-mono-num text-xs text-kl-ink focus:border-kl-navy focus:bg-white"
          />
        </div>
      </div>

      {/* Save / Cancel Action Bar */}
      <div className="flex flex-wrap items-center justify-end gap-3 border-t border-kl-border bg-kl-surface/70 px-6 py-4">
        <button
          type="button"
          onClick={handleCancel}
          disabled={!isDirty || saving}
          className="inline-flex items-center gap-2 border border-kl-border bg-white px-5 py-2.5 font-display text-sm font-bold tracking-widest text-kl-navy uppercase transition-colors hover:border-kl-navy disabled:cursor-not-allowed disabled:opacity-45"
        >
          <RotateCcw className="h-4 w-4" />
          취소
        </button>
        <button
          type="submit"
          disabled={!isDirty || saving}
          className="inline-flex items-center gap-2 bg-kl-red px-6 py-2.5 font-display text-sm font-bold tracking-widest text-white uppercase shadow-md shadow-kl-red/20 transition-all hover:bg-[#ff4234] disabled:cursor-not-allowed disabled:opacity-45 clip-slant-button"
        >
          <Save className="h-4 w-4" />
          {saving ? '저장 중...' : '변경사항 저장'}
        </button>
      </div>
    </form>
  );
}
