import { useState, type FormEvent } from 'react';
import {
  Check,
  Copy,
  Mail,
  Send,
  BookOpen,
  CheckCircle2,
  Server,
} from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';
import { usePortfolio } from '../context/PortfolioContext';
import { submitContactInquiry, type ContactResponse } from '../services/portfolioApi';

const INQUIRY_TYPES = ['채용 / 포지션 제안', '프로젝트 외주 협업', '기술 커피챗', '기타 문의'];
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactSection() {
  const {
    content: { profile: PROFILE },
  } = usePortfolio();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [inquiryType, setInquiryType] = useState(INQUIRY_TYPES[0]);
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<ContactResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setResult(null);

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setError('이름, 이메일, 문의 내용을 모두 입력해 주세요.');
      return;
    }

    if (!EMAIL_REGEX.test(trimmedEmail)) {
      setError('올바른 이메일 주소 형식을 입력해 주세요. (예: name@company.com)');
      return;
    }

    if (trimmedMessage.length < 10) {
      setError('문의 내용은 최소 10자 이상 입력해 주세요.');
      return;
    }

    setSubmitting(true);
    try {
      const response = await submitContactInquiry({
        name: trimmedName,
        email: trimmedEmail,
        inquiryType,
        message: trimmedMessage,
      });
      setResult(response);
      setName('');
      setEmail('');
      setMessage('');
    } catch (err) {
      setError(
        err instanceof Error ? err.message : '문의 전송 중 오류가 발생했습니다.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="scroll-mt-24 border-t border-kl-border bg-kl-surface py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2">
            <span className="h-3.5 w-1.5 -skew-x-12 bg-kl-red" />
            <span className="h-3.5 w-1 -skew-x-12 bg-kl-blue" />
            <span className="font-display text-sm font-bold tracking-[0.22em] text-kl-blue uppercase">
              SCOUTING & TRANSFER DESK
            </span>
          </div>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-kl-navy sm:text-4xl">
            함께할 프로젝트를 기다립니다
          </h2>
          <p className="mt-2 text-sm text-kl-muted sm:text-base">
            새로운 팀 합류, 웹 서비스 개발 협업, 기술 교류 등 어떤 이야기든 환영합니다.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Left Direct Contact Card */}
          <div className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between bg-kl-navy p-6 text-white pitch-bg-grid shadow-xl sm:p-8">
              <div>
                <div className="inline-flex items-center gap-2 bg-kl-red px-3 py-1 font-display text-xs font-bold tracking-widest uppercase clip-slant-badge">
                  DIRECT CHANNEL
                </div>

                <h3 className="mt-4 font-display text-3xl font-extrabold tracking-wide text-white">
                  LET&apos;S BUILD SOMETHING DYNAMIC
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/80">
                  보통 평일 기준 24시간 이내에 회신드립니다. 이메일로 직접 연락하시거나
                  우측 폼을 통해 간편하게 메시지를 남겨주세요.
                </p>

                {/* Email Copy Box */}
                <div className="mt-8 border border-white/15 bg-kl-navy-deep/80 p-4">
                  <div className="font-mono-num text-[10px] tracking-widest text-white/60 uppercase">
                    OFFICIAL EMAIL
                  </div>
                  <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2">
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="inline-flex items-center gap-2 break-all font-mono-num text-sm font-bold text-white hover:text-kl-red"
                    >
                      <Mail className="h-4 w-4 shrink-0 text-kl-red" />
                      {PROFILE.email}
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="이메일 주소 복사"
                      className="inline-flex items-center gap-1 border border-white/20 bg-white/5 px-2.5 py-1 font-mono-num text-[11px] text-white/90 transition-colors hover:border-kl-blue hover:bg-kl-blue"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          COPIED
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          COPY
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Social Channels */}
                <div className="mt-6 grid grid-cols-3 gap-2">
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center gap-1.5 border border-white/15 bg-white/5 p-3 text-xs font-bold text-white/85 transition-colors hover:border-kl-red hover:bg-kl-red hover:text-white"
                  >
                    <GitHubIcon className="h-4 w-4" />
                    <span className="font-display tracking-wider">GITHUB</span>
                  </a>
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center gap-1.5 border border-white/15 bg-white/5 p-3 text-xs font-bold text-white/85 transition-colors hover:border-kl-blue hover:bg-kl-blue hover:text-white"
                  >
                    <LinkedInIcon className="h-4 w-4" />
                    <span className="font-display tracking-wider">LINKEDIN</span>
                  </a>
                  <a
                    href={PROFILE.blog}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center gap-1.5 border border-white/15 bg-white/5 p-3 text-xs font-bold text-white/85 transition-colors hover:border-kl-blue hover:bg-kl-blue hover:text-white"
                  >
                    <BookOpen className="h-4 w-4" />
                    <span className="font-display tracking-wider">TECH BLOG</span>
                  </a>
                </div>
              </div>

              {/* Backend Integration Ready Note */}
              <div className="mt-8 flex items-start gap-3 border-t border-white/15 pt-5 text-xs text-white/70">
                <Server className="mt-0.5 h-4 w-4 shrink-0 text-kl-blue-light" />
                <p className="leading-relaxed">
                  현재 프론트엔드 단독 모드로 동작 중이며,{' '}
                  <code className="bg-white/10 px-1 py-0.5 font-mono-num text-[11px] text-white">
                    src/services/portfolioApi.ts
                  </code>
                  에 백엔드 API URL만 연결하면 즉시 서버 전송으로 전환됩니다.
                </p>
              </div>
            </div>
          </div>

          {/* Right Inquiry Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="border border-kl-border bg-white p-6 shadow-sm sm:p-8"
              noValidate
            >
              <div className="flex items-center justify-between border-b border-kl-border pb-4">
                <h3 className="font-display text-2xl font-extrabold tracking-wide text-kl-navy uppercase">
                  INQUIRY FORM
                </h3>
                <span className="font-mono-num text-[11px] text-kl-muted">
                  * REQUIRED FIELDS
                </span>
              </div>

              {/* Inquiry Type Chips */}
              <fieldset className="mt-6">
                <legend className="block font-display text-xs font-bold tracking-widest text-kl-navy uppercase">
                  INQUIRY TYPE
                </legend>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {INQUIRY_TYPES.map((type) => {
                    const selected = inquiryType === type;
                    return (
                      <button
                        key={type}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => setInquiryType(type)}
                        className={`px-3.5 py-2 text-xs font-bold transition-all ${
                          selected
                            ? 'bg-kl-navy text-white ring-2 ring-kl-red ring-offset-1'
                            : 'border border-kl-border bg-kl-surface text-kl-muted hover:border-kl-navy hover:text-kl-navy'
                        }`}
                      >
                        {type}
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-display text-xs font-bold tracking-widest text-kl-navy uppercase"
                  >
                    NAME *
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="홍길동 / 소속"
                    className="mt-2 w-full border border-kl-border bg-kl-surface/60 px-4 py-3 text-sm text-kl-ink transition-colors focus:border-kl-navy focus:bg-white"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-display text-xs font-bold tracking-widest text-kl-navy uppercase"
                  >
                    EMAIL *
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="mt-2 w-full border border-kl-border bg-kl-surface/60 px-4 py-3 text-sm text-kl-ink transition-colors focus:border-kl-navy focus:bg-white"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="block font-display text-xs font-bold tracking-widest text-kl-navy uppercase"
                >
                  MESSAGE *
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="프로젝트 개요, 일정, 또는 나누고 싶은 이야기를 자유롭게 작성해 주세요. (10자 이상)"
                  className="mt-2 w-full resize-none border border-kl-border bg-kl-surface/60 px-4 py-3 text-sm text-kl-ink transition-colors focus:border-kl-navy focus:bg-white"
                />
              </div>

              {error && (
                <div
                  role="alert"
                  className="mt-4 border-l-4 border-kl-red bg-kl-red/10 px-4 py-3 text-xs font-semibold text-kl-red-deep"
                >
                  {error}
                </div>
              )}

              {result && (
                <div
                  role="status"
                  aria-live="polite"
                  className="mt-4 border-l-4 border-kl-blue bg-kl-blue/10 p-4 text-xs text-kl-navy"
                >
                  <div className="flex items-center gap-2 font-bold">
                    <CheckCircle2 className="h-4 w-4 text-kl-blue" />
                    <span>접수 번호: {result.ticketId}</span>
                  </div>
                  <p className="mt-1 leading-relaxed text-kl-muted">{result.message}</p>
                </div>
              )}

              <div className="mt-6 flex items-center justify-end">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 bg-kl-red px-8 py-3.5 font-display text-base font-bold tracking-widest text-white uppercase shadow-md shadow-kl-red/20 transition-all hover:bg-[#ff4234] disabled:cursor-not-allowed disabled:opacity-60 clip-slant-button"
                >
                  <Send className="h-4 w-4" />
                  {submitting ? 'SENDING...' : 'SEND MESSAGE'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
