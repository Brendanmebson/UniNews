export const ttsService = {
  speak: (text: string, rate = 1, pitch = 1) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = rate;
      utterance.pitch = pitch;
      utterance.volume = 1;
      window.speechSynthesis.speak(utterance);
    } else console.error('Text-to-speech not supported');
  },

  pause: () => { if ('speechSynthesis' in window && window.speechSynthesis.speaking) window.speechSynthesis.pause(); },
  resume: () => { if ('speechSynthesis' in window && window.speechSynthesis.paused) window.speechSynthesis.resume(); },
  stop: () => { if ('speechSynthesis' in window && window.speechSynthesis.speaking) window.speechSynthesis.cancel(); },
  isSpeaking: () => 'speechSynthesis' in window && window.speechSynthesis.speaking,
};
