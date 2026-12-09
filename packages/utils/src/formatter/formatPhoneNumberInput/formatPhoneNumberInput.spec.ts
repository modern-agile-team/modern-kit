import { describe, expect, it } from 'vitest';
import { formatPhoneNumber } from '../formatPhoneNumber';
import { formatPhoneNumberInput } from '.';

/** 한 글자씩 입력했을 때 매번의 결과 */
const typeEachDigit = (digits: string) =>
  Array.from(digits, (_, index) =>
    formatPhoneNumberInput(digits.slice(0, index + 1))
  );

describe('formatPhoneNumberInput', () => {
  it('010은 가운데를 처음부터 4자리로 끊어 하이픈이 움직이지 않아야 합니다', () => {
    expect(typeEachDigit('01012345678')).toEqual([
      '0',
      '01',
      '010',
      '010-1',
      '010-12',
      '010-123',
      '010-1234',
      '010-1234-5',
      '010-1234-56',
      '010-1234-567',
      '010-1234-5678',
    ]);
  });

  it('지역번호는 입력 중 가운데를 3자리로 끊고, 11자리가 되면 4자리로 바꿔야 합니다', () => {
    expect(typeEachDigit('03112345678').slice(3)).toEqual([
      '031-1',
      '031-12',
      '031-123',
      '031-123-4',
      '031-123-45',
      '031-123-456',
      '031-123-4567',
      '031-1234-5678',
    ]);
  });

  it('02는 입력 중 가운데를 3자리로 끊고, 10자리가 되면 4자리로 바꿔야 합니다', () => {
    expect(typeEachDigit('0212345678').slice(2)).toEqual([
      '02-1',
      '02-12',
      '02-123',
      '02-123-4',
      '02-123-45',
      '02-123-456',
      '02-123-4567',
      '02-1234-5678',
    ]);
  });

  it('050X 안심번호는 앞자리 4자리를 지역번호로 봐야 합니다', () => {
    expect(formatPhoneNumberInput('0504')).toBe('0504');
    expect(formatPhoneNumberInput('05041')).toBe('0504-1');
    expect(formatPhoneNumberInput('050412345678')).toBe('0504-1234-5678');
  });

  it('051 같은 05X 지역번호는 3자리로 봐야 합니다', () => {
    expect(formatPhoneNumberInput('0511')).toBe('051-1');
    expect(formatPhoneNumberInput('0511234567')).toBe('051-123-4567');
  });

  it('0으로 시작하지 않는 대표번호는 XXXX-XXXX로 끊어야 합니다', () => {
    expect(typeEachDigit('15881234').slice(3)).toEqual([
      '1588',
      '1588-1',
      '1588-12',
      '1588-123',
      '1588-1234',
    ]);
  });

  it('번호 종류별 최대 길이를 넘는 숫자는 버려야 합니다', () => {
    expect(formatPhoneNumberInput('010123456789')).toBe('010-1234-5678');
    expect(formatPhoneNumberInput('02123456789')).toBe('02-1234-5678');
    expect(formatPhoneNumberInput('0504123456789')).toBe('0504-1234-5678');
    expect(formatPhoneNumberInput('158812345')).toBe('1588-1234');
  });

  it('숫자가 아닌 문자는 제거해야 합니다', () => {
    expect(formatPhoneNumberInput('010-1234-5678')).toBe('010-1234-5678');
    expect(formatPhoneNumberInput('010 12a')).toBe('010-12');
  });

  it('빈 문자열이면 빈 문자열을 반환해야 합니다', () => {
    expect(formatPhoneNumberInput('')).toBe('');
  });

  it.each([
    '01012341234',
    '07012345678',
    '0311231234',
    '03112341234',
    '0801234567',
    '021231234',
    '0212341234',
    '050412345678',
    '15881234',
    '12341234',
  ])(
    '다 입력한 번호는 formatPhoneNumber와 결과가 같아야 합니다: %s',
    (number) => {
      expect(formatPhoneNumberInput(number)).toBe(formatPhoneNumber(number));
    }
  );
});
