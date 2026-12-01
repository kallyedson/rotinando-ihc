/**
 * Web Speech API (pt-BR) & Web Audio API feedback utility for Rotinando.
 * Children benefit from clear spoken guidance and joyful tactile sound cues.
 */

let audioCtx = null;

function getAudioContext() {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (Ctx) audioCtx = new Ctx();
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(freq, duration, type = 'sine', startOffset = 0, volume = 0.12) {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime + startOffset;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export function playClickSound(enabled = true) {
  if (!enabled) return;
  playTone(540, 0.06, 'triangle', 0, 0.08);
}

export function playSuccessSound(enabled = true) {
  if (!enabled) return;
  playTone(523.25, 0.11, 'triangle', 0, 0.12);
  playTone(659.25, 0.11, 'triangle', 0.09, 0.12);
  playTone(783.99, 0.18, 'triangle', 0.18, 0.14);
}

export function playCelebrationSound(enabled = true) {
  if (!enabled) return;
  const notes = [523.25, 659.25, 783.99, 1046.5];
  notes.forEach((n, idx) => {
    playTone(n, 0.18, 'triangle', idx * 0.09, 0.13);
  });
}

export function playCoinSound(enabled = true) {
  if (!enabled) return;
  playTone(987.77, 0.08, 'sine', 0, 0.1);
  playTone(1318.51, 0.18, 'sine', 0.07, 0.11);
}

export function playGentleRetrySound(enabled = true) {
  if (!enabled) return;
  playTone(440, 0.12, 'sine', 0, 0.09);
  playTone(392, 0.16, 'sine', 0.11, 0.09);
}

export function speakPortuguese(text, enabled = true, onStart, onEnd) {
  if (!enabled) {
    onEnd?.();
    return false;
  }

  playTone(620, 0.08, 'sine', 0, 0.07);

  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'pt-BR';
      utterance.rate = 0.92;
      utterance.pitch = 1.08;

      const voices = window.speechSynthesis.getVoices();
      const ptVoice = voices.find((v) => v.lang.toLowerCase().startsWith('pt'));
      if (ptVoice) utterance.voice = ptVoice;

      utterance.onstart = () => onStart?.();
      utterance.onend = () => onEnd?.();
      utterance.onerror = () => onEnd?.();

      onStart?.();
      window.speechSynthesis.speak(utterance);
      return true;
    } catch {
      onEnd?.();
      return false;
    }
  }

  onStart?.();
  setTimeout(() => onEnd?.(), 900);
  return false;
}

export function stopSpeech() {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}
