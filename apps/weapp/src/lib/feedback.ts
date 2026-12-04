import Taro from '@tarojs/taro';

const STORAGE_KEY = 'turing_weapp_muted';

class WeappFeedbackEngine {
  private audioCtx: any = null;
  private muted = false;
  private lastTickAt = 0;

  constructor() {
    try {
      this.muted = Taro.getStorageSync(STORAGE_KEY) === '1';
    } catch {
      this.muted = false;
    }
  }

  public isMuted(): boolean {
    return this.muted;
  }

  public toggleMute(): boolean {
    this.muted = !this.muted;
    try {
      Taro.setStorageSync(STORAGE_KEY, this.muted ? '1' : '0');
    } catch {
      // ignore
    }
    if (!this.muted) {
      this.tap();
    }
    return this.muted;
  }

  private vibrate(type: 'light' | 'medium' | 'heavy' = 'light') {
    try {
      Taro.vibrateShort({ type });
    } catch {
      // fallback silently on simulator
    }
  }

  private getAudio(): any {
    if (this.muted) return null;
    try {
      if (!this.audioCtx && typeof Taro.createWebAudioContext === 'function') {
        this.audioCtx = Taro.createWebAudioContext();
      }
      if (this.audioCtx && this.audioCtx.state === 'suspended') {
        this.audioCtx.resume?.();
      }
      return this.audioCtx;
    } catch {
      return null;
    }
  }

  public tap(): void {
    this.vibrate('light');
    const ctx = this.getAudio();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(1400, now);
      osc.frequency.exponentialRampToValueAtTime(420, now + 0.015);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.05, now + 0.002);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.016);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.02);
    } catch {
      // ignore WebAudio edge cases
    }
  }

  public select(): void {
    this.vibrate('light');
    const ctx = this.getAudio();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      [540, 810].forEach((f, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const start = now + idx * 0.014;
        osc.type = 'sine';
        osc.frequency.setValueAtTime(f, start);
        gain.gain.setValueAtTime(0.001, start);
        gain.gain.linearRampToValueAtTime(idx === 0 ? 0.05 : 0.032, start + 0.005);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.048);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(start);
        osc.stop(start + 0.052);
      });
    } catch {
      // ignore
    }
  }

  public detent(): void {
    const nowMs = Date.now();
    if (nowMs - this.lastTickAt < 38) return;
    this.lastTickAt = nowMs;
    this.vibrate('light');
  }

  public holdStart(): void {
    this.vibrate('medium');
    this.tap();
  }

  public stamp(passed: boolean): void {
    this.vibrate('medium');
    const ctx = this.getAudio();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      const notes = passed ? [523.25, 659.25, 783.99] : [440, 392];
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const start = now + idx * 0.075;
        osc.type = passed ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(freq, start);
        gain.gain.setValueAtTime(0.001, start);
        gain.gain.linearRampToValueAtTime(0.042, start + 0.01);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.22);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(start);
        osc.stop(start + 0.24);
      });
    } catch {
      // ignore
    }
  }
}

export const feedback = new WeappFeedbackEngine();
