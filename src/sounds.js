const SOUNDS = {
  correct: [
    [660, 0.1],
    [880, 0.15],
  ],
  wrong: [[180, 0.3]],
  click: [[700, 0.04]],
  jump: [[520, 0.08]],
  point: [[990, 0.06]],
  crash: [[110, 0.35]],
  complete: [
    [523, 0.12],
    [659, 0.12],
    [784, 0.12],
    [1047, 0.3],
  ],
};

let audio = null;

export function play(name) {
  audio = audio || new AudioContext();
  let time = audio.currentTime;
  for (const [frequency, length] of SOUNDS[name]) {
    const tone = audio.createOscillator();
    const volume = audio.createGain();
    tone.type = name === 'wrong' || name === 'crash' ? 'sawtooth' : 'sine';
    tone.frequency.value = frequency;
    volume.gain.setValueAtTime(0.12, time);
    volume.gain.exponentialRampToValueAtTime(0.001, time + length);
    tone.connect(volume).connect(audio.destination);
    tone.start(time);
    tone.stop(time + length);
    time += length;
  }
}
