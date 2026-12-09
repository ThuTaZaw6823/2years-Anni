/**
 * Built-in Romantic Felt Piano & Warm Pad Synthesizer (Web Audio API)
 *
 * Plays an original, slow 6/8 romantic ballad in G Major with hall reverb
 * as a graceful automatic fallback whenever public/music/our-song.mp3
 * has not been supplied yet.
 */

const NOTE_FREQ: Record<string, number> = {
  D2: 73.42,
  E2: 82.41,
  G2: 98.0,
  A2: 110.0,
  B2: 123.47,
  C3: 130.81,
  D3: 146.83,
  E3: 164.81,
  'F#3': 185.0,
  G3: 196.0,
  A3: 220.0,
  B3: 246.94,
  C4: 261.63,
  D4: 293.66,
  E4: 329.63,
  'F#4': 369.99,
  G4: 392.0,
  A4: 440.0,
  B4: 493.88,
  C5: 523.25,
  D5: 587.33,
  E5: 659.25,
};

interface MeasureScore {
  pad: string[];
  arpeggio: Array<{ note: string; gain: number; duration: number }>;
  melody: Array<{ step: number; note: string; gain: number; duration: number }>;
}

// 8-measure 6/8 romantic waltz progression in G Major (0.56s per eighth-note step)
const SCORE: MeasureScore[] = [
  // Measure 1: Gadd9
  {
    pad: ['G2', 'D3', 'B3'],
    arpeggio: [
      { note: 'G2', gain: 0.24, duration: 2.8 },
      { note: 'D3', gain: 0.16, duration: 2.3 },
      { note: 'G3', gain: 0.15, duration: 2.1 },
      { note: 'A3', gain: 0.14, duration: 2.0 },
      { note: 'B3', gain: 0.15, duration: 2.0 },
      { note: 'D4', gain: 0.14, duration: 1.9 },
    ],
    melody: [
      { step: 0, note: 'B4', gain: 0.22, duration: 2.2 },
      { step: 3, note: 'A4', gain: 0.19, duration: 1.8 },
      { step: 5, note: 'G4', gain: 0.18, duration: 1.6 },
    ],
  },
  // Measure 2: Em7
  {
    pad: ['E2', 'B2', 'G3'],
    arpeggio: [
      { note: 'E2', gain: 0.24, duration: 2.8 },
      { note: 'B2', gain: 0.16, duration: 2.3 },
      { note: 'E3', gain: 0.15, duration: 2.1 },
      { note: 'G3', gain: 0.14, duration: 2.0 },
      { note: 'B3', gain: 0.14, duration: 2.0 },
      { note: 'D4', gain: 0.13, duration: 1.9 },
    ],
    melody: [
      { step: 0, note: 'G4', gain: 0.2, duration: 2.0 },
      { step: 2, note: 'A4', gain: 0.19, duration: 1.8 },
      { step: 4, note: 'B4', gain: 0.22, duration: 2.1 },
    ],
  },
  // Measure 3: Cmaj9
  {
    pad: ['C3', 'G3', 'E4'],
    arpeggio: [
      { note: 'C3', gain: 0.24, duration: 2.8 },
      { note: 'G3', gain: 0.16, duration: 2.3 },
      { note: 'B3', gain: 0.15, duration: 2.1 },
      { note: 'D4', gain: 0.14, duration: 2.0 },
      { note: 'E4', gain: 0.14, duration: 2.0 },
      { note: 'G4', gain: 0.13, duration: 1.9 },
    ],
    melody: [
      { step: 0, note: 'E5', gain: 0.21, duration: 2.4 },
      { step: 3, note: 'D5', gain: 0.19, duration: 1.9 },
      { step: 5, note: 'B4', gain: 0.18, duration: 1.7 },
    ],
  },
  // Measure 4: Dsus4 -> D
  {
    pad: ['D2', 'A2', 'F#3'],
    arpeggio: [
      { note: 'D2', gain: 0.24, duration: 2.8 },
      { note: 'A2', gain: 0.16, duration: 2.3 },
      { note: 'D3', gain: 0.15, duration: 2.1 },
      { note: 'G3', gain: 0.14, duration: 1.8 },
      { note: 'F#3', gain: 0.15, duration: 2.0 },
      { note: 'A3', gain: 0.14, duration: 1.9 },
    ],
    melody: [
      { step: 0, note: 'A4', gain: 0.21, duration: 2.1 },
      { step: 3, note: 'G4', gain: 0.18, duration: 1.7 },
      { step: 5, note: 'F#4', gain: 0.19, duration: 1.8 },
    ],
  },
  // Measure 5: Em7
  {
    pad: ['E2', 'B2', 'G3'],
    arpeggio: [
      { note: 'E2', gain: 0.24, duration: 2.8 },
      { note: 'B2', gain: 0.16, duration: 2.3 },
      { note: 'E3', gain: 0.15, duration: 2.1 },
      { note: 'G3', gain: 0.14, duration: 2.0 },
      { note: 'B3', gain: 0.15, duration: 2.0 },
      { note: 'E4', gain: 0.14, duration: 1.9 },
    ],
    melody: [
      { step: 0, note: 'B4', gain: 0.21, duration: 2.0 },
      { step: 2, note: 'D5', gain: 0.2, duration: 2.0 },
      { step: 4, note: 'E5', gain: 0.22, duration: 2.3 },
    ],
  },
  // Measure 6: Cmaj9
  {
    pad: ['C3', 'G3', 'E4'],
    arpeggio: [
      { note: 'C3', gain: 0.24, duration: 2.8 },
      { note: 'G3', gain: 0.16, duration: 2.3 },
      { note: 'C4', gain: 0.15, duration: 2.1 },
      { note: 'D4', gain: 0.14, duration: 2.0 },
      { note: 'E4', gain: 0.14, duration: 2.0 },
      { note: 'G4', gain: 0.13, duration: 1.9 },
    ],
    melody: [
      { step: 0, note: 'D5', gain: 0.21, duration: 2.2 },
      { step: 3, note: 'C5', gain: 0.19, duration: 1.8 },
      { step: 5, note: 'B4', gain: 0.18, duration: 1.7 },
    ],
  },
  // Measure 7: G/B -> Am7
  {
    pad: ['B2', 'D3', 'C4'],
    arpeggio: [
      { note: 'B2', gain: 0.22, duration: 2.3 },
      { note: 'D3', gain: 0.15, duration: 2.0 },
      { note: 'G3', gain: 0.15, duration: 2.0 },
      { note: 'A2', gain: 0.22, duration: 2.4 },
      { note: 'E3', gain: 0.15, duration: 2.0 },
      { note: 'C4', gain: 0.15, duration: 2.0 },
    ],
    melody: [
      { step: 0, note: 'A4', gain: 0.2, duration: 2.0 },
      { step: 3, note: 'B4', gain: 0.2, duration: 1.8 },
      { step: 5, note: 'G4', gain: 0.19, duration: 1.8 },
    ],
  },
  // Measure 8: Dsus4 -> D -> G resolution
  {
    pad: ['D2', 'A2', 'G3'],
    arpeggio: [
      { note: 'D2', gain: 0.24, duration: 2.8 },
      { note: 'A2', gain: 0.16, duration: 2.3 },
      { note: 'D3', gain: 0.15, duration: 2.1 },
      { note: 'G3', gain: 0.14, duration: 1.9 },
      { note: 'F#3', gain: 0.15, duration: 2.0 },
      { note: 'A3', gain: 0.14, duration: 2.2 },
    ],
    melody: [
      { step: 0, note: 'A4', gain: 0.2, duration: 2.2 },
      { step: 3, note: 'F#4', gain: 0.19, duration: 1.9 },
      { step: 5, note: 'G4', gain: 0.22, duration: 2.7 },
    ],
  },
];

