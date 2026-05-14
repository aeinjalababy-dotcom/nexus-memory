/* ═══════════════════════════════════════════
   NEXUS MEMORY — audio.js
   Subtle UI sound effects via Web Audio API
═══════════════════════════════════════════ */

const Audio = (() => {
  let ctx = null;

  function getCtx() {
    if (!ctx) {
      try {
        ctx = new (window.AudioContext || window.webkitAudioContext)();
      } catch (e) {
        return null;
      }
    }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }

  function beep(freq, type, duration, vol, delay = 0) {
    const c = getCtx();
    if (!c) return;
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0, c.currentTime + delay);
    gain.gain.linearRampToValueAtTime(vol, c.currentTime + delay + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + delay + duration);
    osc.connect(gain);
    gain.connect(c.destination);
    osc.start(c.currentTime + delay);
    osc.stop(c.currentTime + delay + duration);
  }

  return {
    flip() {
      beep(440, 'sine', 0.08, 0.08);
    },
    match() {
      beep(660, 'sine',     0.15, 0.12, 0);
      beep(880, 'sine',     0.15, 0.10, 0.08);
      beep(1100, 'triangle', 0.2,  0.08, 0.18);
    },
    chainUp(chain) {
      const base = 440 + chain * 80;
      beep(base, 'sine', 0.12, 0.12);
      beep(base * 1.5, 'sine', 0.1, 0.08, 0.1);
    },
    miss() {
      beep(220, 'sawtooth', 0.12, 0.06);
      beep(180, 'sawtooth', 0.1,  0.05, 0.1);
    },
    win() {
      [523, 659, 784, 1047].forEach((f, i) => beep(f, 'sine', 0.3, 0.1, i * 0.1));
    },
    timeWarning() {
      beep(330, 'square', 0.08, 0.05);
    },
  };
})();
