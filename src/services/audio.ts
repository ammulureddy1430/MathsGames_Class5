import { Howl } from "howler";

type SoundName = "click" | "success" | "hint" | "level";

const oscillators: Record<SoundName, [number, number]> = {
  click: [520, 0.06],
  success: [760, 0.12],
  hint: [430, 0.14],
  level: [880, 0.2]
};

export const playTone = (name: SoundName) => {
  const AudioContextCtor = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextCtor) return;

  const [frequency, duration] = oscillators[name];
  const context = new AudioContextCtor();
  const oscillator = context.createOscillator();
  const gain = context.createGain();
  oscillator.frequency.value = frequency;
  oscillator.type = "sine";
  gain.gain.setValueAtTime(0.08, context.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, context.currentTime + duration);
  oscillator.connect(gain);
  gain.connect(context.destination);
  oscillator.start();
  oscillator.stop(context.currentTime + duration);
};

export const silentHowlerProbe = new Howl({
  src: ["data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAESsAACJWAAACABAAZGF0YQAAAAA="],
  volume: 0
});
