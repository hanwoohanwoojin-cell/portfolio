import type { ContactPayload } from '../types/portfolio';

/**
 * 추후 백엔드(Node.js, Spring Boot, FastAPI, Supabase 등)를 추가할 때
 * 이 파일의 함수 내부만 실제 fetch/axios 호출로 교체하면 됩니다.
 */
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? '';

export interface ContactResponse {
  ok: boolean;
  ticketId: string;
  receivedAt: string;
  message: string;
}

export async function submitContactInquiry(
  payload: ContactPayload,
): Promise<ContactResponse> {
  // 백엔드 API URL이 설정되어 있으면 실제 서버로 전송
  if (API_BASE_URL) {
    const response = await fetch(`${API_BASE_URL}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error('문의 전송 중 서버 오류가 발생했습니다.');
    }

    return (await response.json()) as ContactResponse;
  }

  // 프론트엔드 단독 모드: 로컬 시뮬레이션 (백엔드 연결 전)
  await new Promise((resolve) => setTimeout(resolve, 650));

  const randomNum = Math.floor(1000 + Math.random() * 9000);
  return {
    ok: true,
    ticketId: `INQ-2026-${randomNum}`,
    receivedAt: new Date().toISOString(),
    message:
      '문의가 정상적으로 접수되었습니다. (현재 프론트엔드 데모 모드이며, 백엔드 연동 시 실제 메일/DB로 저장됩니다.)',
  };
}
