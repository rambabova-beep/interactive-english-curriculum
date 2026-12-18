import confetti from 'canvas-confetti';

/**
 * Triggers a celebratory, multi-stage canvas confetti animation
 * when a student completes all exercises within a unit's summary tab.
 */
export function triggerCelebrationConfetti(options?: {
  durationMs?: number;
  particleMultiplier?: number;
}) {
  const duration = options?.durationMs || 2500;
  const multiplier = options?.particleMultiplier || 1;
  const animationEnd = Date.now() + duration;

  // Vibrant curriculum celebratory colors: Gold, Royal Blue, Emerald, Purple, Pink, Amber
  const colors = [
    '#f59e0b',
    '#3b82f6',
    '#10b981',
    '#6366f1',
    '#ec4899',
    '#f43f5e',
    '#8b5cf6',
    '#fbbf24',
    '#06b6d4',
  ];

  // Stage 1: Immediate punchy center cannon blast
  try {
    confetti({
      particleCount: Math.floor(75 * multiplier),
      spread: 80,
      origin: { y: 0.6 },
      colors,
      disableForReducedMotion: true,
      zIndex: 9999,
    });
  } catch (err) {
    console.warn('Confetti trigger error:', err);
  }

  // Stage 2: Left and right side fireworks streams
  const interval: any = setInterval(() => {
    const timeLeft = animationEnd - Date.now();

    if (timeLeft <= 0) {
      clearInterval(interval);
      return;
    }

    const particleCount = Math.floor(35 * multiplier * (timeLeft / duration));

    try {
      // Left cannon
      confetti({
        particleCount,
        angle: 60,
        spread: 55,
        origin: { x: 0, y: 0.65 },
        colors,
        disableForReducedMotion: true,
        zIndex: 9999,
      });

      // Right cannon
      confetti({
        particleCount,
        angle: 120,
        spread: 55,
        origin: { x: 1, y: 0.65 },
        colors,
        disableForReducedMotion: true,
        zIndex: 9999,
      });
    } catch {
      clearInterval(interval);
    }
  }, 280);

  // Stage 3: Star & gold coin shimmer cascade
  setTimeout(() => {
    try {
      confetti({
        particleCount: Math.floor(45 * multiplier),
        spread: 100,
        origin: { y: 0.45 },
        shapes: ['star', 'circle'],
        colors: ['#ffd700', '#f59e0b', '#fef08a', '#ffffff', '#fbbf24'],
        scalar: 1.2,
        disableForReducedMotion: true,
        zIndex: 9999,
      });
    } catch {}
  }, 500);
}
