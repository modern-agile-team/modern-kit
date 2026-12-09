import type { ChangeEvent } from 'react';
import { useControllableState } from '../useControllableState';
import { usePreservedCallback } from '../usePreservedCallback';
import { deleteBesideCaret, findCaret, toRaw } from './useFormattedInput.utils';

export interface UseFormattedInputOptions {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string, formattedValue: string) => void;
  format: (value: string) => string;
  parse: (formattedValue: string) => string;
}

export interface UseFormattedInputReturnType {
  formattedValue: string;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
  rawValue: string;
  setRawValue: (rawValue: string) => void;
}

/**
 * @description input에 입력하는 값을 포맷(쉼표, 하이픈 등)해 보여주면서, 커서는 입력하던 자리에 그대로 두는 훅입니다.
 *
 * @remarks
 * value를 바깥에서 포맷해서 넘기면, 포맷한 값이 입력 직후의 input 값과 다를 때 React가 input에 value를 새로 넣습니다.
 * 브라우저는 코드로 value가 바뀌면 커서를 맨 끝으로 옮기므로, 쉼표가 생기거나 빠지는 순간 커서가 끝으로 이동합니다.
 *
 * 이 훅은 onChange에서 input 값을 직접 포맷한 뒤, 커서 앞의 "포맷 전 글자 수"가 같아지는 위치로 커서를 다시 옮깁니다.
 * 이후 렌더링에서 value가 이미 input 값과 같으므로 React가 input을 건드리지 않아 커서가 유지됩니다.
 *
 * @remarks
 * 쉼표·하이픈 같은 형식 문자를 지우면 지운 방향의 옆 글자를 대신 지웁니다. 예: `'1,|500'` 에서 Backspace → `'|500'`
 * - 입력 직후 값이 한 글자 줄었는데 포맷 전 값이 그대로면 형식 문자만 지운 것으로 판단합니다.
 *
 * @remarks
 * - 한글처럼 조합 중인 입력에는 쓰지 않습니다. 숫자 위주의 필드(금액, 전화번호, 카드번호 등)에 맞춰져 있습니다.
 * - `type="number"`, `type="email"` 처럼 커서 지정을 지원하지 않는 input 에서는 커서를 옮기지 않습니다.
 *
 * @param {UseFormattedInputOptions} options - 훅 옵션
 * @param {string} [options.value] - 포맷 전 값. 넘기면 controlled로 동작합니다.
 * @param {string} [options.defaultValue=''] - uncontrolled일 때 포맷 전 값의 초기값
 * @param {(value: string, formattedValue: string) => void} [options.onValueChange] - 포맷 전 값이 바뀔 때 포맷 전 값과 포맷된 값을 넘겨 호출합니다.
 * @param {(value: string) => string} options.format - 포맷 전 값을 화면에 보일 값으로 바꿉니다. 예: `'10000'` → `'10,000'`
 * @param {(formattedValue: string) => string} options.parse - 화면에 보이는 값을 포맷 전 값으로 되돌립니다. 예: `'10,000'` → `'10000'`
 * 커서 위치를 계산할 때 `'1,5'` 처럼 잘린 값에도 호출하므로, 형식 문자만 빼는 함수여야 합니다.
 *
 * @returns {UseFormattedInputReturnType} input에 넘길 `formattedValue`, `onChange` 와 포맷 전 값을 다루는 `rawValue`, `setRawValue`.
 * - `formattedValue`: 화면에 보일 포맷된 값
 * - `onChange`: input 의 change 이벤트 핸들러
 * - `rawValue`: 포맷 전 값
 * - `setRawValue`: 포맷 전 값을 직접 바꿉니다. 리셋 버튼 등에서 씁니다.
 *
 * @example
 * // controlled: 바깥 상태에는 포맷 전 값('10000')이 들어갑니다.
 * const [amount, setAmount] = useState('');
 * const { formattedValue, onChange, setRawValue } = useFormattedInput({
 *   value: amount,
 *   onValueChange: setAmount,
 *   format: formatNumberWithCommas,
 *   parse: extractNumber,
 * });
 *
 * <input inputMode="numeric" value={formattedValue} onChange={onChange} />
 * <button onClick={() => setRawValue('')}>지우기</button>
 *
 * @example
 * // uncontrolled: 포맷 전 값은 rawValue 로 읽습니다.
 * const { formattedValue, onChange, rawValue } = useFormattedInput({
 *   format: formatPhoneNumber,
 *   parse: extractNumber,
 * });
 *
 * <input inputMode="tel" value={formattedValue} onChange={onChange} />
 * <button onClick={() => submit(rawValue)}>저장</button>
 */
export function useFormattedInput({
  value,
  defaultValue = '',
  onValueChange,
  format,
  parse,
}: UseFormattedInputOptions): UseFormattedInputReturnType {
  const [rawValue, setControllableValue] = useControllableState({
    value,
    defaultValue,
  });

  const setRawValue = usePreservedCallback((nextRawValue: string) => {
    if (nextRawValue === rawValue) return;

    setControllableValue(nextRawValue);
    onValueChange?.(nextRawValue, format(nextRawValue));
  });

  const onChange = (event: ChangeEvent<HTMLInputElement>) => {
    const input = event.target;
    let next = toRaw(input, parse);

    const isFormatCharDeleted =
      input.value.length === format(rawValue).length - 1 &&
      next.value === rawValue;

    if (isFormatCharDeleted) {
      next = deleteBesideCaret(
        next,
        (event.nativeEvent as InputEvent).inputType
      );
    }

    const formatted = format(next.value);

    if (formatted !== input.value) {
      const caret = findCaret(formatted, next.caret, parse);
      const isSelectable = input.selectionStart !== null;

      input.value = formatted;

      if (isSelectable) {
        input.setSelectionRange(caret, caret);
      }
    }

    setRawValue(parse(formatted));
  };

  return {
    formattedValue: format(rawValue),
    onChange,
    rawValue,
    setRawValue,
  };
}