const STEP_SECONDS = 0.56;
const STEPS_PER_MEASURE = 6;

export class RomanticPianoSynth {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private dryGain: GainNode | null = null;
  private reverbNode: ConvolverNode | null = null;

  private schedulerTimer: number | null = null;
  private activeVoices = new Set<AudioNode>();
  private isRunning = false;
  private nextStepTime = 0;
  private currentStepIndex = 0;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;

    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;

    if (!this.ctx) {
      const ctx = new AudioCtx();
      const master = ctx.createGain();
      master.gain.value = 0;
      master.connect(ctx.destination);

      const dry = ctx.createGain();
      dry.gain.value = 0.72;
      dry.connect(master);

      const wet = ctx.createGain();
      wet.gain.value = 0.36;
      wet.connect(master);

      const convolver = ctx.createConvolver();
      convolver.buffer = this.createHallImpulse(ctx, 2.4, 2.3);
      convolver.connect(wet);

      this.ctx = ctx;
      this.masterGain = master;
      this.dryGain = dry;
      this.reverbNode = convolver;
    }

    return this.ctx;
  }

  private createHallImpulse(ctx: AudioContext, durationSec: number, decay: number): AudioBuffer {
    const sampleRate = ctx.sampleRate;
    const length = Math.floor(sampleRate * durationSec);
    const impulse = ctx.createBuffer(2, length, sampleRate);

    for (let ch = 0; ch < 2; ch++) {
      const channelData = impulse.getChannelData(ch);
      for (let i = 0; i < length; i++) {
        const envelope = Math.pow(1 - i / length, decay);
        channelData[i] = (Math.random() * 2 - 1) * envelope;
      }
    }

    return impulse;
  }

  private schedulePianoVoice(freq: number, time: number, peakGain: number, duration: number): void {
    const ctx = this.ctx;
    const dry = this.dryGain;
    const reverb = this.reverbNode;
    if (!ctx || !dry || !reverb) return;

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1600, time);
    filter.frequency.exponentialRampToValueAtTime(520, time + duration);

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, time);
    env.gain.linearRampToValueAtTime(peakGain, time + 0.025);
    env.gain.exponentialRampToValueAtTime(0.0001, time + duration);

    const osc1 = ctx.createOscillator();
    osc1.type = 'triangle';
    osc1.frequency.setValueAtTime(freq, time);

    const osc2 = ctx.createOscillator();
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(freq * 2, time);
    const osc2Gain = ctx.createGain();
    osc2Gain.gain.value = 0.22;

    const osc3 = ctx.createOscillator();
    osc3.type = 'sine';
    osc3.frequency.setValueAtTime(freq * 3, time);
    const osc3Gain = ctx.createGain();
    osc3Gain.gain.value = 0.06;

    osc1.connect(filter);
    osc2.connect(osc2Gain);
    osc2Gain.connect(filter);
    osc3.connect(osc3Gain);
    osc3Gain.connect(filter);

    filter.connect(env);
    env.connect(dry);
    env.connect(reverb);

    this.activeVoices.add(osc1);
    this.activeVoices.add(osc2);
    this.activeVoices.add(osc3);

    const cleanup = () => {
      this.activeVoices.delete(osc1);
      this.activeVoices.delete(osc2);
      this.activeVoices.delete(osc3);
      try {
        filter.disconnect();
        env.disconnect();
      } catch {
        // Ignore already-disconnected nodes
      }
    };

    osc1.onended = cleanup;

    osc1.start(time);
    osc2.start(time);
    osc3.start(time);

    const stopTime = time + duration + 0.08;
    osc1.stop(stopTime);
    osc2.stop(stopTime);
    osc3.stop(stopTime);
  }

  private schedulePadChord(notes: string[], startTime: number, measureDuration: number): void {
    const ctx = this.ctx;
    const dry = this.dryGain;
    const reverb = this.reverbNode;
    if (!ctx || !dry || !reverb) return;

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(620, startTime);

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, startTime);
    env.gain.linearRampToValueAtTime(0.055, startTime + 1.2);
    env.gain.setValueAtTime(0.055, Math.max(startTime + 1.2, startTime + measureDuration - 1.8));
    env.gain.exponentialRampToValueAtTime(0.0001, startTime + measureDuration + 0.35);

    filter.connect(env);
    env.connect(dry);
    env.connect(reverb);

    notes.forEach((noteName, idx) => {
      const freq = NOTE_FREQ[noteName];
      if (!freq) return;

      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, startTime);
      osc.detune.setValueAtTime(idx % 2 === 0 ? -4 : 4, startTime);
      osc.connect(filter);

      this.activeVoices.add(osc);
      osc.onended = () => {
        this.activeVoices.delete(osc);
      };

      osc.start(startTime);
      osc.stop(startTime + measureDuration + 0.4);
    });
  }

  private scheduleStep(stepIndex: number, time: number): void {
    const totalSteps = SCORE.length * STEPS_PER_MEASURE;
    const wrappedStep = stepIndex % totalSteps;
    const measureIdx = Math.floor(wrappedStep / STEPS_PER_MEASURE);
    const stepInMeasure = wrappedStep % STEPS_PER_MEASURE;
    const measure = SCORE[measureIdx];

    if (stepInMeasure === 0) {
      this.schedulePadChord(measure.pad, time, STEPS_PER_MEASURE * STEP_SECONDS);
    }

    const arp = measure.arpeggio[stepInMeasure];
    if (arp && NOTE_FREQ[arp.note]) {
      this.schedulePianoVoice(NOTE_FREQ[arp.note], time, arp.gain, arp.duration);
    }

    for (const mel of measure.melody) {
      if (mel.step === stepInMeasure && NOTE_FREQ[mel.note]) {
        this.schedulePianoVoice(NOTE_FREQ[mel.note], time, mel.gain, mel.duration);
      }
    }
  }

  private runScheduler = (): void => {
    if (!this.isRunning || !this.ctx) return;

    const lookAheadSec = 0.35;
    while (this.nextStepTime < this.ctx.currentTime + lookAheadSec) {
      this.scheduleStep(this.currentStepIndex, this.nextStepTime);
      this.nextStepTime += STEP_SECONDS;
      this.currentStepIndex += 1;
    }
  };

  public async start(targetVolume: number): Promise<void> {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    if (ctx.state === 'suspended') {
      await ctx.resume();
    }

    if (!this.isRunning) {
      this.isRunning = true;
      this.nextStepTime = ctx.currentTime + 0.05;
      this.runScheduler();
      this.schedulerTimer = window.setInterval(this.runScheduler, 120);
    }

    this.setTargetVolume(targetVolume, 1100);
  }

  public setTargetVolume(targetVolume: number, fadeMs: number = 300): void {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const clamped = Math.max(0, Math.min(1, targetVolume));
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
    this.masterGain.gain.linearRampToValueAtTime(clamped, now + fadeMs / 1000);
  }

  public pause(fadeMs: number = 450): void {
    if (!this.isRunning) return;
    this.isRunning = false;

    if (this.schedulerTimer !== null) {
      window.clearInterval(this.schedulerTimer);
      this.schedulerTimer = null;
    }

    if (this.ctx && this.masterGain) {
      this.setTargetVolume(0, fadeMs);
      const ctx = this.ctx;
      window.setTimeout(() => {
        if (!this.isRunning && ctx.state === 'running') {
          void ctx.suspend();
        }
      }, fadeMs + 60);
    }
  }

  public dispose(): void {
    this.isRunning = false;

    if (this.schedulerTimer !== null) {
      window.clearInterval(this.schedulerTimer);
      this.schedulerTimer = null;
    }

    this.activeVoices.forEach((node) => {
      try {
        if ('stop' in node && typeof (node as OscillatorNode).stop === 'function') {
          (node as OscillatorNode).stop();
        }
        node.disconnect();
      } catch {
        // Ignore already stopped nodes
      }
    });
    this.activeVoices.clear();

    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
    }

    this.masterGain = null;
    this.dryGain = null;
    this.reverbNode = null;
  }
}
