import type { SyntheticEvent } from 'react';

export const FALLBACK_CAR_IMAGE = '/fallback-car.svg';

export function handleCarImageError(event: SyntheticEvent<HTMLImageElement, Event>) {
  const image = event.currentTarget;

  if (image.dataset.fallbackApplied === 'true') return;

  image.dataset.fallbackApplied = 'true';
  image.src = FALLBACK_CAR_IMAGE;
}
