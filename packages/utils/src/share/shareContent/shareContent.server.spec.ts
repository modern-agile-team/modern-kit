import { describe, expect, it } from 'vitest';
import { shareContent } from '.';

// 서버 환경(window 없음) 케이스입니다.
// window 를 조작하지 않고 node 환경에서 실행되도록 파일을 분리합니다.
describe('shareContent (server)', () => {
  it('서버 환경에서는 에러를 발생시켜야 합니다.', async () => {
    await expect(shareContent({ url: 'https://example.com' })).rejects.toThrow(
      'shareContent 함수는 클라이언트 환경에서만 동작합니다.'
    );
  });

  it('서버 환경에서 throwOnError 가 false 이면 에러 대신 failed 를 반환해야 합니다.', async () => {
    await expect(
      shareContent({ url: 'https://example.com', throwOnError: false })
    ).resolves.toBe('failed');
  });
});
