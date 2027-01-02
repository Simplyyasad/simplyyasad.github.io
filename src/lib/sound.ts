// Upgraded procedural Web Audio API sound engine with master compressor & crisp audible SFX
class SoundEngine {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private enabled = false;
  private lastHoverAt = 0;
  private lastScrollTickAt = 0;
  private lastSliderTickAt = 0;

  private ensureContext(): { ctx: AudioContext; out: AudioNode } | null {
    if (typeof window === "undefined") return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();

      // Gentle master chain so SFX are clearly audible on laptop speakers without ever clipping
      const compressor = this.ctx.createDynamicsCompressor();
      compressor.threshold.setValueAtTime(-16, this.ctx.currentTime);
      compressor.knee.setValueAtTime(12, this.ctx.currentTime);
      compressor.ratio.setValueAtTime(4, this.ctx.currentTime);
      compressor.attack.setValueAtTime(0.003, this.ctx.currentTime);
      compressor.release.setValueAtTime(0.12, this.ctx.currentTime);

      const master = this.ctx.createGain();
      master.gain.setValueAtTime(0.85, this.ctx.currentTime);

      master.connect(compressor);
      compressor.connect(this.ctx.destination);
      this.master = master;
    }

    if (this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }

    return this.master ? { ctx: this.ctx, out: this.master } : null;
  }

  public unlock(): void {
    this.ensureContext();
  }

  public isEnabled(): boolean {
    return this.enabled;
  }

  public setEnabled(next: boolean): void {
    this.enabled = next;
    if (next) {
      this.ensureContext();
    }
  }

  public toggle(): boolean {
    this.enabled = !this.enabled;
    if (this.enabled) {
      this.ensureContext();
      this.playChime();
    }
    return this.enabled;
  }

  private playTone(
    freqStart: number,
    freqEnd: number,
    duration: number,
    gainPeak: number,
    type: OscillatorType = "sine",
    delay = 0
  ): void {
    if (!this.enabled) return;
    const audio = this.ensureContext();
    if (!audio) return;
    const { ctx, out } = audio;
    const t0 = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freqStart, t0);
    if (freqEnd !== freqStart) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), t0 + duration);
    }
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.exponentialRampToValueAtTime(gainPeak, t0 + Math.min(0.012, duration * 0.25));
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);
    osc.connect(gain);
    gain.connect(out);
    osc.start(t0);
    osc.stop(t0 + duration + 0.02);
  }

  private playFilteredNoise(
    freqStart: number,
    freqEnd: number,
    duration: number,
    gainPeak: number,
    q = 1.8,
    delay = 0
  ): void {
    if (!this.enabled) return;
    const audio = this.ensureContext();
    if (!audio) return;
    const { ctx, out } = audio;
    const t0 = ctx.currentTime + delay;
    const len = Math.max(64, Math.floor(ctx.sampleRate * duration));
    const buffer = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / len);
    }
    const src = ctx.createBufferSource();
    src.buffer = buffer;
    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.Q.setValueAtTime(q, t0);
    filter.frequency.setValueAtTime(freqStart, t0);
    filter.frequency.exponentialRampToValueAtTime(Math.max(80, freqEnd), t0 + duration);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.exponentialRampToValueAtTime(gainPeak, t0 + duration * 0.28);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);
    src.connect(filter);
    filter.connect(gain);
    gain.connect(out);
    src.start(t0);
    src.stop(t0 + duration + 0.02);
  }

  /** Cinematic chord bloom + airy sweep when entering with sound */
  public playEnter(): void {
    if (!this.enabled) return;
    this.playFilteredNoise(220, 1400, 0.55, 0.14, 1.2);
    this.playTone(146.83, 148, 0.95, 0.16, "sine", 0);
    this.playTone(220, 222, 0.85, 0.11, "triangle", 0.04);
    this.playTone(329.63, 332, 0.8, 0.08, "sine", 0.08);
    this.playTone(440, 444, 0.72, 0.06, "sine", 0.13);
  }

  /** Crisp subtle tactile tick on hover (audible on laptop speakers) */
  public playHover(): void {
    if (!this.enabled) return;
    const now = performance.now();
    if (now - this.lastHoverAt < 55) return;
    this.lastHoverAt = now;
    this.playTone(1180, 1480, 0.048, 0.075, "sine");
    this.playFilteredNoise(2600, 1800, 0.03, 0.045, 3.2);
  }

  /** Tactile mechanical detent click */
  public playClick(): void {
    if (!this.enabled) return;
    this.playTone(520, 165, 0.075, 0.16, "triangle");
    this.playFilteredNoise(1800, 900, 0.04, 0.09, 2.4);
  }

  /** Crisp dual pluck for category filters */
  public playFilter(): void {
    if (!this.enabled) return;
    this.playTone(640, 860, 0.08, 0.11, "sine");
    this.playTone(960, 1080, 0.07, 0.06, "triangle", 0.035);
  }

  /** Smooth pitch blip for accordions */
  public playAccordion(opening: boolean): void {
    if (!this.enabled) return;
    if (opening) {
      this.playTone(340, 620, 0.13, 0.11, "sine");
      this.playFilteredNoise(600, 1400, 0.1, 0.055, 2.0);
    } else {
      this.playTone(520, 260, 0.11, 0.095, "sine");
    }
  }

  /** Cinema bandpass swoosh on modal open */
  public playWhoosh(): void {
    if (!this.enabled) return;
    this.playFilteredNoise(240, 2200, 0.34, 0.2, 1.4);
    this.playTone(180, 320, 0.24, 0.1, "sine");
  }

  /** Soft descending close tap */
  public playClose(): void {
    if (!this.enabled) return;
    this.playFilteredNoise(1500, 320, 0.2, 0.14, 1.6);
    this.playTone(380, 170, 0.14, 0.11, "triangle");
  }

  /** Bright dual-note harmonic chime for theme switch & SFX toggle */
  public playChime(): void {
    if (!this.enabled) return;
    this.playTone(587.33, 587.33, 0.28, 0.12, "sine", 0);
    this.playTone(880, 880, 0.34, 0.1, "triangle", 0.055);
  }

  /** 3-note confirmation chime when copying email */
  public playCopy(): void {
    if (!this.enabled) return;
    this.playTone(659.25, 659.25, 0.16, 0.12, "sine", 0);
    this.playTone(880, 880, 0.18, 0.11, "sine", 0.06);
    this.playTone(1174.66, 1174.66, 0.26, 0.1, "sine", 0.12);
  }

  /** Subtle film-gate detent tick as user scrolls across timeline checkpoints */
  public playScrollTick(): void {
    if (!this.enabled) return;
    const now = performance.now();
    if (now - this.lastScrollTickAt < 220) return;
    this.lastScrollTickAt = now;
    this.playTone(760, 420, 0.032, 0.045, "triangle");
    this.playFilteredNoise(2200, 1200, 0.02, 0.03, 3.6);
  }

  /** Crisp step tick when dragging the RAW/GRADED slider */
  public playSliderTick(): void {
    if (!this.enabled) return;
    const now = performance.now();
    if (now - this.lastSliderTickAt < 45) return;
    this.lastSliderTickAt = now;
    this.playTone(900, 650, 0.026, 0.055, "sine");
  }
}

export const sfx = new SoundEngine();
