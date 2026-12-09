/**
 * @description 포맷 전 값과, 그 값 기준의 커서 위치입니다.
 */
export interface RawInput {
  value: string;
  caret: number;
}

/**
 * @description input 값과 커서를 포맷 전 기준으로 바꿉니다.
 *
 * @example
 * // input: '1,5|00'
 * toRaw(input, extractNumber); // { value: '1500', caret: 2 }
 */
export function toRaw(
  input: HTMLInputElement,
  parse: (formattedValue: string) => string
): RawInput {
  const caret = input.selectionStart ?? input.value.length;

  return {
    value: parse(input.value),
    caret: parse(input.value.slice(0, caret)).length,
  };
}

/**
 * @description 지운 방향(Backspace · Delete)으로 커서 옆 글자를 하나 지웁니다.
 *
 * @example
 * deleteBesideCaret({ value: '1500', caret: 1 }, 'deleteContentBackward'); // { value: '500', caret: 0 }
 * deleteBesideCaret({ value: '1500', caret: 1 }, 'deleteContentForward'); // { value: '100', caret: 1 }
 */
export function deleteBesideCaret(
  { value, caret }: RawInput,
  inputType: string
): RawInput {
  if (inputType === 'deleteContentBackward' && caret > 0) {
    return {
      value: value.slice(0, caret - 1) + value.slice(caret),
      caret: caret - 1,
    };
  }

  if (inputType === 'deleteContentForward' && caret < value.length) {
    return { value: value.slice(0, caret) + value.slice(caret + 1), caret };
  }

  return { value, caret };
}

/**
 * @description 포맷 후 값에서 포맷 전 글자 수가 `rawCaret` 만큼 지난 위치를 찾습니다.
 *
 * @example
 * findCaret('1,500', 2, extractNumber); // 3
 */
export function findCaret(
  formatted: string,
  rawCaret: number,
  parse: (formattedValue: string) => string
): number {
  for (let i = 0; i <= formatted.length; i++) {
    if (parse(formatted.slice(0, i)).length >= rawCaret) return i;
  }

  return formatted.length;
}
