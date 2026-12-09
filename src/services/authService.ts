import {
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  type User as FirebaseUser,
} from 'firebase/auth';
import type { AdminUser } from '../types/portfolio';
import {
  ALLOWED_ADMIN_EMAIL,
  firebaseAuth,
  googleAuthProvider,
  isAllowedAdminEmail,
  isFirebaseConfigured,
} from './firebase';

/**
 * 관리자 인증 추상화 인터페이스
 */
export interface AdminAuthService {
  readonly providerName: 'LOCAL_DEMO' | 'FIREBASE_AUTH';
  loginWithGoogle(): Promise<AdminUser>;
  logout(): Promise<void>;
  getCurrentUser(): AdminUser | null;
  subscribeAuthState(callback: (user: AdminUser | null) => void): () => void;
}

function mapFirebaseUserToAdmin(user: FirebaseUser): AdminUser {
  return {
    email: user.email ?? ALLOWED_ADMIN_EMAIL,
    name: user.displayName || '한우진 (Admin)',
    role: 'ADMIN',
    photoUrl: user.photoURL ?? undefined,
    loggedInAt: user.metadata.lastSignInTime ?? new Date().toISOString(),
  };
}

function formatFirebaseAuthError(error: unknown): Error {
  const code =
    typeof error === 'object' && error !== null && 'code' in error
      ? String((error as { code?: unknown }).code)
      : '';

  switch (code) {
    case 'auth/popup-closed-by-user':
      return new Error('Google 로그인 창이 닫혔습니다. 다시 시도해 주세요.');
    case 'auth/cancelled-popup-request':
      return new Error('로그인 요청이 취소되었습니다. 다시 시도해 주세요.');
    case 'auth/popup-blocked':
      return new Error(
        '브라우저에서 팝업이 차단되었습니다. 팝업 차단을 해제한 뒤 다시 시도해 주세요.',
      );
    case 'auth/unauthorized-domain':
      return new Error(
        '현재 접속 도메인이 Firebase 승인 도메인에 등록되지 않았습니다. Firebase 콘솔의 Authentication > Settings > Authorized domains에 도메인을 추가해 주세요.',
      );
    case 'auth/operation-not-allowed':
      return new Error(
        'Firebase 콘솔에서 Google 로그인 제공업체가 아직 활성화되지 않았습니다.',
      );
    case 'auth/network-request-failed':
      return new Error('네트워크 연결에 실패했습니다. 인터넷 상태를 확인해 주세요.');
    default:
      if (error instanceof Error) {
        return error;
      }
      return new Error('Google 로그인 처리 중 오류가 발생했습니다.');
  }
}

class FirebaseAdminAuthService implements AdminAuthService {
  readonly providerName = 'FIREBASE_AUTH' as const;

  async loginWithGoogle(): Promise<AdminUser> {
    if (!firebaseAuth || !googleAuthProvider) {
      throw new Error('Firebase 인증 설정이 올바르지 않습니다.');
    }

    try {
      const result = await signInWithPopup(firebaseAuth, googleAuthProvider);
      const userEmail = result.user.email;

      if (!isAllowedAdminEmail(userEmail)) {
        await signOut(firebaseAuth);
        throw new Error(
          `접근 권한이 없는 계정(${userEmail ?? '알 수 없음'})입니다. 지정된 관리자 계정(${ALLOWED_ADMIN_EMAIL})으로만 로그인할 수 있습니다.`,
        );
      }

      return mapFirebaseUserToAdmin(result.user);
    } catch (error) {
      throw formatFirebaseAuthError(error);
    }
  }

  async logout(): Promise<void> {
    if (!firebaseAuth) return;
    await signOut(firebaseAuth);
  }

  getCurrentUser(): AdminUser | null {
    const user = firebaseAuth?.currentUser;
    if (!user || !isAllowedAdminEmail(user.email)) {
      return null;
    }
    return mapFirebaseUserToAdmin(user);
  }

  subscribeAuthState(callback: (user: AdminUser | null) => void): () => void {
    const auth = firebaseAuth;
    if (!auth) {
      callback(null);
      return () => {};
    }

    return onAuthStateChanged(auth, (fbUser) => {
      if (!fbUser) {
        callback(null);
        return;
      }

      if (!isAllowedAdminEmail(fbUser.email)) {
        void signOut(auth);
        callback(null);
        return;
      }

      callback(mapFirebaseUserToAdmin(fbUser));
    });
  }
}

class FallbackAdminAuthService implements AdminAuthService {
  readonly providerName = 'LOCAL_DEMO' as const;

  async loginWithGoogle(): Promise<AdminUser> {
    throw new Error(
      'Firebase 환경 변수(.env.local)가 설정되지 않아 Google 로그인을 사용할 수 없습니다.',
    );
  }

  async logout(): Promise<void> {}

  getCurrentUser(): AdminUser | null {
    return null;
  }

  subscribeAuthState(callback: (user: AdminUser | null) => void): () => void {
    callback(null);
    return () => {};
  }
}

export const authService: AdminAuthService = isFirebaseConfigured
  ? new FirebaseAdminAuthService()
  : new FallbackAdminAuthService();
