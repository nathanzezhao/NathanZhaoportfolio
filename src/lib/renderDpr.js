/**
 * Device pixel ratio to render WebGL at.
 *
 * Phones and tablets commonly report a DPR of 3, which makes the two
 * full-screen canvases (plus the per-frame texture copy between them)
 * render ~9x the pixels of a 1x screen. Their GPUs can't keep that at
 * 60fps, so cap tighter on touch / small devices. The visuals are soft
 * gradients, so the lower internal resolution isn't noticeable.
 */
export function getRenderDpr(desktopMax = 2) {
  if (typeof window === 'undefined') return 1;
  const dpr = window.devicePixelRatio || 1;
  const coarse = window.matchMedia?.('(pointer: coarse)').matches ?? false;
  const small = Math.min(window.innerWidth, window.innerHeight) < 820;
  const cap = coarse || small ? 1.5 : desktopMax;
  return Math.min(dpr, cap);
}

/** True when the primary input is touch (phones, tablets). */
export function isTouchDevice() {
  if (typeof window === 'undefined') return false;
  return window.matchMedia?.('(pointer: coarse)').matches ?? false;
}
