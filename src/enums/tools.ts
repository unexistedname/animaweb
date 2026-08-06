export const Tools = {
  BRUSH: 'BRUSH',
  ERASER: 'ERASER',
  PAN: 'PAN',
} as const;

export type Tools = (typeof Tools)[keyof typeof Tools];

// Typescript is so fucking joke for making enum this shitty