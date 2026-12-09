import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {
  contentRepository,
  createInitialPortfolioContent,
} from '../services/contentRepository';
import type { PortfolioContent } from '../types/portfolio';

interface PortfolioContextValue {
  content: PortfolioContent;
  loading: boolean;
  saving: boolean;
  providerName: 'LOCAL_MOCK' | 'FIREBASE_FIRESTORE';
  saveContent: (next: PortfolioContent) => Promise<PortfolioContent>;
  resetContent: () => Promise<PortfolioContent>;
}

const PortfolioContext = createContext<PortfolioContextValue | null>(null);

export function PortfolioProvider({ children }: { children: ReactNode }) {
  const [content, setContent] = useState<PortfolioContent>(() =>
    createInitialPortfolioContent(),
  );
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let mounted = true;
    contentRepository
      .fetchContent()
      .then((loaded) => {
        if (mounted) {
          setContent(loaded);
        }
      })
      .finally(() => {
        if (mounted) {
          setLoading(false);
        }
      });

    return () => {
      mounted = false;
    };
  }, []);

  const saveContent = useCallback(async (next: PortfolioContent) => {
    setSaving(true);
    try {
      const saved = await contentRepository.saveContent(next);
      setContent(saved);
      return saved;
    } finally {
      setSaving(false);
    }
  }, []);

  const resetContent = useCallback(async () => {
    setSaving(true);
    try {
      const reset = await contentRepository.resetContent();
      setContent(reset);
      return reset;
    } finally {
      setSaving(false);
    }
  }, []);

  const value = useMemo<PortfolioContextValue>(
    () => ({
      content,
      loading,
      saving,
      providerName: contentRepository.providerName,
      saveContent,
      resetContent,
    }),
    [content, loading, saving, saveContent, resetContent],
  );

  return (
    <PortfolioContext.Provider value={value}>
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolio(): PortfolioContextValue {
  const ctx = useContext(PortfolioContext);
  if (!ctx) {
    throw new Error('usePortfolio must be used within a PortfolioProvider');
  }
  return ctx;
}
