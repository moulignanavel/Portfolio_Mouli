/**
 * Lightweight Web Audio API sound synthesizer for subtle, optional gamified feedback.
 * Zero external audio assets required; respects user mute preference.
 */
class SoundEngine {
  constructor() {
    this.ctx = null;
    this.enabled = false;
  }

  setEnabled(enabled) {
    this.enabled = Boolean(enabled);
    if (this.enabled) {
      this._ensureContext();
    }
  }

  _ensureContext() {
    if (typeof window === 'undefined') return null;
    try {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return null;
        this.ctx = new AudioCtx();
      }
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    } catch {
      return null;
    }
  }

  _tone({ freq = 520, endFreq = null, duration = 0.08, type = 'sine', volume = 0.04, delay = 0 }) {
    if (!this.enabled) return;
    const ctx = this._ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq !== null) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), now + duration);
    }

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + Math.min(0.015, duration * 0.25));
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  playToggle(on = true) {
    const prev = this.enabled;
    this.enabled = true;
    this._ensureContext();
    if (on) {
      this._tone({ freq: 440, endFreq: 660, duration: 0.09, type: 'triangle', volume: 0.045 });
      this._tone({ freq: 660, endFreq: 880, duration: 0.11, type: 'sine', volume: 0.035, delay: 0.06 });
    }
    this.enabled = on ? true : prev;
  }

  playClick() {
    this._tone({ freq: 620, endFreq: 480, duration: 0.045, type: 'triangle', volume: 0.025 });
  }

  playHover() {
    this._tone({ freq: 760, endFreq: 920, duration: 0.032, type: 'sine', volume: 0.012 });
  }

  playXp() {
    this._tone({ freq: 523.25, duration: 0.09, type: 'triangle', volume: 0.035, delay: 0 });
    this._tone({ freq: 659.25, duration: 0.12, type: 'sine', volume: 0.035, delay: 0.06 });
  }

  playAchievement() {
    this._tone({ freq: 523.25, duration: 0.12, type: 'triangle', volume: 0.04, delay: 0 });
    this._tone({ freq: 659.25, duration: 0.14, type: 'triangle', volume: 0.04, delay: 0.07 });
    this._tone({ freq: 783.99, duration: 0.18, type: 'sine', volume: 0.045, delay: 0.14 });
    this._tone({ freq: 1046.5, duration: 0.26, type: 'sine', volume: 0.03, delay: 0.22 });
  }

  playLevelUp() {
    const notes = [392.0, 523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, i) => {
      this._tone({
        freq,
        duration: 0.16 + i * 0.04,
        type: i % 2 === 0 ? 'triangle' : 'sine',
        volume: 0.04,
        delay: i * 0.065,
      });
    });
  }
}

export const soundEngine = new SoundEngine();
export default soundEngine;
