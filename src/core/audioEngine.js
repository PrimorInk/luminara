let audioContext;

export function initAudioEngine() {
  audioContext = new AudioContext();
  console.log("Audio Engine iniciada", audioContext.sampleRate);
}