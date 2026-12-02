// Shared loader for the 90-frame portrait sequence (generated with Google Veo).
export const FRAME_COUNT = 90;
export const frameSrc = (i: number) => `/sequence/${String(i).padStart(3, "0")}.webp`;
export const frames: HTMLImageElement[] = [];

const listeners = new Set<(p: number) => void>();
let loaded = 0;
let promise: Promise<void> | null = null;

export function onFrameProgress(fn: (p: number) => void) {
  listeners.add(fn);
  fn(loaded / FRAME_COUNT);
  return () => listeners.delete(fn);
}

export function preloadFrames(): Promise<void> {
  if (promise) return promise;
  promise = Promise.all(
    Array.from(
      { length: FRAME_COUNT },
      (_, i) =>
        new Promise<void>((resolve) => {
          const img = new Image();
          img.decoding = "async";
          const done = () => {
            loaded += 1;
            listeners.forEach((fn) => fn(loaded / FRAME_COUNT));
            resolve();
          };
          img.onload = done;
          img.onerror = done;
          img.src = frameSrc(i);
          frames[i] = img;
        }),
    ),
  ).then(() => undefined);
  return promise;
}
