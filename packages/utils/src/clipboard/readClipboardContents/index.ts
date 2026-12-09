import { isClient } from '../../device/isClient';

interface ReadClipboardContentsOptions {
  throwOnError?: boolean;
}

async function readContents(): Promise<ClipboardItems> {
  if (!isClient()) {
    throw new Error('클라이언트 환경에서만 실행 할 수 있습니다.');
  }

  const canRead =
    'clipboard' in window.navigator && 'read' in window.navigator.clipboard;

  if (!canRead) {
    throw new Error('브라우저가 Clipboard API의 read를 지원하지 않습니다.');
  }

  try {
    const contents = await navigator.clipboard.read();
    return contents;
  } catch (err: any) {
    throw new Error(
      `클립보드에서 데이터를 읽어오는데 실패했습니다. message: ${err.message}`,
      { cause: err }
    );
  }
}

/**
 * @description 클립보드에 저장된 텍스트를 포함한 html, 이미지 등 다양한 유형의 컨텐츠를 읽어오는 함수입니다.
 * 클라이언트 환경에서만 실행 가능합니다.
 * `navigator.clipboard` 는 https(`localhost` 포함)에서만 제공되므로, http 에서는 읽을 수 없습니다.
 *
 * @param {{ throwOnError?: true }} [options] - 읽기 옵션입니다.
 * @param {true} [options.throwOnError=true] - 실패 시 에러를 던집니다.
 * @returns {Promise<ClipboardItems>} 클립보드에서 읽어온 콘텐츠 목록을 반환합니다.
 *
 * @throws {Error} 클라이언트 환경이 아닌 경우 에러를 발생시킵니다.
 * @throws {Error} 브라우저가 Clipboard API를 지원하지 않는 경우 에러를 발생시킵니다.
 * @throws {Error} 클립보드에서 콘텐츠를 읽어오는 도중 에러가 발생할 경우 예외를 던집니다.
 *
 * @example
 * const contents = await readClipboardContents();
 */
export function readClipboardContents(options?: {
  throwOnError?: true;
}): Promise<ClipboardItems>;

/**
 * @description 클립보드에 저장된 텍스트를 포함한 html, 이미지 등 다양한 유형의 컨텐츠를 읽어오는 함수입니다.
 * 클라이언트 환경에서만 실행 가능합니다.
 * `navigator.clipboard` 는 https(`localhost` 포함)에서만 제공되므로, http 에서는 읽을 수 없습니다.
 *
 * `throwOnError` 가 `false` 면 실패해도 에러를 던지지 않고 `null` 을 반환합니다.
 *
 * @param {ReadClipboardContentsOptions} options - 읽기 옵션입니다.
 * @param {boolean} options.throwOnError - `false` 면 실패 시 에러 대신 `null` 을 반환합니다.
 * @returns {Promise<ClipboardItems | null>} 클립보드에서 읽어온 콘텐츠 목록을, 실패하면 `null` 을 반환합니다.
 *
 * @example
 * const contents = await readClipboardContents({ throwOnError: false });
 */
export function readClipboardContents(
  options: ReadClipboardContentsOptions
): Promise<ClipboardItems | null>;

export async function readClipboardContents({
  throwOnError = true,
}: ReadClipboardContentsOptions = {}): Promise<ClipboardItems | null> {
  try {
    return await readContents();
  } catch (err) {
    if (throwOnError) throw err;
    return null;
  }
}
