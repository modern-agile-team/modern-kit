import { noop } from '../../common/noop';
import { convertImageToBlob } from '../../file/convertImageToBlob';
import { isClient } from '../../device/isClient';

interface CopyClipboardImageOptions {
  throwOnError?: boolean;
}

/**
 * @description 이미지를 png Blob 으로 바꿔 `clipboard.write` 로 복사합니다. (`clipboard.write` 는 png 이미지를 지원합니다)
 *
 * 최신 Safari 는 사용자 동작 후 짧은 시간 안에 호출한 `write` 만 허용하므로, `src` 와 Blob 을 기다리지 않고 Promise 를 `ClipboardItem` 에 넘겨 `write` 를 바로 호출합니다.
 * `write` 는 Blob 을 기다린 뒤 실패하므로, Blob 생성이 실패하면 그 에러가 먼저 전달됩니다.
 *
 * @see https://developer.mozilla.org/en-US/docs/Web/API/Clipboard/write
 */
async function writeClipboardImage(
  src: string | Promise<string>
): Promise<Blob> {
  if (!isClient()) {
    throw new Error('클라이언트 환경에서만 실행 할 수 있습니다.');
  }

  const canWriteImage =
    'clipboard' in window.navigator && 'write' in window.navigator.clipboard;

  if (!canWriteImage) {
    throw new Error('브라우저가 Clipboard API의 write를 지원하지 않습니다.');
  }

  const blobPromise = Promise.resolve(src).then((url) =>
    convertImageToBlob(url, 'png')
  );
  blobPromise.catch(noop);

  try {
    const [, blob] = await Promise.all([
      navigator.clipboard.write([
        new ClipboardItem({ 'image/png': blobPromise }),
      ]),
      blobPromise,
    ]);

    return blob;
  } catch (err: any) {
    throw new Error(
      `클립보드에 복사하는데 실패했습니다. message: ${err.message}`,
      { cause: err }
    );
  }
}

/**
 * @description 클립보드에 이미지를 복사하는 함수입니다.
 * 클라이언트 환경에서만 실행 가능하며, `navigator.clipboard` API와 `ClipboardItem`을 지원하는 경우 해당 API를 사용합니다.
 *
 * `navigator.clipboard` 는 https(`localhost` 포함)에서만 제공되므로, http 에서는 복사할 수 없습니다.
 *
 * 최신 Safari(iOS 웹뷰 포함)는 클릭 등 사용자 동작 후 짧은 시간(테스트 시 5초 미만) 안에 호출한 복사만 허용하며, 구버전은 `await` 한 번에도 거부합니다.
 * 응답 시간은 보장할 수 없고 버전마다 동작이 달라, 안전하게 복사하려면 호출 전에 `await` 하지 말고 비동기로 얻는 URL은 Promise 그대로 넘기는 방식을 권장합니다.
 * @see https://bugs.webkit.org/show_bug.cgi?id=222262
 *
 * Promise/await 로 값을 기다리는 동안 다른 값을 복사하면, 대기 중인 복사는 실패합니다. (브라우저 공통)
 *
 * @param {string | Promise<string>} src - 클립보드에 복사할 이미지의 URL 또는 URL 을 반환하는 Promise 입니다.
 * @param {{ throwOnError?: true }} [options] - 이미지 복사 옵션입니다.
 * @param {true} [options.throwOnError=true] - 실패 시 에러를 던집니다.
 * @returns {Promise<Blob>} 복사한 이미지 Blob 을 반환합니다.
 *
 * @throws {Error} 클라이언트 환경이 아닌 경우 에러를 발생시킵니다.
 * @throws {Error} 브라우저가 이미지 복사(`clipboard.write`)를 지원하지 않는 경우 에러를 발생시킵니다.
 * @throws {Error} 클립보드에 이미지를 복사하는 도중 에러가 발생할 경우 예외를 던집니다.
 *
 * @example
 * const imageBlob = await copyClipboardImage('https://example.com/image.png');
 * console.log(`Copied image: ${imageBlob}`);
 *
 * @example
 * // Safari 에서는 copyClipboardImage 호출 전 await 이 길어지면(느린 API 응답 등) 사용자 동작이 만료되어 거부됩니다. (NotAllowedError)
 *
 * const imageBlob = await copyClipboardImage('https://example.com/image.png');
 *
 * // ❌ 호출 전에 await 하면 Safari 에서 실패합니다.
 * const src = await fetchImageUrl();
 * await copyClipboardImage(src);
 *
 * // ✅ Promise 를 그대로 넘깁니다.
 * await copyClipboardImage(fetchImageUrl());
 */
export function copyClipboardImage(
  src: string | Promise<string>,
  options?: { throwOnError?: true }
): Promise<Blob>;

/**
 * @description 클립보드에 이미지를 복사하는 함수입니다.
 *  `throwOnError` 가 `false` 면 실패해도 에러를 던지지 않고 `null` 을 반환합니다.
 *
 * 클라이언트 환경에서만 실행 가능하며, `navigator.clipboard` API와 `ClipboardItem`을 지원하는 경우 해당 API를 사용합니다.
 *
 * `navigator.clipboard` 는 https(`localhost` 포함)에서만 제공되므로, http 에서는 복사할 수 없습니다.
 *
 * 최신 Safari(iOS 웹뷰 포함)는 클릭 등 사용자 동작 후 짧은 시간(테스트 시 5초 미만) 안에 호출한 복사만 허용하며, 구버전은 `await` 한 번에도 거부합니다.
 * 응답 시간은 보장할 수 없고 버전마다 동작이 달라, 안전하게 복사하려면 호출 전에 `await` 하지 말고 비동기로 얻는 URL은 Promise 그대로 넘기는 방식을 권장합니다.
 * @see https://bugs.webkit.org/show_bug.cgi?id=222262
 *
 * Promise/await 로 값을 기다리는 동안 다른 값을 복사하면, 대기 중인 복사는 실패합니다. (브라우저 공통)
 *
 * @param {string | Promise<string>} src - 클립보드에 복사할 이미지의 URL 또는 URL 을 반환하는 Promise 입니다.
 * @param {CopyClipboardImageOptions} options - 이미지 복사 옵션입니다.
 * @param {boolean} options.throwOnError - `false` 면 실패 시 에러 대신 `null` 을 반환합니다.
 * @returns {Promise<Blob | null>} 복사한 이미지 Blob 을, 실패하면 `null` 을 반환합니다.
 *
 * @example
 * const imageBlob = await copyClipboardImage(src, { throwOnError: false });
 * if (imageBlob === null) showToast('복사에 실패했습니다.');
 *
 * @example
 * // Safari에서는 copyClipboardImage 호출 전 await 이 길어지면(느린 API 응답 등) 사용자 동작이 만료되어 거부됩니다. (NotAllowedError)
 * // ❌ 호출 전에 await 하면 Safari 에서 실패합니다.
 * const src = await fetchImageUrl();
 * await copyClipboardImage(src);
 *
 * // ✅ Promise 를 그대로 넘겨주세요.
 * await copyClipboardImage(fetchImageUrl());
 */
export function copyClipboardImage(
  src: string | Promise<string>,
  options: CopyClipboardImageOptions
): Promise<Blob | null>;

export async function copyClipboardImage(
  src: string | Promise<string>,
  { throwOnError = true }: CopyClipboardImageOptions = {}
): Promise<Blob | null> {
  try {
    return await writeClipboardImage(src);
  } catch (err) {
    if (throwOnError) throw err;
    return null;
  }
}
