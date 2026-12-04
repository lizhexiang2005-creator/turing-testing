import Taro from '@tarojs/taro';
import {
  getTierById,
  type DualRelationVerdict,
  type FourAxesScore,
  type SharedPkPayload,
  type TestResult,
} from '@turing/core';

const W = 1080;
const H = 1440;

const FONT_SERIF = '"Songti SC", "STSong", serif';
const FONT_SANS = '"PingFang SC", -apple-system, sans-serif';
const FONT_MONO = '"Menlo", "Courier New", monospace';

function seededRandom(seedStr: string) {
  let h = 2166136261;
  for (let i = 0; i < seedStr.length; i += 1) {
    h ^= seedStr.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return () => {
    h += 0x6d2b79f5;
    let t = Math.imul(h ^ (h >>> 15), 1 | h);
    t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function drawRoundedRect(
  ctx: any,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function wrapText(ctx: any, text: string, maxWidth: number): string[] {
  const lines: string[] = [];
  const noLineStart = new Set(['。', '，', '、', '！', '？', '」', '”', '）', '；', '：']);
  let current = '';
  for (const ch of text) {
    const next = current + ch;
    if (ctx.measureText(next).width > maxWidth && current.length > 0 && !noLineStart.has(ch)) {
      lines.push(current);
      current = ch;
    } else {
      current = next;
    }
  }
  if (current) lines.push(current);
  return lines;
}

export function paintGenerativeAura(
  ctx: any,
  x: number,
  y: number,
  w: number,
  h: number,
  axes: FourAxesScore,
  botScore: number,
  specimenNo: string,
  passed: boolean,
  radius = 24,
) {
  const rand = seededRandom(`${specimenNo}-${botScore}-${axes.coldLogic}`);
  const bgPaper = passed ? '#F7EFE0' : '#F4ECE6';
  const primary = passed ? '#1D6E52' : '#D13B2E';
  const secondary = passed ? '#E85A3C' : '#1E4ED8';
  const gold = '#F2BD2C';
  const ink = '#191716';

  const chaos = axes.emotionalChaos / 100;
  const logic = axes.coldLogic / 100;
  const chill = axes.humanChill / 100;

  ctx.save();
  drawRoundedRect(ctx, x, y, w, h, radius);
  ctx.clip();

  ctx.fillStyle = bgPaper;
  ctx.fillRect(x, y, w, h);

  // Soft wash ellipse
  const sx = x + w * (0.24 + rand() * 0.14);
  const sy = y + h * (0.46 + rand() * 0.14);
  ctx.save();
  ctx.translate(sx, sy);
  ctx.rotate((-12 + rand() * 24) * (Math.PI / 180));
  ctx.beginPath();
  ctx.ellipse(0, 0, w * (0.24 + chill * 0.08), h * (0.34 + chaos * 0.1), 0, 0, Math.PI * 2);
  ctx.fillStyle = secondary;
  ctx.globalAlpha = 0.22;
  ctx.fill();
  ctx.restore();

  // Organic Matisse cutout
  const bx = x + w * (0.62 + rand() * 0.12);
  const by = y + h * (0.48 + rand() * 0.12);
  const s = w / 900;
  ctx.beginPath();
  ctx.moveTo(bx - 140 * s, by + 35 * s);
  ctx.bezierCurveTo(bx - 90 * s, by - 120 * s, bx + 115 * s, by - 105 * s, bx + 155 * s, by + 18 * s);
  ctx.bezierCurveTo(bx + 190 * s, by + 135 * s, bx + 30 * s, by + 185 * s, bx - 78 * s, by + 142 * s);
  ctx.bezierCurveTo(bx - 165 * s, by + 110 * s, bx - 170 * s, by + 85 * s, bx - 140 * s, by + 35 * s);
  ctx.closePath();
  ctx.fillStyle = primary;
  ctx.globalAlpha = 0.9;
  ctx.fill();

  // Warm gold orb
  const ox = x + w * (0.44 + (rand() - 0.5) * 0.22);
  const oy = y + h * (0.30 + rand() * 0.16);
  ctx.beginPath();
  ctx.arc(ox, oy, (42 + chill * 32) * s, 0, Math.PI * 2);
  ctx.fillStyle = gold;
  ctx.globalAlpha = 0.94;
  ctx.fill();

  // Kandinsky precision arcs
  ctx.strokeStyle = ink;
  ctx.globalAlpha = 0.42 + logic * 0.45;
  ctx.lineWidth = Math.max(1.5, 3.4 * s);
  ctx.beginPath();
  ctx.arc(sx + 65 * s, y + h * 0.54, (56 + logic * 42) * s, 0, Math.PI * 2);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(x + 70 * s, y + h * (0.8 - logic * 0.14));
  ctx.lineTo(x + w - 70 * s, y + h * (0.26 + logic * 0.12));
  ctx.stroke();

  // Freehand ink ribbon
  ctx.globalAlpha = 0.84;
  ctx.lineWidth = Math.max(2, (5 + chaos * 3) * s);
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x + 54 * s, y + h * 0.68);
  ctx.quadraticCurveTo(x + w * 0.32, y + h * (0.28 - chaos * 0.14), x + w * 0.54, y + h * 0.56);
  ctx.quadraticCurveTo(x + w * 0.76, y + h * 0.84, x + w - 54 * s, y + h * 0.48);
  ctx.stroke();

  // Accent dots
  ctx.globalAlpha = 0.9;
  ctx.fillStyle = secondary;
  ctx.beginPath();
  ctx.arc(bx - 170 * s, y + h * 0.78, Math.max(4, 13 * s), 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = gold;
  ctx.beginPath();
  ctx.arc(x + 135 * s, y + 95 * s, Math.max(4, 15 * s), 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

function drawStamp(
  ctx: any,
  cx: number,
  cy: number,
  passed: boolean,
  specimenNo: string,
  color: string,
  bgColor: string,
) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate((-11 * Math.PI) / 180);

  ctx.beginPath();
  ctx.arc(0, 0, 92, 0, Math.PI * 2);
  ctx.fillStyle = bgColor;
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = color;
  ctx.stroke();

  ctx.save();
  ctx.setLineDash([7, 5]);
  ctx.beginPath();
  ctx.arc(0, 0, 78, 0, Math.PI * 2);
  ctx.lineWidth = 2;
  ctx.strokeStyle = color;
  ctx.stroke();
  ctx.restore();

  ctx.fillStyle = color;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  ctx.font = `bold 16px ${FONT_MONO}`;
  ctx.fillText(passed ? 'PASSED' : 'BOT ALERT', 0, -34);

  ctx.font = `bold 30px ${FONT_SERIF}`;
  ctx.fillText(passed ? '确认碳基' : '疑似人机', 0, 2);

  ctx.font = `bold 14px ${FONT_MONO}`;
  ctx.fillText(specimenNo, 0, 38);
  ctx.restore();
}

function queryCanvasNode(canvasId: string): Promise<any> {
  return new Promise((resolve, reject) => {
    const query = Taro.createSelectorQuery();
    query
      .select(`#${canvasId}`)
      .fields({ node: true, size: true })
      .exec((res) => {
        if (res && res[0] && res[0].node) {
          resolve(res[0].node);
        } else {
          reject(new Error('未找到海报画布节点'));
        }
      });
  });
}

export async function generateWeappPosterFile(
  canvasId: string,
  result: TestResult,
  friend?: SharedPkPayload | null,
  dualVerdict?: DualRelationVerdict | null,
  isDual = false,
): Promise<string> {
  const canvas = await queryCanvasNode(canvasId);
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');

  if (isDual && friend && dualVerdict) {
    drawDualPoster(ctx, result, friend, dualVerdict);
  } else {
    drawSinglePoster(ctx, result);
  }

  const fileRes = await Taro.canvasToTempFilePath({
    canvas,
    width: W,
    height: H,
    destWidth: W,
    destHeight: H,
    fileType: 'png',
    quality: 1,
  });

  return fileRes.tempFilePath;
}

function drawSinglePoster(ctx: any, result: TestResult) {
  const bgCanvas = result.passed ? '#F7F1E5' : '#F5EFEA';
  const ink = '#191716';
  const inkMuted = '#5B544C';
  const signal = result.passed ? '#1D6E49' : '#D13B2E';
  const signalBg = result.passed ? 'rgba(29, 110, 73, 0.11)' : 'rgba(209, 59, 46, 0.11)';

  ctx.fillStyle = bgCanvas;
  ctx.fillRect(0, 0, W, H);

  // Subtle corner pigment circles
  ctx.save();
  ctx.globalAlpha = 0.15;
  ctx.fillStyle = result.passed ? '#1D7A56' : '#2154C4';
  ctx.beginPath();
  ctx.arc(980, 140, 210, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#F2BD2C';
  ctx.beginPath();
  ctx.arc(100, 1340, 240, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  const cardX = 76;
  const cardY = 74;
  const cardW = W - 152;
  const cardH = H - 210;

  drawRoundedRect(ctx, cardX, cardY, cardW, cardH, 36);
  ctx.fillStyle = '#FFFDF8';
  ctx.fill();

  const innerX = cardX + 52;
  const innerW = cardW - 104;

  paintGenerativeAura(
    ctx,
    innerX,
    cardY + 52,
    innerW,
    430,
    result.axes,
    result.botScore,
    result.specimenNo,
    result.passed,
    26,
  );

  let y = cardY + 538;
  ctx.fillStyle = inkMuted;
  ctx.font = `500 22px ${FONT_MONO}`;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  const d = new Date(result.timestamp);
  const dateStr = `${d.getFullYear()}/${String(d.getMonth() + 1).padStart(2, '0')}/${String(
    d.getDate(),
  ).padStart(2, '0')}`;
  ctx.fillText(`TURING TEST REPORT · ${result.specimenNo} · ${dateStr}`, innerX, y);

  y += 56;
  ctx.fillStyle = ink;
  ctx.font = `bold 32px ${FONT_SANS}`;
  ctx.fillText(`受测者：${result.name || '匿名人类'}`, innerX, y);

  y += 100;
  ctx.fillStyle = ink;
  ctx.font = `bold 116px ${FONT_MONO}`;
  ctx.fillText(`${result.botScore.toFixed(1)}%`, innerX - 4, y);

  ctx.fillStyle = signal;
  ctx.font = `bold 26px ${FONT_SANS}`;
  ctx.fillText(`人机相似度 · 碳基含人量 ${(100 - result.botScore).toFixed(1)}%`, innerX, y + 74);

  drawStamp(ctx, innerX + innerW - 96, y - 8, result.passed, result.specimenNo, signal, signalBg);

  y += 146;
  ctx.fillStyle = ink;
  ctx.font = `bold 46px ${FONT_SERIF}`;
  ctx.fillText(result.tier.title, innerX, y);

  y += 54;
  ctx.fillStyle = inkMuted;
  ctx.font = `500 28px ${FONT_SANS}`;
  const commentLines = wrapText(ctx, result.tier.commentary, innerW);
  commentLines.forEach((line) => {
    ctx.fillText(line, innerX, y);
    y += 42;
  });

  y += 26;
  const pills = [
    { label: '逻辑冷酷', val: result.axes.coldLogic, dot: '#1E4ED8' },
    { label: '反应机械', val: result.axes.mechanical, dot: '#D13B2E' },
    { label: '情绪混沌', val: result.axes.emotionalChaos, dot: '#E88B2B' },
    { label: '碳基松弛', val: result.axes.humanChill, dot: '#1D6E49' },
  ];
  let px = innerX;
  pills.forEach((pill) => {
    const labelStr = `${pill.label} ${pill.val}`;
    ctx.font = `600 24px ${FONT_SANS}`;
    const pillW = ctx.measureText(labelStr).width + 64;
    drawRoundedRect(ctx, px, y, pillW, 50, 25);
    ctx.fillStyle = '#F5EFE3';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(px + 24, y + 25, 8, 0, Math.PI * 2);
    ctx.fillStyle = pill.dot;
    ctx.fill();
    ctx.fillStyle = ink;
    ctx.textAlign = 'left';
    ctx.fillText(labelStr, px + 42, y + 26);
    px += pillW + 14;
  });

  y += 86;
  ctx.fillStyle = signal;
  ctx.fillRect(innerX, y - 16, 6, 76);

  ctx.fillStyle = inkMuted;
  ctx.font = `500 25px ${FONT_SANS}`;
  const evLines = wrapText(ctx, `行为铁证：${result.evidence}`, innerW - 32);
  let evY = y + 4;
  evLines.slice(0, 2).forEach((line) => {
    ctx.fillText(line, innerX + 24, evY);
    evY += 38;
  });

  ctx.textAlign = 'center';
  ctx.fillStyle = inkMuted;
  ctx.font = `bold 26px ${FONT_SERIF}`;
  ctx.fillText('TURING TESTING — 测测你到底像不像人机', W / 2, H - 68);
}

function drawDualPoster(
  ctx: any,
  self: TestResult,
  friend: SharedPkPayload,
  verdict: DualRelationVerdict,
) {
  const friendTier = getTierById(friend.t);
  const ink = '#191716';
  const inkMuted = '#5B544C';

  ctx.fillStyle = '#FAF4E8';
  ctx.fillRect(0, 0, W, H);

  const cardX = 76;
  const cardY = 82;
  const cardW = W - 152;
  const cardH = H - 224;

  drawRoundedRect(ctx, cardX, cardY, cardW, cardH, 36);
  ctx.fillStyle = '#FFFDF8';
  ctx.fill();

  const innerX = cardX + 58;
  const innerW = cardW - 116;
  let y = cardY + 78;

  ctx.fillStyle = inkMuted;
  ctx.font = `bold 22px ${FONT_MONO}`;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(`TURING PK · GAP ${verdict.botGap.toFixed(1)}%`, innerX, y);

  y += 66;
  ctx.fillStyle = ink;
  ctx.font = `bold 48px ${FONT_SERIF}`;
  wrapText(ctx, verdict.headline, innerW).forEach((line) => {
    ctx.fillText(line, innerX, y);
    y += 64;
  });

  y += 12;
  ctx.fillStyle = inkMuted;
  ctx.font = `500 28px ${FONT_SANS}`;
  wrapText(ctx, verdict.summary, innerW).forEach((line) => {
    ctx.fillText(line, innerX, y);
    y += 42;
  });

  y += 38;
  const boxGap = 28;
  const boxW = (innerW - boxGap) / 2;
  const boxH = 300;
  const players = [
    {
      role: '我',
      name: self.name,
      score: self.botScore,
      title: self.tier.title,
      passed: self.passed,
      isWinner: verdict.winner === 'self',
    },
    {
      role: '好友',
      name: friend.n,
      score: friend.s,
      title: friendTier.title,
      passed: friendTier.passed,
      isWinner: verdict.winner === 'friend',
    },
  ];

  players.forEach((pl, idx) => {
    const bx = innerX + idx * (boxW + boxGap);
    drawRoundedRect(ctx, bx, y, boxW, boxH, 24);
    ctx.fillStyle = '#F7F1E5';
    ctx.fill();
    if (pl.isWinner) {
      ctx.lineWidth = 3.5;
      ctx.strokeStyle = '#1D6E49';
      ctx.stroke();
    }
    ctx.textAlign = 'left';
    ctx.fillStyle = pl.isWinner ? '#1D6E49' : inkMuted;
    ctx.font = `bold 24px ${FONT_SANS}`;
    ctx.fillText(pl.isWinner ? `${pl.role} · 活人胜出` : pl.role, bx + 28, y + 48);

    ctx.fillStyle = ink;
    ctx.font = `bold 34px ${FONT_SANS}`;
    ctx.fillText(pl.name.slice(0, 10), bx + 28, y + 100);

    ctx.fillStyle = pl.passed ? '#1D6E49' : '#D13B2E';
    ctx.font = `bold 72px ${FONT_MONO}`;
    ctx.fillText(`${pl.score.toFixed(1)}%`, bx + 28, y + 190);

    ctx.fillStyle = inkMuted;
    ctx.font = `bold 24px ${FONT_SERIF}`;
    ctx.fillText(pl.title.slice(0, 13), bx + 28, y + 254);
  });

  y += boxH + 62;
  const dims = [
    { label: '逻辑冷酷', selfV: self.axes.coldLogic, friendV: friend.a[0] },
    { label: '反应机械', selfV: self.axes.mechanical, friendV: friend.a[1] },
    { label: '情绪混沌', selfV: self.axes.emotionalChaos, friendV: friend.a[2] },
    { label: '碳基松弛', selfV: self.axes.humanChill, friendV: friend.a[3] },
  ];

  dims.forEach((d, i) => {
    const dy = y + i * 74;
    ctx.textAlign = 'left';
    ctx.fillStyle = ink;
    ctx.font = `600 24px ${FONT_SANS}`;
    ctx.fillText(d.label, innerX, dy);

    ctx.textAlign = 'right';
    ctx.font = `bold 22px ${FONT_MONO}`;
    ctx.fillStyle = '#D94929';
    ctx.fillText(`我 ${d.selfV}`, innerX + innerW - 140, dy);
    ctx.fillStyle = inkMuted;
    ctx.fillText(`TA ${d.friendV}`, innerX + innerW, dy);

    const barY = dy + 22;
    drawRoundedRect(ctx, innerX, barY, innerW, 12, 6);
    ctx.fillStyle = '#EFE7D8';
    ctx.fill();

    drawRoundedRect(ctx, innerX, barY, (innerW * d.friendV) / 100, 12, 6);
    ctx.fillStyle = 'rgba(25, 23, 22, 0.24)';
    ctx.fill();

    drawRoundedRect(ctx, innerX, barY, (innerW * d.selfV) / 100, 12, 6);
    ctx.fillStyle = '#D94929';
    ctx.fill();
  });

  ctx.textAlign = 'center';
  ctx.fillStyle = inkMuted;
  ctx.font = `bold 26px ${FONT_SERIF}`;
  ctx.fillText('TURING TESTING — 来测测你们谁更像人机', W / 2, H - 68);
}

/** Saves temp poster PNG straight to WeChat phone album with graceful auth recovery */
export async function savePosterToAlbum(filePath: string): Promise<void> {
  try {
    await Taro.saveImageToPhotosAlbum({ filePath });
    Taro.showToast({ title: '已存入相册，快发朋友圈吧', icon: 'success' });
  } catch (err: any) {
    const msg = String(err?.errMsg ?? '');
    if (msg.includes('auth deny') || msg.includes('authorize')) {
      const modal = await Taro.showModal({
        title: '需要相册权限',
        content: '开启相册写入权限后，即可一键保存高清图灵测试海报。',
        confirmText: '去开启',
      });
      if (modal.confirm) {
        await Taro.openSetting();
      }
    } else if (!msg.includes('cancel')) {
      Taro.showToast({ title: '保存失败，请稍后再试', icon: 'none' });
    }
  }
}
