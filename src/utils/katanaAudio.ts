/**
 * Zero-dependency Web Audio API synthesizer for subtle Samurai micro-interactions:
 *  - Katana unsheathe / diagonal slash shimmer + deep Taiko resonance on REVEAL
 *  - Crisp shamisen/steel tactile click on controls
 */

class KatanaAudioEngine {
  private ctx: AudioContext | null = null;
  public muted = false;

  private ensureContext(): AudioContext | null {
    if (this.muted || typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public playKatanaReveal(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;

    // 1. Metallic katana draw shimmer (filtered high-Q noise sweep)
    const bufferSize = Math.floor(ctx.sampleRate * 0.55);
    const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ctx.sampleRate * 0.22));
    }

    const noise = ctx.createBufferSource();
    noise.buffer = noiseBuffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1400, now);
    filter.frequency.exponentialRampToValueAtTime(5200, now + 0.16);
    filter.frequency.exponentialRampToValueAtTime(1800, now + 0.45);
    filter.Q.value = 5.5;

    const slashGain = ctx.createGain();
    slashGain.gain.setValueAtTime(0.001, now);
    slashGain.gain.linearRampToValueAtTime(0.16, now + 0.06);
    slashGain.gain.exponentialRampToValueAtTime(0.001, now + 0.52);

    noise.connect(filter);
    filter.connect(slashGain);
    slashGain.connect(ctx.destination);
    noise.start(now);

    // 2. Resonant steel ring overtone
    const steelOsc = ctx.createOscillator();
    const steelGain = ctx.createGain();
    steelOsc.type = 'sine';
    steelOsc.frequency.setValueAtTime(2180, now + 0.04);
    steelOsc.frequency.exponentialRampToValueAtTime(1760, now + 0.75);
    steelGain.gain.setValueAtTime(0.001, now + 0.04);
    steelGain.gain.linearRampToValueAtTime(0.045, now + 0.08);
    steelGain.gain.exponentialRampToValueAtTime(0.0008, now + 0.85);
    steelOsc.connect(steelGain);
    steelGain.connect(ctx.destination);
    steelOsc.start(now + 0.04);
    steelOsc.stop(now + 0.9);

    // 3. Deep Taiko drum sub-bass impact as name forms
    const taiko = ctx.createOscillator();
    const taikoGain = ctx.createGain();
    taiko.type = 'triangle';
    taiko.frequency.setValueAtTime(118, now + 0.12);
    taiko.frequency.exponentialRampToValueAtTime(42, now + 0.75);
    taikoGain.gain.setValueAtTime(0.001, now + 0.12);
    taikoGain.gain.linearRampToValueAtTime(0.22, now + 0.16);
    taikoGain.gain.exponentialRampToValueAtTime(0.001, now + 0.85);
    taiko.connect(taikoGain);
    taikoGain.connect(ctx.destination);
    taiko.start(now + 0.12);
    taiko.stop(now + 0.9);
  }

  public playClick(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(640, now);
    osc.frequency.exponentialRampToValueAtTime(320, now + 0.06);
    gain.gain.setValueAtTime(0.04, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.065);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.07);
  }
}

export const katanaAudio = new KatanaAudioEngine();
