import type { SharedPkPayload, TestResult } from './types';

function toBase64Url(str: string): string {
  const bytes = new TextEncoder().encode(str);
  let binary = '';
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

function fromBase64Url(b64url: string): string {
  const padded = b64url.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((b64url.length + 3) % 4);
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new TextDecoder().decode(bytes);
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
      id: typeof parsed.id === 'string' ? parsed.id.slice(0, 12) : 'HP-0000',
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
      : 'https://humanpass.app/');
  const token = encodePkPayload(resultToPkPayload(result));
  const url = new URL(base);
  url.searchParams.set('pk', token);
  return url.toString();
}

export function buildShareCopy(result: TestResult, shareUrl: string): string {
  const verdictText = result.passed ? '通过图灵测试' : '图灵测试直接翻车';
  return `我刚做完「TURING TESTING」，人机相似度 ${result.botScore.toFixed(1)}%（${result.tier.title} · ${verdictText}）！不服来测测你是不是人机 👉 ${shareUrl}`;
}
