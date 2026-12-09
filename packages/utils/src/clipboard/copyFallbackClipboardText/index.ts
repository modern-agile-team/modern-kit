interface CopyFallbackClipboardTextOptions {
  throwOnError?: boolean;
}

/**
 * @description 클립보드에 텍스트를 복사하는 폴백 함수입니다.
 * `navigator.clipboard` API가 지원되지 않는 환경에서 사용할 수 있습니다.
 *
 * 텍스트 영역(`textarea`)을 생성하고, 해당 영역에 텍스트를 입력한 후 `document.execCommand('copy')`로 복사합니다.
 * 복사 후에는 원래 포커스를 되돌립니다.
 *
 * @remarks
 * - `execCommand`가 `false`를 반환하면 복사에 실패한 것으로 보고 에러를 던집니다.
 * - iOS는 16px 미만 입력란에 포커스하면 화면을 확대하므로, 숨긴 입력란의 글자 크기를 `12pt`로 지정합니다.
 *
 * @param {string} value - 클립보드에 복사할 텍스트 값입니다.
 * @param {{ throwOnError?: true }} [options] - 복사 옵션입니다.
 * @param {true} [options.throwOnError=true] - 실패 시 에러를 던집니다.
 * @returns {string} 복사된 텍스트를 반환합니다.
 *
 * @throws {Error} 클립보드에 텍스트를 복사하지 못하면 예외를 던집니다. 원본 에러는 `cause`에 담깁니다.
 *
 * @example
 * const copiedText = copyFallbackClipboardText('Hello, World!');
 */
export function copyFallbackClipboardText(
  value: string,
  options?: { throwOnError?: true }
): string;

/**
 * @description 클립보드에 텍스트를 복사하는 폴백 함수입니다.
 * `throwOnError`가 `false`면 실패해도 에러를 던지지 않고 `null`을 반환합니다.
 *
 * 텍스트 영역(`textarea`)을 생성하고, 해당 영역에 텍스트를 입력한 후 `document.execCommand('copy')`로 복사합니다.
 * 복사 후에는 원래 포커스를 되돌립니다.
 *
 * @param {string} value - 클립보드에 복사할 텍스트 값입니다.
 * @param {CopyFallbackClipboardTextOptions} options - 복사 옵션입니다.
 * @param {boolean} options.throwOnError - `false`면 실패 시 에러 대신 `null`을 반환합니다.
 * @returns {string | null} 복사된 텍스트를, 실패하면 `null`을 반환합니다.
 *
 * @example
 * const copiedText = copyFallbackClipboardText('Hello', { throwOnError: false });
 * if (copiedText === null) showToast('복사에 실패했습니다.');
 */
export function copyFallbackClipboardText(
  value: string,
  options: CopyFallbackClipboardTextOptions
): string | null;

export function copyFallbackClipboardText(
  value: string,
  { throwOnError = true }: CopyFallbackClipboardTextOptions = {}
): string | null {
  const activeElement = document.activeElement as HTMLElement | null;
  const textArea = document.createElement('textarea');

  textArea.value = value;
  textArea.setAttribute('readonly', '');
  textArea.style.position = 'fixed';
  textArea.style.top = '0';
  textArea.style.left = '0';
  textArea.style.opacity = '0';
  textArea.style.fontSize = '12pt';

  document.body.appendChild(textArea);
  textArea.focus();
  textArea.select();
  textArea.setSelectionRange(0, value.length);

  try {
    if (!document.execCommand('copy')) {
      throw new Error('execCommand 가 false 를 반환했습니다.');
    }

    return value;
  } catch (err: any) {
    if (throwOnError) {
      throw new Error(
        `클립보드에 복사하는데 실패했습니다. message: ${err.message}`,
        { cause: err }
      );
    }

    return null;
  } finally {
    document.body.removeChild(textArea);
    activeElement?.focus();
  }
}
