import { doc, getDoc, setDoc } from 'firebase/firestore';
import {
  CAREER_HISTORY,
  MATCH_HIGHLIGHTS,
  PROFILE,
  PROJECTS,
  SEASON_STATS,
  SKILLS,
} from '../data/portfolioData';
import type { PortfolioContent } from '../types/portfolio';
import {
  ALLOWED_ADMIN_EMAIL,
  firebaseAuth,
  firebaseDb,
  isAllowedAdminEmail,
  isFirebaseConfigured,
} from './firebase';

/**
 * 콘텐츠 저장소 추상화 인터페이스
 */
export interface ContentRepository {
  readonly providerName: 'LOCAL_MOCK' | 'FIREBASE_FIRESTORE';
  fetchContent(): Promise<PortfolioContent>;
  saveContent(content: PortfolioContent): Promise<PortfolioContent>;
  resetContent(): Promise<PortfolioContent>;
}

const STORAGE_KEY = 'dynamic_pitch_portfolio_content_v1';
const FIRESTORE_COLLECTION = 'portfolio';
const FIRESTORE_DOC_ID = 'main';

export function createInitialPortfolioContent(): PortfolioContent {
  return {
    profile: { ...PROFILE, tickerItems: [...PROFILE.tickerItems] },
    seasonStats: SEASON_STATS.map((item) => ({ ...item })),
    matchHighlights: MATCH_HIGHLIGHTS.map((item) => ({ ...item })),
    projects: PROJECTS.map((item) => ({
      ...item,
      keyMetric: { ...item.keyMetric },
      techStack: [...item.techStack],
      highlights: [...item.highlights],
    })),
    skills: SKILLS.map((item) => ({ ...item })),
    careerHistory: CAREER_HISTORY.map((item) => ({
      ...item,
      achievements: [...item.achievements],
    })),
    updatedAt: new Date().toISOString(),
  };
}

function mergeWithFallback(parsed: Partial<PortfolioContent>): PortfolioContent {
  const fallback = createInitialPortfolioContent();
  return {
    profile: parsed.profile
      ? {
          ...fallback.profile,
          ...parsed.profile,
          tickerItems: parsed.profile.tickerItems ?? fallback.profile.tickerItems,
        }
      : fallback.profile,
    seasonStats: parsed.seasonStats ?? fallback.seasonStats,
    matchHighlights: parsed.matchHighlights ?? fallback.matchHighlights,
    projects: parsed.projects ?? fallback.projects,
    skills: parsed.skills ?? fallback.skills,
    careerHistory: parsed.careerHistory ?? fallback.careerHistory,
    updatedAt: parsed.updatedAt ?? fallback.updatedAt,
  };
}

class LocalContentRepository implements ContentRepository {
  readonly providerName = 'LOCAL_MOCK' as const;

  async fetchContent(): Promise<PortfolioContent> {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        return createInitialPortfolioContent();
      }
      const parsed = JSON.parse(raw) as Partial<PortfolioContent>;
      return mergeWithFallback(parsed);
    } catch {
      return createInitialPortfolioContent();
    }
  }

  async saveContent(content: PortfolioContent): Promise<PortfolioContent> {
    const next: PortfolioContent = {
      ...content,
      updatedAt: new Date().toISOString(),
    };
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    return next;
  }

  async resetContent(): Promise<PortfolioContent> {
    window.localStorage.removeItem(STORAGE_KEY);
    return createInitialPortfolioContent();
  }
}

/**
 * Firebase Firestore 연동 어댑터
 * 컬렉션/문서 경로: portfolio/main
 */
export class FirestoreContentRepository implements ContentRepository {
  readonly providerName = 'FIREBASE_FIRESTORE' as const;

  async fetchContent(): Promise<PortfolioContent> {
    if (!firebaseDb) {
      return createInitialPortfolioContent();
    }

    try {
      const docRef = doc(firebaseDb, FIRESTORE_COLLECTION, FIRESTORE_DOC_ID);
      const snapshot = await getDoc(docRef);

      if (!snapshot.exists()) {
        return createInitialPortfolioContent();
      }

      const data = snapshot.data() as Partial<PortfolioContent>;
      return mergeWithFallback(data);
    } catch (error) {
      console.warn(
        '[FirestoreContentRepository] Firestore 데이터를 불러오지 못해 기본 데이터를 표시합니다:',
        error,
      );
      return createInitialPortfolioContent();
    }
  }

  async saveContent(content: PortfolioContent): Promise<PortfolioContent> {
    if (!firebaseDb) {
      throw new Error('Firebase Firestore가 초기화되지 않았습니다.');
    }

    const currentUser = firebaseAuth?.currentUser;
    if (!currentUser || !isAllowedAdminEmail(currentUser.email)) {
      throw new Error(
        `저장 권한이 없습니다. 관리자 계정(${ALLOWED_ADMIN_EMAIL})으로 로그인해 주세요.`,
      );
    }

    const next: PortfolioContent = {
      ...content,
      updatedAt: new Date().toISOString(),
    };

    // Firestore는 undefined 값을 허용하지 않으므로 저장 전 제거
    const sanitized = JSON.parse(JSON.stringify(next)) as PortfolioContent;

    try {
      const docRef = doc(firebaseDb, FIRESTORE_COLLECTION, FIRESTORE_DOC_ID);
      await setDoc(docRef, sanitized);
      return next;
    } catch (error) {
      const code =
        typeof error === 'object' && error !== null && 'code' in error
          ? String((error as { code?: unknown }).code)
          : '';

      if (code === 'permission-denied') {
        throw new Error(
          'Firestore 저장 권한이 거부되었습니다. Firebase 콘솔의 Firestore 보안 규칙(Rules)을 확인해 주세요.',
        );
      }
      throw new Error(
        error instanceof Error
          ? `데이터 저장 실패: ${error.message}`
          : 'Firestore에 데이터를 저장하는 중 오류가 발생했습니다.',
      );
    }
  }

  async resetContent(): Promise<PortfolioContent> {
    const initial = createInitialPortfolioContent();
    return this.saveContent(initial);
  }
}

function createContentRepository(): ContentRepository {
  const useFirestore =
    import.meta.env.VITE_CONTENT_PROVIDER === 'firestore' && isFirebaseConfigured;
  if (useFirestore) {
    return new FirestoreContentRepository();
  }
  return new LocalContentRepository();
}

export const contentRepository: ContentRepository = createContentRepository();
