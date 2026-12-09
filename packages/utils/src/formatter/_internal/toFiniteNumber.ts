const ERROR_MESSAGE = 'value는 숫자 혹은 숫자로 이뤄진 문자열이여야 합니다.';

/**
 * @description `value` 를 유한한 숫자로 바꿉니다. 유한한 숫자가 아니면 에러를 던집니다.
 * 빈 문자열은 `Number('')` 가 `0` 이 되므로 따로 막습니다.
 */
export function toFiniteNumber(value: number | string): number {
  const num =
    typeof value === 'number'
      ? value
      : value.trim() === ''
        ? NaN
        : Number(value);

  if (!Number.isFinite(num)) {
    throw new Error(ERROR_MESSAGE);
  }

  return num;
}
