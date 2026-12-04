import type { SharedPkPayload, TestResult } from './types';

const B64_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';

/**
 * Pure TypeScript UTF-8 -> Base64URL encoder.
 * Works identically in Web browsers, WeChat Mini Program (iOS/Android/DevTools),
 * and React Native without relying on btoa/atob/TextEncoder globals.
 */
function utf8ToBytes(str: string): number[] {
  const bytes: number[] = [];
  for (let i = 0; i < str.length; i += 1) {
    let code = str.charCodeAt(i);
    if (code >= 0xd800 && code <= 0xdbff && i + 1 < str.length) {
      const next = str.charCodeAt(i + 1);
      if (next >= 0xdc00 && next <= 0xdfff) {
        code = ((code - 0xd800) << 10) + (next - 0xdc00) + 0x10000;
        i += 1;
      }
    }
    if (code < 0x80) {
      bytes.push(code);
    } else if (code < 0x800) {
      bytes.push(0xc0 | (code >> 6), 0x80 | (code & 0x3f));
    } else if (code < 0x10000) {
      bytes.push(
        0xe0 | (code >> 12),
        0x80 | ((code >> 6) & 0x3f),
        0x80 | (code & 0x3f),
      );
    } else {
      bytes.push(
        0xf0 | (code >> 18),
        0x80 | ((code >> 12) & 0x3f),
        0x80 | ((code >> 6) & 0x3f),
        0x80 | (code & 0x3f),
      );
    }
  }
  return bytes;
}

function bytesToUtf8(bytes: number[]): string {
  let out = '';
  let i = 0;
  while (i < bytes.length) {
    const b1 = bytes[i++];
    if (b1 < 0x80) {
      out += String.fromCharCode(b1);
    } else if ((b1 & 0xe0) === 0xc0) {
      const b2 = bytes[i++];
      out += String.fromCharCode(((b1 & 0x1f) << 6) | (b2 & 0x3f));
    } else if ((b1 & 0xf0) === 0xe0) {
      const b2 = bytes[i++];
      const b3 = bytes[i++];
      out += String.fromCharCode(
        ((b1 & 0x0f) << 12) | ((b2 & 0x3f) << 6) | (b3 & 0x3f),
      );
    } else {
      const b2 = bytes[i++];
      const b3 = bytes[i++];
      const b4 = bytes[i++];
      const cp =
        (((b1 & 0x07) << 18) |
          ((b2 & 0x3f) << 12) |
          ((b3 & 0x3f) << 6) |
          (b4 & 0x3f)) -
        0x10000;
      out += String.fromCharCode(0xd800 + (cp >> 10), 0xdc00 + (cp & 0x3ff));
    }
  }
  return out;
}

function toBase64Url(str: string): string {
  const bytes = utf8ToBytes(str);
  let out = '';
  for (let i = 0; i < bytes.length; i += 3) {
    const b0 = bytes[i];
    const has1 = i + 1 < bytes.length;
    const has2 = i + 2 < bytes.length;
    const b1 = has1 ? bytes[i + 1] : 0;
    const b2 = has2 ? bytes[i + 2] : 0;

    out += B64_CHARS[b0 >> 2];
    out += B64_CHARS[((b0 & 3) << 4) | (b1 >> 4)];
    if (has1) out += B64_CHARS[((b1 & 15) << 2) | (b2 >> 6)];
    if (has2) out += B64_CHARS[b2 & 63];
  }
  return out;
}

function fromBase64Url(b64url: string): string {
  const clean = b64url.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
  const bytes: number[] = [];
  for (let i = 0; i < clean.length; i += 4) {
    const c0 = B64_CHARS.indexOf(clean[i]);
    const c1 = B64_CHARS.indexOf(clean[i + 1]);
    const c2 = i + 2 < clean.length ? B64_CHARS.indexOf(clean[i + 2]) : -1;
    const c3 = i + 3 < clean.length ? B64_CHARS.indexOf(clean[i + 3]) : -1;
    if (c0 < 0 || c1 < 0) throw new Error('Invalid base64url');
    bytes.push((c0 << 2) | (c1 >> 4));
    if (c2 >= 0) bytes.push(((c1 & 15) << 4) | (c2 >> 2));
    if (c3 >= 0) bytes.push(((c2 & 3) << 6) | c3);
  }
  return bytesToUtf8(bytes);
}

export function resultToPkPayload(result: TestResult): SharedPkPayload {
  return {
    v: 1,
    n: result.name.slice(0, 16) || '匿名人类',
    s: result.botScore,
    a: [
      result.axes.coldLogic,
      result.axes.mechanical,
      result.axes.emotionalChaos,
      result.axes.humanChill,
    ],
    t: result.tier.id,
    m: result.mode,
    e: result.evidence.slice(0, 64),
    id: result.specimenNo,
  };
}

export function encodePkPayload(payload: SharedPkPayload): string {
  return toBase64Url(JSON.stringify(payload));
}

export function decodePkPayload(encoded: string): SharedPkPayload | null {
  try {
    if (!encoded || encoded.length > 600) return null;
    const json = fromBase64Url(encoded);
    const parsed = JSON.parse(json) as Partial<SharedPkPayload>;
    if (
      parsed.v !== 1 ||
      typeof parsed.n !== 'string' ||
      typeof parsed.s !== 'number' ||
      !Array.isArray(parsed.a) ||
      parsed.a.length !== 4 ||
      typeof parsed.t !== 'string' ||
      (parsed.m !== 'quick' && parsed.m !== 'deep')
    ) {
      return null;
    }
    return {
      v: 1,
      n: parsed.n.slice(0, 16) || '神秘好友',
      s: Math.max(0, Math.min(99.9, Number(parsed.s.toFixed(1)))),
      a: [
        Math.round(Number(parsed.a[0]) || 50),
        Math.round(Number(parsed.a[1]) || 50),
        Math.round(Number(parsed.a[2]) || 50),
        Math.round(Number(parsed.a[3]) || 50),
      ],
      t: parsed.t,
      m: parsed.m,
      e: typeof parsed.e === 'string' ? parsed.e.slice(0, 64) : '',
      id: typeof parsed.id === 'string' ? parsed.id.slice(0, 12) : 'TR-0000',
    };
  } catch {
    return null;
  }
}

export function buildShareUrl(result: TestResult, originUrl?: string): string {
  const base =
    originUrl ??
    (typeof window !== 'undefined'
      ? `${window.location.origin}${window.location.pathname}`
      : 'https://turingtesting.app/');
  const token = encodePkPayload(resultToPkPayload(result));
  const sep = base.includes('?') ? '&' : '?';
  return `${base}${sep}pk=${encodeURIComponent(token)}`;
}

export function buildShareCopy(result: TestResult, shareUrl: string): string {
  const verdictText = result.passed ? '通过图灵测试' : '图灵测试直接翻车';
  return `我刚做完「TURING TESTING」，人机相似度 ${result.botScore.toFixed(1)}%（${result.tier.title} · ${verdictText}）！不服来测测你是不是人机 👉 ${shareUrl}`;
}

export function buildWeappShareTitle(result: TestResult): string {
  return `我的人机相似度 ${result.botScore.toFixed(1)}%（${result.tier.title}），敢来测测你吗？`;
}
