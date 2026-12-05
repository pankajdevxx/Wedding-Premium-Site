/**
 * Web Audio API Indian Classical Ambient Wedding Instrumental Synthesizer
 * Supports two selectable moods:
 *  - "santoor": Soothing Raag Yaman santoor/harp melody over a warm tanpura drone
 *  - "shehnai": Warm festive Mangal Shehnai-inspired reed phrases in Raag Bhupali
 */

const MOOD_PRESETS = {
  santoor: {
    label: "Raag Yaman Santoor",
    notes: [
      349.23, 392.0, 415.3, 466.16, 415.3, 349.23, 311.13, 277.18,
      311.13, 349.23, 415.3, 523.25, 554.37, 523.25, 466.16, 415.3,
      349.23, 415.3, 466.16, 415.3, 392.0, 349.23, 311.13, 277.18,
    ],
    intervalMs: 920,
    wave: "triangle",
    durationSec: 1.8,
  },
  shehnai: {
    label: "Mangal Shehnai Vibe",
    // Bhupali pentatonic (Sa Re Ga Pa Dha Sa')
    notes: [
      277.18, 311.13, 349.23, 415.3, 466.16, 554.37, 466.16, 415.3,
      349.23, 415.3, 349.23, 311.13, 277.18, 311.13, 349.23, 415.3,
    ],
    intervalMs: 1100,
    wave: "sawtooth",
    durationSec: 1.35,
  },
};

class WeddingAudioEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.isPlaying = false;
    this.isMuted = false;
    this.mood = "santoor";
    this.loopTimer = null;
    this.droneNodes = [];
    this.stepIndex = 0;
  }

  _initContext() {
    if (this.ctx) return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    this.ctx = new AudioCtx();
    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.setValueAtTime(0.001, this.ctx.currentTime);
    this.masterGain.connect(this.ctx.destination);
  }

  _startDrone() {
    if (!this.ctx || this.droneNodes.length > 0) return;

    const freqs = [138.59, 207.65];
    freqs.forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      const filter = this.ctx.createBiquadFilter();
      const gain = this.ctx.createGain();

      osc.type = idx === 0 ? "triangle" : "sine";
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime);

      filter.type = "lowpass";
      filter.frequency.setValueAtTime(360, this.ctx.currentTime);

      gain.gain.setValueAtTime(idx === 0 ? 0.042 : 0.024, this.ctx.currentTime);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.masterGain);
      osc.start();

      this.droneNodes.push({ osc, gain });
    });
  }

  _playNote(freq) {
    if (!this.ctx || !this.masterGain || this.isMuted) return;

    const preset = MOOD_PRESETS[this.mood] || MOOD_PRESETS.santoor;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const harmonic = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const noteGain = this.ctx.createGain();

    osc.type = preset.wave;
    osc.frequency.setValueAtTime(freq, now);

    harmonic.type = "sine";
    harmonic.frequency.setValueAtTime(freq * 2, now);

    const harmGain = this.ctx.createGain();
    harmGain.gain.setValueAtTime(this.mood === "shehnai" ? 0.12 : 0.18, now);

    filter.type = "lowpass";
    if (this.mood === "shehnai") {
      filter.frequency.setValueAtTime(1150, now);
      filter.frequency.exponentialRampToValueAtTime(720, now + preset.durationSec);
      noteGain.gain.setValueAtTime(0.001, now);
      noteGain.gain.linearRampToValueAtTime(0.048, now + 0.16);
      noteGain.gain.exponentialRampToValueAtTime(0.001, now + preset.durationSec);
    } else {
      filter.frequency.setValueAtTime(1800, now);
      filter.frequency.exponentialRampToValueAtTime(500, now + 1.4);
      noteGain.gain.setValueAtTime(0.001, now);
      noteGain.gain.linearRampToValueAtTime(0.09, now + 0.03);
      noteGain.gain.exponentialRampToValueAtTime(0.001, now + preset.durationSec);
    }

    osc.connect(filter);
    harmonic.connect(harmGain);
    harmGain.connect(filter);
    filter.connect(noteGain);
    noteGain.connect(this.masterGain);

    osc.start(now);
    harmonic.start(now);
    osc.stop(now + preset.durationSec + 0.1);
    harmonic.stop(now + preset.durationSec + 0.1);
  }

  _scheduleLoop() {
    if (this.loopTimer) {
      window.clearInterval(this.loopTimer);
      this.loopTimer = null;
    }
    const preset = MOOD_PRESETS[this.mood] || MOOD_PRESETS.santoor;

    const tick = () => {
      if (!this.isPlaying) return;
      const note = preset.notes[this.stepIndex % preset.notes.length];
      this._playNote(note);
      this.stepIndex += 1;
    };

    tick();
    this.loopTimer = window.setInterval(tick, preset.intervalMs);
  }

  start() {
    try {
      this._initContext();
      if (!this.ctx) return false;

      if (this.ctx.state === "suspended") {
        this.ctx.resume();
      }

      if (this.isPlaying) return true;
      this.isPlaying = true;
      this.isMuted = false;

      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(0.001, now);
      this.masterGain.gain.linearRampToValueAtTime(0.85, now + 0.8);

      this._startDrone();
      this._scheduleLoop();
      return true;
    } catch {
      return false;
    }
  }

  setMood(nextMood) {
    if (!MOOD_PRESETS[nextMood]) return;
    this.mood = nextMood;
    this.stepIndex = 0;
    if (this.isPlaying && !this.isMuted) {
      this._scheduleLoop();
    }
  }

  getMood() {
    return this.mood;
  }

  setMuted(muted) {
    this.isMuted = muted;
    if (!this.ctx || !this.masterGain) return;

    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    if (muted) {
      this.masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.25);
    } else {
      if (this.ctx.state === "suspended") {
        this.ctx.resume();
      }
      if (!this.isPlaying) {
        this.start();
      } else {
        this.masterGain.gain.linearRampToValueAtTime(0.85, now + 0.35);
      }
    }
  }

  toggleMute() {
    if (!this.isPlaying) {
      this.start();
      return false;
    }
    const nextMuted = !this.isMuted;
    this.setMuted(nextMuted);
    return nextMuted;
  }

  stop() {
    this.isPlaying = false;
    if (this.loopTimer) {
      window.clearInterval(this.loopTimer);
      this.loopTimer = null;
    }
    this.droneNodes.forEach(({ osc }) => {
      try {
        osc.stop();
      } catch {
        // ignore already stopped
      }
    });
    this.droneNodes = [];
    if (this.ctx) {
      try {
        this.ctx.close();
      } catch {
        // ignore
      }
      this.ctx = null;
    }
  }
}

export const weddingAudio = new WeddingAudioEngine();
export const AUDIO_MOODS = MOOD_PRESETS;
