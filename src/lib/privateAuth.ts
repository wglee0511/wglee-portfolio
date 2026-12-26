/**
 * 비공개 페이지(/interview · /documents · /documents2) Basic 인증 검사.
 * 사용자 이름은 보지 않고 비밀번호만 비교한다. 비밀번호는 환경 변수 PRIVATE_PAGES_PASSWORD 로 정한다.
 */
export type PrivateAuthResult = 'ok' | 'denied' | 'unconfigured';

/** 길이가 달라도 같은 시간이 걸리도록 끝까지 비교한다. */
function safeEqual(a: string, b: string): boolean {
  const len = Math.max(a.length, b.length);
  let diff = a.length ^ b.length;
  for (let i = 0; i < len; i += 1) {
    diff |= (a.charCodeAt(i) || 0) ^ (b.charCodeAt(i) || 0);
  }
  return diff === 0;
}

export function checkBasicAuth(header: string | null, password: string | undefined): PrivateAuthResult {
  if (!password) return 'unconfigured';
  if (!header || !header.startsWith('Basic ')) return 'denied';
  let decoded: string;
  try {
    decoded = new TextDecoder().decode(Uint8Array.from(atob(header.slice(6)), (c) => c.charCodeAt(0)));
  } catch {
    return 'denied';
  }
  const idx = decoded.indexOf(':');
  if (idx < 0) return 'denied';
  return safeEqual(decoded.slice(idx + 1), password) ? 'ok' : 'denied';
}
