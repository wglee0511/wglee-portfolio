import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

import { checkBasicAuth } from '@/lib/privateAuth';

/**
 * 면접 복기·지원 공고 목록은 개인 자료라 비밀번호(Basic 인증)로 막는다.
 * 운영에서 PRIVATE_PAGES_PASSWORD 가 없으면 열어 두지 않고 막는다(설정 전에는 접근 불가).
 * 개발 환경에서는 비밀번호가 없으면 그대로 연다.
 */
export function proxy(request: NextRequest) {
  const result = checkBasicAuth(request.headers.get('authorization'), process.env.PRIVATE_PAGES_PASSWORD);

  if (result === 'ok') return NextResponse.next();

  if (result === 'unconfigured') {
    if (process.env.NODE_ENV !== 'production') return NextResponse.next();
    return new NextResponse('비공개 페이지입니다. 서버에 PRIVATE_PAGES_PASSWORD 환경 변수를 설정하면 접근할 수 있습니다.', {
      status: 503,
      headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store', 'x-robots-tag': 'noindex' },
    });
  }

  return new NextResponse('인증이 필요합니다.', {
    status: 401,
    headers: {
      'www-authenticate': 'Basic realm="private", charset="UTF-8"',
      'cache-control': 'no-store',
      'x-robots-tag': 'noindex',
    },
  });
}

export const config = {
  matcher: ['/interview/:path*', '/documents/:path*', '/documents2/:path*'],
};
