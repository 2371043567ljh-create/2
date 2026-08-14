import { BgmMood, SfxType } from '../types';

class SoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private bgmGain: GainNode | null = null;
  private sfxGain: GainNode | null = null;
  
  private currentBgmOscillators: { stop: () => void }[] = [];
  private bgmTimer: number | null = null;
  private currentMood: BgmMood | null = null;
  
  public bgmVolume = 0.6;
  public sfxVolume = 0.8;
  public isMuted = false;

  private initContext() {
    if (!this.ctx) {
      const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioContextClass();
      
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(this.isMuted ? 0 : 1, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);

      this.bgmGain = this.ctx.createGain();
      this.bgmGain.gain.setValueAtTime(this.bgmVolume, this.ctx.currentTime);
      this.bgmGain.connect(this.masterGain);

      this.sfxGain = this.ctx.createGain();
      this.sfxGain.gain.setValueAtTime(this.sfxVolume, this.ctx.currentTime);
      this.sfxGain.connect(this.masterGain);
    }

    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  public setMuted(muted: boolean) {
    this.isMuted = muted;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(muted ? 0 : 1, this.ctx.currentTime, 0.05);
    }
  }

  public setBgmVolume(volume: number) {
    this.bgmVolume = Math.max(0, Math.min(1, volume));
    if (this.bgmGain && this.ctx) {
      this.bgmGain.gain.setTargetAtTime(this.bgmVolume, this.ctx.currentTime, 0.05);
    }
  }

  public setSfxVolume(volume: number) {
    this.sfxVolume = Math.max(0, Math.min(1, volume));
    if (this.sfxGain && this.ctx) {
      this.sfxGain.gain.setTargetAtTime(this.sfxVolume, this.ctx.currentTime, 0.05);
    }
  }

  // SFX Implementations
  public playSfx(type: SfxType) {
    try {
      this.initContext();
      if (!this.ctx || !this.sfxGain || this.isMuted) return;

      const now = this.ctx.currentTime;

      switch (type) {
        case 'exp': {
          // Iconic Minecraft EXP orb pickup sound (bright high harmonic chime)
          const freqs = [880, 1174.66, 1760]; // A5, D6, A6
          freqs.forEach((freq, idx) => {
            if (!this.ctx || !this.sfxGain) return;
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(freq * (1 + Math.random() * 0.04), now + idx * 0.06);
            
            gain.gain.setValueAtTime(0, now + idx * 0.06);
            gain.gain.linearRampToValueAtTime(0.35, now + idx * 0.06 + 0.01);
            gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.06 + 0.35);

            osc.connect(gain);
            gain.connect(this.sfxGain);

            osc.start(now + idx * 0.06);
            osc.stop(now + idx * 0.06 + 0.4);
          });
          break;
        }

        case 'pickup': {
          // Minecraft pop / pickup item
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(320, now);
          osc.frequency.exponentialRampToValueAtTime(780, now + 0.08);

          gain.gain.setValueAtTime(0.4, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);

          osc.connect(gain);
          gain.connect(this.sfxGain);

          osc.start(now);
          osc.stop(now + 0.12);
          break;
        }

        case 'click': {
          // Wooden / Stone button click
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(440, now);
          osc.frequency.exponentialRampToValueAtTime(120, now + 0.04);

          gain.gain.setValueAtTime(0.3, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);

          osc.connect(gain);
          gain.connect(this.sfxGain);

          osc.start(now);
          osc.stop(now + 0.05);
          break;
        }

        case 'heart': {
          // Warm sweet heart / level up sparkle
          const notes = [523.25, 659.25, 783.99, 1046.5]; // C5, E5, G5, C6
          notes.forEach((freq, idx) => {
            if (!this.ctx || !this.sfxGain) return;
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(freq, now + idx * 0.08);

            gain.gain.setValueAtTime(0, now + idx * 0.08);
            gain.gain.linearRampToValueAtTime(0.25, now + idx * 0.08 + 0.02);
            gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + 0.45);

            osc.connect(gain);
            gain.connect(this.sfxGain);

            osc.start(now + idx * 0.08);
            osc.stop(now + idx * 0.08 + 0.5);
          });
          break;
        }

        case 'bow': {
          // Bow release twang
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          osc.type = 'sawtooth';
          osc.frequency.setValueAtTime(260, now);
          osc.frequency.exponentialRampToValueAtTime(70, now + 0.15);

          gain.gain.setValueAtTime(0.3, now);
          gain.gain.exponentialRampToValueAtTime(0.01, now + 0.18);

          osc.connect(gain);
          gain.connect(this.sfxGain);

          osc.start(now);
          osc.stop(now + 0.2);
          break;
        }

        case 'redstone': {
          // Redstone pulse tick & hum
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          osc.type = 'square';
          osc.frequency.setValueAtTime(180, now);
          osc.frequency.setValueAtTime(220, now + 0.05);

          gain.gain.setValueAtTime(0.18, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);

          osc.connect(gain);
          gain.connect(this.sfxGain);

          osc.start(now);
          osc.stop(now + 0.2);
          break;
        }

        case 'anvil': {
          // Anvil resonance chime
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(940, now);
          osc.frequency.exponentialRampToValueAtTime(420, now + 0.6);

          gain.gain.setValueAtTime(0.4, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.7);

          osc.connect(gain);
          gain.connect(this.sfxGain);

          osc.start(now);
          osc.stop(now + 0.7);
          break;
        }

        case 'teleport': {
          // Ender pearl teleport whoosh
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(1400, now);
          osc.frequency.exponentialRampToValueAtTime(220, now + 0.35);

          gain.gain.setValueAtTime(0.3, now);
          gain.gain.exponentialRampToValueAtTime(0.01, now + 0.4);

          osc.connect(gain);
          gain.connect(this.sfxGain);

          osc.start(now);
          osc.stop(now + 0.45);
          break;
        }

        case 'oof': {
          // Retro impact
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          osc.type = 'sawtooth';
          osc.frequency.setValueAtTime(140, now);
          osc.frequency.exponentialRampToValueAtTime(50, now + 0.18);

          gain.gain.setValueAtTime(0.35, now);
          gain.gain.exponentialRampToValueAtTime(0.01, now + 0.22);

          osc.connect(gain);
          gain.connect(this.sfxGain);

          osc.start(now);
          osc.stop(now + 0.25);
          break;
        }

        case 'chest': {
          // Chest creak / open
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          osc.type = 'sawtooth';
          osc.frequency.setValueAtTime(180, now);
          osc.frequency.linearRampToValueAtTime(320, now + 0.18);

          gain.gain.setValueAtTime(0.15, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);

          osc.connect(gain);
          gain.connect(this.sfxGain);

          osc.start(now);
          osc.stop(now + 0.25);
          break;
        }
      }
    } catch {
      // Ignore audio synthesis errors
    }
  }

  // Play C418-styled procedural background music!
  public playBgm(mood: BgmMood) {
    if (this.currentMood === mood && this.currentBgmOscillators.length > 0) {
      return;
    }

    this.stopBgm();
    this.currentMood = mood;

    try {
      this.initContext();
      if (!this.ctx || !this.bgmGain) return;

      if (mood === 'peaceful') {
        // C418 - Sweden style nostalgic piano progression in D / G Major
        // Chords: D - F# - A - D, G - B - D, A - C# - E, Bm
        const chordProgressions = [
          [293.66, 369.99, 440.00, 587.33], // D maj (D4, F#4, A4, D5)
          [246.94, 293.66, 392.00, 493.88], // G maj (B3, D4, G4, B4)
          [220.00, 277.18, 329.63, 440.00], // A maj (A3, C#4, E4, A4)
          [246.94, 293.66, 369.99, 493.88], // B min (B3, D4, F#4, B4)
        ];

        let step = 0;
        const playChord = () => {
          if (!this.ctx || !this.bgmGain || this.currentMood !== 'peaceful') return;
          const chord = chordProgressions[step % chordProgressions.length];
          const now = this.ctx.currentTime;

          chord.forEach((freq, noteIdx) => {
            if (!this.ctx || !this.bgmGain) return;
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();

            osc.type = noteIdx === 0 ? 'triangle' : 'sine';
            osc.frequency.setValueAtTime(freq, now + noteIdx * 0.12);

            const duration = 4.2;
            gain.gain.setValueAtTime(0, now + noteIdx * 0.12);
            gain.gain.linearRampToValueAtTime(0.08, now + noteIdx * 0.12 + 0.4);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + noteIdx * 0.12 + duration);

            osc.connect(gain);
            gain.connect(this.bgmGain);

            osc.start(now + noteIdx * 0.12);
            osc.stop(now + noteIdx * 0.12 + duration);
          });

          // Also play a gentle high bell arpeggio melody
          const melodyNotes = [587.33, 739.99, 880.00, 1174.66];
          const chosenMelody = melodyNotes[Math.floor(Math.random() * melodyNotes.length)];
          const oscM = this.ctx.createOscillator();
          const gainM = this.ctx.createGain();
          oscM.type = 'sine';
          oscM.frequency.setValueAtTime(chosenMelody, now + 1.2);
          gainM.gain.setValueAtTime(0, now + 1.2);
          gainM.gain.linearRampToValueAtTime(0.04, now + 1.4);
          gainM.gain.exponentialRampToValueAtTime(0.0001, now + 3.8);

          oscM.connect(gainM);
          gainM.connect(this.bgmGain);
          oscM.start(now + 1.2);
          oscM.stop(now + 3.9);

          step++;
        };

        playChord();
        this.bgmTimer = window.setInterval(playChord, 4600);
      } else if (mood === 'cave') {
        // Deep resonant underground ambient with drips and low drone
        const playCaveDrone = () => {
          if (!this.ctx || !this.bgmGain || this.currentMood !== 'cave') return;
          const now = this.ctx.currentTime;

          // Low sub drone
          const subOsc = this.ctx.createOscillator();
          const subGain = this.ctx.createGain();
          subOsc.type = 'sine';
          subOsc.frequency.setValueAtTime(55, now); // A1
          subGain.gain.setValueAtTime(0, now);
          subGain.gain.linearRampToValueAtTime(0.12, now + 1.5);
          subGain.gain.exponentialRampToValueAtTime(0.001, now + 5.5);

          subOsc.connect(subGain);
          subGain.connect(this.bgmGain);
          subOsc.start(now);
          subOsc.stop(now + 6.0);

          // Random cave water drip / crystal chime
          const dripFreq = [880, 1320, 1760, 2200][Math.floor(Math.random() * 4)];
          const dripOsc = this.ctx.createOscillator();
          const dripGain = this.ctx.createGain();
          dripOsc.type = 'sine';
          dripOsc.frequency.setValueAtTime(dripFreq, now + 2.0);
          dripOsc.frequency.exponentialRampToValueAtTime(dripFreq * 1.5, now + 2.2);

          dripGain.gain.setValueAtTime(0, now + 2.0);
          dripGain.gain.linearRampToValueAtTime(0.05, now + 2.05);
          dripGain.gain.exponentialRampToValueAtTime(0.0001, now + 2.8);

          dripOsc.connect(dripGain);
          dripGain.connect(this.bgmGain);
          dripOsc.start(now + 2.0);
          dripOsc.stop(now + 3.0);
        };

        playCaveDrone();
        this.bgmTimer = window.setInterval(playCaveDrone, 5500);
      } else if (mood === 'end') {
        // Ethereal cosmic void drone & purple choir shimmer
        const playEndAtmosphere = () => {
          if (!this.ctx || !this.bgmGain || this.currentMood !== 'end') return;
          const now = this.ctx.currentTime;
          const notes = [130.81, 196.00, 246.94, 392.00]; // C3, G3, B3, G4
          
          notes.forEach((freq, i) => {
            if (!this.ctx || !this.bgmGain) return;
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(freq, now + i * 0.1);

            gain.gain.setValueAtTime(0, now + i * 0.1);
            gain.gain.linearRampToValueAtTime(0.06, now + i * 0.1 + 2.0);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.1 + 6.0);

            osc.connect(gain);
            gain.connect(this.bgmGain);
            osc.start(now + i * 0.1);
            osc.stop(now + i * 0.1 + 6.5);
          });
        };

        playEndAtmosphere();
        this.bgmTimer = window.setInterval(playEndAtmosphere, 6000);
      } else if (mood === 'tension') {
        // Tense rhythmic pulse for redstone / battle / trial
        let pulseStep = 0;
        const playTensionPulse = () => {
          if (!this.ctx || !this.bgmGain || this.currentMood !== 'tension') return;
          const now = this.ctx.currentTime;
          const bassNotes = [110, 110, 130.81, 146.83];
          const bass = bassNotes[pulseStep % bassNotes.length];

          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          osc.type = 'sawtooth';
          osc.frequency.setValueAtTime(bass, now);

          gain.gain.setValueAtTime(0.08, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);

          osc.connect(gain);
          gain.connect(this.bgmGain);
          osc.start(now);
          osc.stop(now + 0.4);

          pulseStep++;
        };

        playTensionPulse();
        this.bgmTimer = window.setInterval(playTensionPulse, 600);
      } else if (mood === 'warm' || mood === 'victory') {
        // Warm campfire & triumph chords
        const playWarmChords = () => {
          if (!this.ctx || !this.bgmGain || (this.currentMood !== 'warm' && this.currentMood !== 'victory')) return;
          const now = this.ctx.currentTime;
          const warmNotes = [261.63, 329.63, 392.00, 523.25, 659.25]; // C major chord

          warmNotes.forEach((freq, idx) => {
            if (!this.ctx || !this.bgmGain) return;
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(freq, now + idx * 0.15);

            gain.gain.setValueAtTime(0, now + idx * 0.15);
            gain.gain.linearRampToValueAtTime(0.07, now + idx * 0.15 + 0.5);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.15 + 4.5);

            osc.connect(gain);
            gain.connect(this.bgmGain);
            osc.start(now + idx * 0.15);
            osc.stop(now + idx * 0.15 + 4.8);
          });
        };

        playWarmChords();
        this.bgmTimer = window.setInterval(playWarmChords, 4800);
      }
    } catch {
      // Ignore background audio synthesis error
    }
  }

  public stopBgm() {
    if (this.bgmTimer) {
      clearInterval(this.bgmTimer);
      this.bgmTimer = null;
    }
    this.currentBgmOscillators.forEach((osc) => {
      try {
        osc.stop();
      } catch {
        // Ignore
      }
    });
    this.currentBgmOscillators = [];
    this.currentMood = null;
  }
}

export const soundEngine = new SoundEngine();
