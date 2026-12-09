import { describe, it, expect } from 'vitest';
import { formatPhoneNumber } from '.';

describe('formatPhoneNumber', () => {
  it('휴대폰 번호를 XXX-XXXX-XXXX 형식으로 포맷팅해야 합니다', () => {
    expect(formatPhoneNumber('01012341234')).toBe('010-1234-1234');
    expect(formatPhoneNumber('07012345678')).toBe('070-1234-5678');
  });

  it('10자리 번호는 XXX-XXX-XXXX 형식으로 포맷팅해야 합니다', () => {
    expect(formatPhoneNumber('0311231234')).toBe('031-123-1234');
    expect(formatPhoneNumber('0801234567')).toBe('080-123-4567');
  });

  it('11자리 지역번호는 XXX-XXXX-XXXX 형식으로 포맷팅해야 합니다', () => {
    expect(formatPhoneNumber('03112341234')).toBe('031-1234-1234');
  });

  it('서울 번호는 02-XXX-XXXX 또는 02-XXXX-XXXX 형식으로 포맷팅해야 합니다', () => {
    expect(formatPhoneNumber('021231234')).toBe('02-123-1234');
    expect(formatPhoneNumber('0212341234')).toBe('02-1234-1234');
  });

  it('8자리 대표번호는 XXXX-XXXX 형식으로 포맷팅해야 합니다', () => {
    expect(formatPhoneNumber('15881234')).toBe('1588-1234');
    expect(formatPhoneNumber('12341234')).toBe('1234-1234');
  });

  it('050으로 시작하는 12자리 안심번호는 XXXX-XXXX-XXXX 형식으로 포맷팅해야 합니다', () => {
    expect(formatPhoneNumber('050412345678')).toBe('0504-1234-5678');
  });

  it('숫자와 * 외의 문자는 제거한 뒤 포맷팅해야 합니다', () => {
    expect(formatPhoneNumber('010-1234-1234')).toBe('010-1234-1234');
    expect(formatPhoneNumber('010 1234 1234')).toBe('010-1234-1234');
    expect(formatPhoneNumber('(02) 123-1234')).toBe('02-123-1234');
  });

  describe('마스킹(*)', () => {
    it('가운데나 끝자리가 마스킹된 번호를 포맷팅해야 합니다', () => {
      expect(formatPhoneNumber('0101234****')).toBe('010-1234-****');
      expect(formatPhoneNumber('010****1234')).toBe('010-****-1234');
      expect(formatPhoneNumber('02****1234')).toBe('02-****-1234');
      expect(formatPhoneNumber('02***1234')).toBe('02-***-1234');
      expect(formatPhoneNumber('1234****')).toBe('1234-****');
      expect(formatPhoneNumber('0504****5678')).toBe('0504-****-5678');
    });

    it('일부만 마스킹된 자리도 포맷팅해야 합니다', () => {
      expect(formatPhoneNumber('01012**1234')).toBe('010-12**-1234');
      expect(formatPhoneNumber('12**1234')).toBe('12**-1234');
    });
  });

  describe('형식에 맞지 않는 길이', () => {
    it('빈 문자열은 빈 문자열을 반환해야 합니다', () => {
      expect(formatPhoneNumber('')).toBe('');
    });

    it('입력 중인 짧은 번호는 숫자만 반환해야 합니다', () => {
      expect(formatPhoneNumber('0101')).toBe('0101');
      expect(formatPhoneNumber('010-1234')).toBe('0101234');
    });

    it('너무 긴 번호는 숫자만 반환해야 합니다', () => {
      expect(formatPhoneNumber('010123412345')).toBe('010123412345');
      expect(formatPhoneNumber('02123412345')).toBe('02123412345');
    });

    it('국가번호가 붙은 번호는 숫자만 반환해야 합니다', () => {
      expect(formatPhoneNumber('+82 10-1234-1234')).toBe('821012341234');
    });
  });

  it('숫자가 아닌 모든 문자를 제거하고 전화번호 형식으로 반환해야 합니다.', () => {
    const unformattedStr1 = 'asb0 10 12 3 41 234 asb';
    const unformattedStr2 = '010-1234-1234';
    const unformattedStr3 = '(02)12351234';

    expect(formatPhoneNumber(unformattedStr1)).toBe('010-1234-1234');
    expect(formatPhoneNumber(unformattedStr2)).toBe('010-1234-1234');
    expect(formatPhoneNumber(unformattedStr3)).toBe('02-1235-1234');
  });

  it('유효하지 않은 전화번호 형식일 경우 숫자가 아닌 모든 문자가 제거된 문자열을 반환해야 합니다.', () => {
    const unformattedStr1 = '0102';
    const unformattedStr2 = 'abc';
    const unformattedStr3 = '     ';

    expect(formatPhoneNumber(unformattedStr1)).toBe('0102');
    expect(formatPhoneNumber(unformattedStr2)).toBe('');
    expect(formatPhoneNumber(unformattedStr3)).toBe('');
  });
});
