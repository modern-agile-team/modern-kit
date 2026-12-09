import { noop } from '../../common/noop';
import { isClient } from '../../device/isClient';
import { isString } from '../../validator/isString';
import { copyFallbackClipboardText } from '../copyFallbackClipboardText';

interface CopyClipboardTextOptions {
  throwOnError?: boolean;
}

const toCopyError = (err: any) =>
  new Error(`클립보드에 복사하는데 실패했습니다. message: ${err.message}`, {
    cause: err,
  });

/**
 * @description `Promise` 값을 기다리지 않고 `ClipboardItem` 에 넘겨 `clipboard.write` 를 바로 호출합니다.
 * 최신 Safari 는 사용자 동작 후 짧은 시간 안에 호출한 `write` 만 허용하기 때문입니다.
 *
 * `write` 는 `value` 를 기다린 뒤 실패하므로, `value` 가 먼저 실패하면 `write` 의 에러 대신 `value` 의 에러를 던집니다.
 */
async function writeClipboardTextPromise(value: Promise<string>) {
  const blobPromise = value.then(
    (text) => new Blob([text], { type: 'text/plain' })
  );
  blobPromise.catch(noop);

  const [, text] = await Promise.all([
    navigator.clipboard.write([
      new ClipboardItem({ 'text/plain': blobPromise }),
    ]),
    value,
  ]);

  return text;
}

/**
 * @description 환경에 맞는 방법으로 텍스트를 복사합니다.
 * - `navigator.clipboard` 가 없으면 `copyFallbackClipboardText` 로 복사합니다.
 * - 문자열은 `writeText` 로 복사합니다.
 * - `Promise` 는 `write` 로 복사하고, `write` 가 없는 브라우저에서는 값을 기다린 뒤 `writeText` 로 복사합니다.
 */
async function writeClipboardText(
  value: string | Promise<string>
): Promise<string> {
  if (!isClient()) {
    throw new Error('클라이언트 환경에서만 실행 할 수 있습니다.');
  }

  if (!('clipboard' in window.navigator)) {
    const text = await Promise.resolve(value).catch((err) => {
      throw toCopyError(err);
    });

    return copyFallbackClipboardText(text);
  }

  try {
    if (isString(value)) {
      await navigator.clipboard.writeText(value);
      return value;
    }

    if (typeof navigator.clipboard.write !== 'function') {
      const text = await value;
      await navigator.clipboard.writeText(text);
      return text;
    }

    return await writeClipboardTextPromise(value);
  } catch (err) {
    throw toCopyError(err);
  }
}

/**
 * @description 클립보드에 텍스트를 복사하는 함수입니다.
 * 클라이언트 환경에서만 실행 가능하며, `navigator.clipboard` API를 지원하는 경우 해당 API를 사용합니다.
 *
 * 지원되지 않는 환경에서는 `copyFallbackClipboardText`(`textarea` 와 `execCommand`)로 복사합니다.
 * `navigator.clipboard` 는 https(`localhost` 포함)에서만 제공되므로, http 에서는 항상 이 방식으로 복사합니다. (이때 Promise 값은 Safari 에서 실패합니다)
 *
 * @remarks
 * - 최신 Safari(iOS 웹뷰 포함)는 클릭 등 사용자 동작 후 짧은 시간(테스트 시 5초 미만) 안에 호출한 복사만 허용하며, 구버전은 `await` 한 번에도 거부합니다.
 *   안전하게 복사하려면 호출 전에 `await` 하지 말고, 비동기로 얻는 값은 Promise 그대로 넘기는 방식을 권장합니다.
 * - Promise 를 넘기거나 호출 전에 `await` 로 값을 기다리는 동안 다른 값을 복사하면, 대기 중인 복사는 실패합니다. (브라우저 공통)
 *
 * @see https://bugs.webkit.org/show_bug.cgi?id=222262
 *
 * @param {string | Promise<string>} value - 클립보드에 복사할 텍스트 또는 텍스트를 반환하는 Promise 입니다.
 * @param {{ throwOnError?: true }} [options] - 복사 옵션입니다.
 * @param {true} [options.throwOnError=true] - 실패 시 에러를 던집니다.
 * @returns {Promise<string>} 복사된 텍스트를 반환합니다.
 *
 * @throws {Error} 클라이언트 환경이 아닌 경우 에러를 발생시킵니다.
 * @throws {Error} 클립보드에 텍스트를 복사하는 도중 에러가 발생할 경우 예외를 던집니다. 원본 에러는 `cause` 에 담깁니다.
 *
 * @example
 * const copiedText = await copyClipboardText('Hello, World!');
 *
 * @example
 * // ❌ 호출 전에 await 하면 Safari 에서 실패할 수 있습니다.
 * const url = await fetchShareUrl();
 * await copyClipboardText(url);
 *
 * // ✅ Promise 를 그대로 넘겨주세요.
 * await copyClipboardText(fetchShareUrl());
 */
export function copyClipboardText(
  value: string | Promise<string>,
  options?: { throwOnError?: true }
): Promise<string>;

/**
 * @description 클립보드에 텍스트를 복사하는 함수입니다.
 * `throwOnError` 가 `false` 면 실패해도 에러를 던지지 않고 `null` 을 반환합니다.
 *
 * 클라이언트 환경에서만 실행 가능하며, `navigator.clipboard` API를 지원하는 경우 해당 API를 사용합니다.
 * 지원되지 않는 환경에서는 `copyFallbackClipboardText`(`textarea` 와 `execCommand`)로 복사합니다.
 *
 * @param {string | Promise<string>} value - 클립보드에 복사할 텍스트 또는 텍스트를 반환하는 Promise 입니다.
 * @param {CopyClipboardTextOptions} options - 복사 옵션입니다.
 * @param {boolean} options.throwOnError - `false` 면 실패 시 에러 대신 `null` 을 반환합니다.
 * @returns {Promise<string | null>} 복사된 텍스트를, 실패하면 `null` 을 반환합니다.
 *
 * @example
 * const copiedText = await copyClipboardText('Hello', { throwOnError: false });
 * if (copiedText === null) showToast('복사에 실패했습니다.');
 */
export function copyClipboardText(
  value: string | Promise<string>,
  options: CopyClipboardTextOptions
): Promise<string | null>;

export async function copyClipboardText(
  value: string | Promise<string>,
  { throwOnError = true }: CopyClipboardTextOptions = {}
): Promise<string | null> {
  try {
    return await writeClipboardText(value);
  } catch (err) {
    if (throwOnError) throw err;
    return null;
  }
}
